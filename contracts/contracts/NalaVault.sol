// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @title NalaVault
/// @notice Vault dana untuk Nala Trader (HSK Chain Horizon Hackathon Seoul, Track 1).
/// @dev Dana hanya boleh keluar lewat swap ke HSKSwap SwapRouter02, dan hanya
///      dipanggil oleh alamat dengan peran AGENT. Owner bisa pause darurat dan
///      menarik dana (rescue) bila terjadi masalah. Per-trade ada batas USD
///      (maxTradeUsd) dan batas bps dari saldo vault (maxTradeBps).
/// @dev HSKSwap testnet SwapRouter02 memakai struct 7 field TANPA deadline
///      (selector 0x04e45aaf, bukan 0x414bf389 standar Uniswap).
///      Terbukti dari tx sukses 0xc712b4d0… + selector standar tidak ada di
///      bytecode router testnet. SEBELUM deploy mainnet, verifikasi dulu
///      selector router mainnet (0x2c16…) — bila standar, kembalikan deadline.
interface ISwapRouter02 {
    struct ExactInputSingleParams {
        address tokenIn;
        address tokenOut;
        uint24 fee;
        address recipient;
        uint256 amountIn;
        uint256 amountOutMinimum;
        uint160 sqrtPriceLimitX96;
    }
    function exactInputSingle(ExactInputSingleParams calldata params)
        external
        payable
        returns (uint256 amountOut);
}

contract NalaVault is Ownable, AccessControl, Pausable {
    using SafeERC20 for IERC20;

    bytes32 public constant AGENT_ROLE = keccak256("AGENT_ROLE");

    /// @notice Alamat SwapRouter02 HSKSwap (testnet 133 / mainnet 177 — set saat deploy).
    address public immutable swapRouter;
    /// @notice Batas nominal per trade, dalam satuan token quote (mis. USDT 6 des / 18 des testnet).
    uint256 public maxTradeUsd;
    /// @notice Batas per trade sebagai bps (1% = 100) dari saldo tokenIn di vault.
    uint256 public maxTradeBps;

    event SwapExecuted(
        address indexed agent,
        address indexed tokenIn,
        address indexed tokenOut,
        uint24 fee,
        uint256 amountIn,
        uint256 amountOut
    );
    event AgentSet(address indexed agent, bool granted);
    event LimitsSet(uint256 maxTradeUsd, uint256 maxTradeBps);
    event Rescued(address indexed token, address indexed to, uint256 amount);
    event Deposited(address indexed from, address indexed token, uint256 amount);

    constructor(
        address _swapRouter,
        address _owner,
        uint256 _maxTradeUsd,
        uint256 _maxTradeBps
    ) Ownable(_owner) {
        require(_swapRouter != address(0), "router nol");
        require(_maxTradeBps > 0 && _maxTradeBps <= 10_000, "bps 1..10000");
        swapRouter = _swapRouter;
        maxTradeUsd = _maxTradeUsd;
        maxTradeBps = _maxTradeBps;
        _grantRole(DEFAULT_ADMIN_ROLE, _owner);
    }

    /// @notice Terima deposit token apa pun (owner / siapa pun boleh isi vault).
    function deposit(address token, uint256 amount) external whenNotPaused {
        require(amount > 0, "jumlah nol");
        IERC20(token).safeTransferFrom(msg.sender, address(this), amount);
        emit Deposited(msg.sender, token, amount);
    }

    /// @notice Swap via HSKSwap router. HANYA agent, HANYA ke router yang sudah di-whitelist.
    /// @dev amountOutMinimum dihitung off-chain oleh agent (dari QuoterV2 + slippage)
    ///      dan diteruskan sebagai proteksi MEV/slippage.
    function swapViaRouter(
        address tokenIn,
        address tokenOut,
        uint24 fee,
        uint256 amountIn,
        uint256 amountOutMinimum
    ) external onlyRole(AGENT_ROLE) whenNotPaused returns (uint256 amountOut) {
        require(tokenIn != tokenOut, "token sama");
        require(amountIn > 0, "jumlah nol");
        require(amountIn <= maxTradeUsd, "melebihi maxTradeUsd");
        uint256 balance = IERC20(tokenIn).balanceOf(address(this));
        require(
            amountIn <= (balance * maxTradeBps) / 10_000,
            "melebihi maxTradeBps dari saldo"
        );

        IERC20(tokenIn).safeIncreaseAllowance(swapRouter, amountIn);
        amountOut = ISwapRouter02(swapRouter).exactInputSingle(
            ISwapRouter02.ExactInputSingleParams({
                tokenIn: tokenIn,
                tokenOut: tokenOut,
                fee: fee,
                recipient: address(this),
                amountIn: amountIn,
                amountOutMinimum: amountOutMinimum,
                sqrtPriceLimitX96: 0
            })
        );
        emit SwapExecuted(msg.sender, tokenIn, tokenOut, fee, amountIn, amountOut);
    }

    /// @notice Beri / cabut peran agent. Hanya owner (admin).
    function setAgent(address agent, bool granted) external onlyOwner {
        if (granted) _grantRole(AGENT_ROLE, agent);
        else _revokeRole(AGENT_ROLE, agent);
        emit AgentSet(agent, granted);
    }

    /// @notice Ubah batas per-trade. Hanya owner.
    function setLimits(uint256 _maxTradeUsd, uint256 _maxTradeBps) external onlyOwner {
        require(_maxTradeBps > 0 && _maxTradeBps <= 10_000, "bps 1..10000");
        maxTradeUsd = _maxTradeUsd;
        maxTradeBps = _maxTradeBps;
        emit LimitsSet(_maxTradeUsd, _maxTradeBps);
    }

    /// @notice Pause darurat — menghentikan deposit & swap. Hanya owner.
    function pause() external onlyOwner {
        _pause();
    }

    /// @notice Lanjutkan setelah pause. Hanya owner.
    function unpause() external onlyOwner {
        _unpause();
    }

    /// @notice Tarik token keluar dari vault (darurat / migrasi). HANYA owner.
    function rescue(address token, address to, uint256 amount) external onlyOwner {
        require(to != address(0), "tujuan nol");
        IERC20(token).safeTransfer(to, amount);
        emit Rescued(token, to, amount);
    }
}
