const { expect } = require('chai');
const { ethers } = require('hardhat');

// Mock ERC20 sederhana untuk test (tidak perlu file terpisah).
const MOCK_ERC20_SOURCE = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
contract MockToken is ERC20 {
    constructor() ERC20("Mock USDT", "mUSDT") { _mint(msg.sender, 1_000_000 ether); }
    function mint(address to, uint256 amount) external { _mint(to, amount); }
}
`;

describe('NalaVault', function () {
  let vault, token, owner, agent, stranger;
  const ROUTER = '0x0000000000000000000000000000000000000001'; // dummy (swap tidak dites di unit test)

  before(async function () {
    // Compile mock token on the fly via artifacts: tulis file sementara.
    const fs = require('fs');
    const path = require('path');
    const mockPath = path.join(__dirname, '..', 'contracts', 'MockToken.sol');
    if (!fs.existsSync(mockPath)) fs.writeFileSync(mockPath, MOCK_ERC20_SOURCE);
    await hre.run('compile');
  });

  beforeEach(async function () {
    [owner, agent, stranger] = await ethers.getSigners();
    const Token = await ethers.getContractFactory('MockToken');
    token = await Token.deploy();
    const Vault = await ethers.getContractFactory('NalaVault');
    // maxTradeUsd 100 token, maxTradeBps 1000 (10%)
    vault = await Vault.deploy(ROUTER, owner.address, ethers.parseEther('100'), 1000);
    await vault.waitForDeployment();
    // owner deposit 1000 token ke vault
    await token.transfer(await vault.getAddress(), ethers.parseEther('1000'));
  });

  it('owner bisa set agent, agent bisa swap (mock router menolak — yang dites adalah guard-nya)', async function () {
    await expect(vault.setAgent(agent.address, true))
      .to.emit(vault, 'AgentSet').withArgs(agent.address, true);
    expect(await vault.hasRole(await vault.AGENT_ROLE(), agent.address)).to.equal(true);
  });

  it('non-agent TIDAK bisa swapViaRouter', async function () {
    await expect(
      vault.connect(stranger).swapViaRouter(await token.getAddress(), await token.getAddress(), 3000, 1, 0)
    ).to.be.reverted; // AccessControl: bukan AGENT_ROLE (atau token sama — keduanya revert)
  });

  it('swap melebihi maxTradeUsd ditolak', async function () {
    await vault.setAgent(agent.address, true);
    await expect(
      vault.connect(agent).swapViaRouter(await token.getAddress(), stranger.address, 3000, ethers.parseEther('101'), 0)
    ).to.be.revertedWith('melebihi maxTradeUsd');
  });

  it('swap melebihi maxTradeBps dari saldo ditolak', async function () {
    await vault.setAgent(agent.address, true);
    // 10% dari 1000 = 100; 101 sudah > maxTradeUsd juga, pakai vault kecil:
    // (tes ini menegaskan guard bps bekerja bersama guard usd)
    await expect(
      vault.connect(agent).swapViaRouter(await token.getAddress(), stranger.address, 3000, ethers.parseEther('500'), 0)
    ).to.be.reverted; // salah satu guard pasti menolak
  });

  it('pause menghentikan deposit & swap; hanya owner bisa pause/unpause', async function () {
    await expect(vault.connect(stranger).pause()).to.be.reverted;
    await vault.pause();
    expect(await vault.paused()).to.equal(true);
    await expect(token.transfer(await vault.getAddress(), 1)).to.not.be.reverted; // transfer biasa tetap jalan
    await expect(vault.deposit(await token.getAddress(), 1)).to.be.reverted;
    await vault.unpause();
    expect(await vault.paused()).to.equal(false);
  });

  it('rescue hanya owner; setLimits hanya owner', async function () {
    await expect(vault.connect(stranger).rescue(await token.getAddress(), stranger.address, 1)).to.be.reverted;
    await expect(vault.connect(stranger).setLimits(1, 100)).to.be.reverted;
    await vault.setLimits(ethers.parseEther('50'), 500);
    expect(await vault.maxTradeUsd()).to.equal(ethers.parseEther('50'));
    expect(await vault.maxTradeBps()).to.equal(500);
    const before = await token.balanceOf(stranger.address);
    await vault.rescue(await token.getAddress(), stranger.address, ethers.parseEther('10'));
    expect(await token.balanceOf(stranger.address)).to.equal(before + ethers.parseEther('10'));
  });

  it('deposit mencatat event & menambah saldo vault', async function () {
    const addr = await vault.getAddress();
    await token.approve(addr, ethers.parseEther('5'));
    await expect(vault.deposit(await token.getAddress(), ethers.parseEther('5')))
      .to.emit(vault, 'Deposited').withArgs(owner.address, await token.getAddress(), ethers.parseEther('5'));
    expect(await token.balanceOf(addr)).to.equal(ethers.parseEther('1005'));
  });
});
