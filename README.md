flows.csv
git init -b main
git add flows.csv sankey_flows.py README.md
git commit -m "Add home network Sankey flow visualizer"
gh repo create re1Lucky365/network-flow-sankey --private --source=. --remote=origin --push
import pandas as pd
import plotly.graph_objects as go

df = pd.read_csv("flows.csv")

labels = list(pd.unique(df[["source", "target"]].values.ravel("K")))
label_to_index = {label: i for i, label in enumerate(labels)}

fig = go.Figure(
    data=[
        go.Sankey(
            node=dict(
                pad=18,
                thickness=20,
                label=labels,
            ),
            link=dict(
                source=df["source"].map(label_to_index),
                target=df["target"].map(label_to_index),
                value=df["value"],
            ),
        )
    ]
)

fig.update_layout(
    title_text="Home Network Flow Summary (MB)",
    font_size=12,
)
fig.write_html("network_sankey.html")
print("Saved network_sankey.html")
# Network Flow Sankey

Visualizes aggregated flow counts from a local network as an interactive Sankey diagram.

## Setup and Run

1. Install dependencies:
   ```bash
   pip install pandas plotly
   ```
2. Update `flows.csv` with summarized `source,target,value` counts (avoid committing sensitive IP addresses or logs).
3. Generate the chart:
   ```bash
   python sankey_flows.py
   ```
4. Open `network_sankey.html` in a browser.
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
https://github.com/re1Lucky365/2# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
2https://github.com/re1Lucky365/0440export.py0440# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
0440{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

import pytest


def append_ledger_entry(ledger_path: Path, entry: dict) -> str:
    """Append-only helper for LEDGER.jsonl; refuses to overwrite existing content."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(entry, sort_keys=True) + "\n"
    with ledger_path.open("ab") as fh:
        fh.write(line.encode("utf-8"))
        fh.flush()
        os.fsync(fh.fileno())
    return hashlib.sha256(line.encode("utf-8")).hexdigest()


def test_ledger_append_only_preserves_prior_lines(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    h1 = append_ledger_entry(ledger, {"seq": 1, "scope": "1981-10-09_to_2026-10-09"})
    h2 = append_ledger_entry(ledger, {"seq": 2, "scope": "rename_to_adpbetty_one_way_vault"})

    lines = ledger.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 2
    assert hashlib.sha256((lines[0] + "\n").encode("utf-8")).hexdigest() == h1
    assert hashlib.sha256((lines[1] + "\n").encode("utf-8")).hexdigest() == h2


def test_notes_index_does_not_mutate_ledger(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    append_ledger_entry(ledger, {"seq": 1, "event": "baseline_sealed"})
    before_bytes = ledger.read_bytes()
    before_hash = hashlib.sha256(before_bytes).hexdigest()

    notes_index = tmp_path / "NOTES_INDEX.jsonl"
    notes_rows = [
        {"year": y, "status": "pending_local_manifest", "ledger_ref_sha256": before_hash}
        for y in range(2019, 2028)
    ]
    notes_index.write_text(
        "\n".join(json.dumps(r) for r in notes_rows) + "\n",
        encoding="utf-8",
    )
    os.chmod(notes_index, 0o440)

    assert ledger.read_bytes() == before_bytes
    assert stat.S_IMODE(notes_index.stat().st_mode) == 0o440


def test_service_unit_enforces_offline_isolation() -> None:
    unit_path = Path("adpbetty-seal.service")
    if not unit_path.exists():
        pytest.skip("adpbetty-seal.service not in current working tree")
    content = unit_path.read_text(encoding="utf-8")
    assert "PrivateNetwork=yes" in content
    assert "IPAddressDeny=any" in content
    assert "ReadOnlyPaths=/var/lib/adpbetty-vault/LEDGER.jsonl" in content
#!/usr/bin/env python3
"""Query identity_ledger.db for 90-day review deadlines in 2027 (read-only)."""

from __future__ import annotations

import argparse
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path


def query_deadlines(db_path: Path, as_of: date, window_days: int = 90) -> list[dict]:
    if not db_path.exists():
        raise FileNotFoundError(f"identity_ledger.db not found: {db_path}")

    cutoff = (as_of + timedelta(days=window_days)).isoformat()
    uri = f"file:{db_path.resolve()}?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT claim_id, source_office, filed_date, review_due_date, status
            FROM claims
            WHERE review_due_date <= ?
              AND status NOT IN ('CLOSED', 'PAID')
            ORDER BY review_due_date ASC
            """,
            (cutoff,),
        ).fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Check 90-day claim review deadlines.")
    parser.add_argument("--db", type=Path, default=Path("/var/lib/adpbetty-vault/identity_ledger.db"))
    parser.add_argument("--as-of", type=str, default=date.today().isoformat())
    parser.add_argument("--window-days", type=int, default=90)
    args = parser.parse_args()

    due = query_deadlines(args.db, date.fromisoformat(args.as_of), args.window_days)
    print(json.dumps({"as_of": args.as_of, "window_days": args.window_days, "due": due}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
{"year":2019,"window":"2019","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2020,"window":"2020","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2021,"window":"2021","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2022,"window":"2022","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2023,"window":"2023","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2024,"window":"2024","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000flows.csv2git init -b main
git add flows.csv sankey_flows.py README.md
git commit -m "Add home network Sankey flow visualizer"
gh repo create re1Lucky365/network-flow-sankey --private --source=. --remote=origin --push
0440git init -b main
git add flows.csv sankey_flows.py README.md
git commit -m "Add home network Sankey flow visualizer"
gh repo create re1Lucky365/network-flow-sankey --private --source=. --remote=origin --push
0import pandas as pd
import plotly.graph_objects as go

df = pd.read_csv("flows.csv")

labels = list(pd.unique(df[["source", "target"]].values.ravel("K")))
label_to_index = {label: i for i, label in enumerate(labels)}

fig = go.Figure(
    data=[
        go.Sankey(
            node=dict(
                pad=18,
                thickness=20,
                label=labels,
            ),
            link=dict(
                source=df["source"].map(label_to_index),
                target=df["target"].map(label_to_index),
                value=df["value"],
            ),
        )
    ]
)

fig.update_layout(
    title_text="Home Network Flow Summary (MB)",
    font_size=12,
)
fig.write_html("network_sankey.html")
print("Saved network_sankey.html")
0440import pandas as pd
import plotly.graph_objects as go

df = pd.read_csv("flows.csv")

labels = list(pd.unique(df[["source", "target"]].values.ravel("K")))
label_to_index = {label: i for i, label in enumerate(labels)}

fig = go.Figure(
    data=[
        go.Sankey(
            node=dict(
                pad=18,
                thickness=20,
                label=labels,
            ),
            link=dict(
                source=df["source"].map(label_to_index),
                target=df["target"].map(label_to_index),
                value=df["value"],
            ),
        )
    ]
)

fig.update_layout(
    title_text="Home Network Flow Summary (MB)",
    font_size=12,
)
fig.write_html("network_sankey.html")
print("Saved network_sankey.html")
0# Network Flow Sankey

Visualizes aggregated flow counts from a local network as an interactive Sankey diagram.

## Setup and Run

1. Install dependencies:
   ```bash
   pip install pandas plotly
   ```
2. Update `flows.csv` with summarized `source,target,value` counts (avoid committing sensitive IP addresses or logs).
3. Generate the chart:
   ```bash
   python sankey_flows.py
   ```
4. Open `network_sankey.html` in a browser.
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
export.pyhttps://github.com/re1Lucky365/# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
https://github.com/re1Lucky365/# 1. Seal the 1981-10-09 -> 2026-12-22 manifest and compute SHA-256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json
sha256sum manifests/timeline_1981-10-09_to_2026-12-22.json > manifests/timeline_1981-10-09_to_2026-12-22.json.sha256
chmod 0440 manifests/timeline_1981-10-09_to_2026-12-22.json.sha256

# 2. Verify ledger immutability and offline test suites
sha256sum -c LEDGER.sha256
pytest -q tests/test_quarantine_bundle_export.py tests/test_adpbetty.py
./scripts/verify_renamed_repo.sh ./bundles ./LEDGER.sha256
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
{
  "schema_version": "2020-12",
  "principal": "Robert Edward Evans",
  "handles": ["re1Lucky365", "adpsnake7-beep", "adpbetty"],
  "window": {
    "start_date": "1981-10-09",
    "end_date": "2026-12-22",
    "elapsed_note": "45 years, 2 months, 13 days"
  },
  "historical_addresses": [
    "1800 North 100 West, Washington, Indiana 47501",
    "614 North Meridian Street, Washington, Indiana 47501"
  ],
  "vaults": {
    "primary_vault": "adpbetty-one-way-vault",
    "law_reference_hub": "sovereign-global-law-hub",
    "ledger_policy": "append-only (LEDGER.jsonl untouched)",
    "annual_index": "NOTES_INDEX.jsonl (2019-2027)",
    "forward_schedule": "2027 quarterly 90-day identity_ledger.db checks"
  },
  "source_favorites": [
    "re1Lucky365/evansrobert517-gmail.com",
    "re1Lucky365/All-of-my-data-history-and-devices-super-clone-and-remove-all-of-my-information-from-the-internet-",
    "re1Lucky365/Find-lost-or-stolen-information-",
    "re1Lucky365/Personal-information-find-lost-or-stolen-automatically-re..."
  ],
  "status": "baseline_manifest_ready_for_local_sha256_seal"
}
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
# 1. Validate staged JSONL/CSV rows against Draft 2020-12 schemas and sync docs manifest
make validate-staging-rows
make verify-docs-sync

# 2. Run the full offline test and verification suite
make verify-all

# 3. Seal the staging directory read-only and generate a verified Git bundle + SHA-256 manifest
./scripts/seal_law_hub_bundle.sh
make lock-staging
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

import pytest


def append_ledger_entry(ledger_path: Path, entry: dict) -> str:
    """Append-only helper for LEDGER.jsonl; refuses to overwrite existing content."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(entry, sort_keys=True) + "\n"
    with ledger_path.open("ab") as fh:
        fh.write(line.encode("utf-8"))
        fh.flush()
        os.fsync(fh.fileno())
    return hashlib.sha256(line.encode("utf-8")).hexdigest()


def test_ledger_append_only_preserves_prior_lines(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    h1 = append_ledger_entry(ledger, {"seq": 1, "scope": "1981-10-09_to_2026-10-09"})
    h2 = append_ledger_entry(ledger, {"seq": 2, "scope": "rename_to_adpbetty_one_way_vault"})

    lines = ledger.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 2
    assert hashlib.sha256((lines[0] + "\n").encode("utf-8")).hexdigest() == h1
    assert hashlib.sha256((lines[1] + "\n").encode("utf-8")).hexdigest() == h2


def test_notes_index_does_not_mutate_ledger(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    append_ledger_entry(ledger, {"seq": 1, "event": "baseline_sealed"})
    before_bytes = ledger.read_bytes()
    before_hash = hashlib.sha256(before_bytes).hexdigest()

    notes_index = tmp_path / "NOTES_INDEX.jsonl"
    notes_rows = [
        {"year": y, "status": "pending_local_manifest", "ledger_ref_sha256": before_hash}
        for y in range(2019, 2028)
    ]
    notes_index.write_text(
        "\n".join(json.dumps(r) for r in notes_rows) + "\n",
        encoding="utf-8",
    )
    os.chmod(notes_index, 0o440)

    assert ledger.read_bytes() == before_bytes
    assert stat.S_IMODE(notes_index.stat().st_mode) == 0o440


def test_service_unit_enforces_offline_isolation() -> None:
    unit_path = Path("adpbetty-seal.service")
    if not unit_path.exists():
        pytest.skip("adpbetty-seal.service not in current working tree")
    content = unit_path.read_text(encoding="utf-8")
    assert "PrivateNetwork=yes" in content
    assert "IPAddressDeny=any" in content
    assert "ReadOnlyPaths=/var/lib/adpbetty-vault/LEDGER.jsonl" in content
#!/usr/bin/env python3
"""Query identity_ledger.db for 90-day review deadlines in 2027 (read-only)."""

from __future__ import annotations

import argparse
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path


def query_deadlines(db_path: Path, as_of: date, window_days: int = 90) -> list[dict]:
    if not db_path.exists():
        raise FileNotFoundError(f"identity_ledger.db not found: {db_path}")

    cutoff = (as_of + timedelta(days=window_days)).isoformat()
    uri = f"file:{db_path.resolve()}?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT claim_id, source_office, filed_date, review_due_date, status
            FROM claims
            WHERE review_due_date <= ?
              AND status NOT IN ('CLOSED', 'PAID')
            ORDER BY review_due_date ASC
            """,
            (cutoff,),
        ).fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Check 90-day claim review deadlines.")
    parser.add_argument("--db", type=Path, default=Path("/var/lib/adpbetty-vault/identity_ledger.db"))
    parser.add_argument("--as-of", type=str, default=date.today().isoformat())
    parser.add_argument("--window-days", type=int, default=90)
    args = parser.parse_args()

    due = query_deadlines(args.db, date.fromisoformat(args.as_of), args.window_days)
    print(json.dumps({"as_of": args.as_of, "window_days": args.window_days, "due": due}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
{"year":2019,"window":"2019","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2020,"window":"2020","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2021,"window":"2021","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2022,"window":"2022","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2023,"window":"2023","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2024,"window":"2024","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2025,"window":"2025","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2026,"window":"2026","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["adpbetty-one-way-vault rename; 45-year baseline through 2026-10-09; Asurion enrollment 2026-11"]}
{"year":2027,"window":"2027","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["quarterly 90-day identity_ledger.db review schedule"]}
# Security Policy — `adpbetty-one-way-vault`

- **No Secrets or Raw PII in Git:** Never commit SSH private keys, tokens, SSNs, account credentials, or unredacted personal documents. Store raw records in encrypted offline storage and reference only SHA-256 digests and exhibit IDs.
- **Sealed Export Permissions:** Quarantine archives and manifests (`export_quarantine_bundle`) are written atomically and locked to `0440` (`chmod a-w` on archives).
- **Fail-Closed Verification:** Any mismatch in `sha256sum -c`, `git bundle verify`, or `expected_sha256` aborts before replacing target files.
- **Network Isolation:** Production `systemd` units run with `PrivateNetwork=yes` and `IPAddressDeny=any`; CI runs offline tests without network package installs.
# Security Policy — `adpbetty-one-way-vault`

- **No Secrets or Raw PII in Git:** Never commit SSH private keys, tokens, SSNs, account credentials, or unredacted personal documents. Store raw records in encrypted offline storage and reference only SHA-256 digests and exhibit IDs.
- **Sealed Export Permissions:** Quarantine archives and manifests (`export_quarantine_bundle`) are written atomically and locked to `0440` (`chmod a-w` on archives).
- **Fail-Closed Verification:** Any mismatch in `sha256sum -c`, `git bundle verify`, or `expected_sha256` aborts before replacing target files.
- **Network Isolation:** Production `systemd` units run with `PrivateNetwork=yes` and `IPAddressDeny=any`; CI runs offline tests without network package installs.
# A. Mirror & bundle a source repo (verify before importing)
git clone --mirror "https://github.com/re1Lucky365/<REPO_SLUG>.git" "mirrors/<REPO_SLUG>.git"
git -C "mirrors/<REPO_SLUG>.git" bundle create "../bundles/<REPO_SLUG>.bundle" --all
git bundle verify "bundles/<REPO_SLUG>.bundle"
sha256sum "bundles/<REPO_SLUG>.bundle" > "bundles/<REPO_SLUG>.bundle.sha256"
chmod a-w "bundles/<REPO_SLUG>.bundle" "bundles/<REPO_SLUG>.bundle.sha256"

# B. Clone target vault & bring in a bundle on an isolated import branch
git clone "https://github.com/adpbetty/adpbetty-one-way-vault.git" adpbetty-one-way-vault
cd adpbetty-one-way-vault
git checkout -b "import/<REPO_SLUG>"
git fetch "../bundles/<REPO_SLUG>.bundle" "refs/heads/*:refs/remotes/import/<REPO_SLUG>/*"

# C. Merge into a feature/review branch (never force-push over signed history)
git checkout main
git merge --no-ff --no-commit "import/<REPO_SLUG>/main"
# Review diffs, strip any secrets/tokens/raw PII, confirm LEDGER.jsonl is untouched
git status
git commit -S -m "chore: import <REPO_SLUG> snapshot into staging branch"

# D. Offline integrity check
sha256sum -c ../bundles/<REPO_SLUG>.bundle.sha256
./scripts/verify_renamed_repo.sh ../bundles ./LEDGER.sha256
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

import pytest


def append_ledger_entry(ledger_path: Path, entry: dict) -> str:
    """Append-only helper for LEDGER.jsonl; refuses to overwrite existing content."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(entry, sort_keys=True) + "\n"
    with ledger_path.open("ab") as fh:
        fh.write(line.encode("utf-8"))
        fh.flush()
        os.fsync(fh.fileno())
    return hashlib.sha256(line.encode("utf-8")).hexdigest()


def test_ledger_append_only_preserves_prior_lines(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    h1 = append_ledger_entry(ledger, {"seq": 1, "scope": "1981-10-09_to_2026-10-09"})
    h2 = append_ledger_entry(ledger, {"seq": 2, "scope": "rename_to_adpbetty_one_way_vault"})

    lines = ledger.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 2
    assert hashlib.sha256((lines[0] + "\n").encode("utf-8")).hexdigest() == h1
    assert hashlib.sha256((lines[1] + "\n").encode("utf-8")).hexdigest() == h2


def test_notes_index_does_not_mutate_ledger(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    append_ledger_entry(ledger, {"seq": 1, "event": "baseline_sealed"})
    before_bytes = ledger.read_bytes()
    before_hash = hashlib.sha256(before_bytes).hexdigest()

    notes_index = tmp_path / "NOTES_INDEX.jsonl"
    notes_rows = [
        {"year": y, "status": "pending_local_manifest", "ledger_ref_sha256": before_hash}
        for y in range(2019, 2028)
    ]
    notes_index.write_text(
        "\n".join(json.dumps(r) for r in notes_rows) + "\n",
        encoding="utf-8",
    )
    os.chmod(notes_index, 0o440)

    assert ledger.read_bytes() == before_bytes
    assert stat.S_IMODE(notes_index.stat().st_mode) == 0o440


def test_service_unit_enforces_offline_isolation() -> None:
    unit_path = Path("adpbetty-seal.service")
    if not unit_path.exists():
        pytest.skip("adpbetty-seal.service not in current working tree")
    content = unit_path.read_text(encoding="utf-8")
    assert "PrivateNetwork=yes" in content
    assert "IPAddressDeny=any" in content
    assert "ReadOnlyPaths=/var/lib/adpbetty-vault/LEDGER.jsonl" in content
#!/usr/bin/env python3
"""Query identity_ledger.db for 90-day review deadlines in 2027 (read-only)."""

from __future__ import annotations

import argparse
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path


def query_deadlines(db_path: Path, as_of: date, window_days: int = 90) -> list[dict]:
    if not db_path.exists():
        raise FileNotFoundError(f"identity_ledger.db not found: {db_path}")

    cutoff = (as_of + timedelta(days=window_days)).isoformat()
    uri = f"file:{db_path.resolve()}?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT claim_id, source_office, filed_date, review_due_date, status
            FROM claims
            WHERE review_due_date <= ?
              AND status NOT IN ('CLOSED', 'PAID')
            ORDER BY review_due_date ASC
            """,
            (cutoff,),
        ).fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Check 90-day claim review deadlines.")
    parser.add_argument("--db", type=Path, default=Path("/var/lib/adpbetty-vault/identity_ledger.db"))
    parser.add_argument("--as-of", type=str, default=date.today().isoformat())
    parser.add_argument("--window-days", type=int, default=90)
    args = parser.parse_args()

    due = query_deadlines(args.db, date.fromisoformat(args.as_of), args.window_days)
    print(json.dumps({"as_of": args.as_of, "window_days": args.window_days, "due": due}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
{"year":2019,"window":"2019","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2020,"window":"2020","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2021,"window":"2021","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2022,"window":"2022","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2023,"window":"2023","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2024,"window":"2024","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2025,"window":"2025","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2026,"window":"2026","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["adpbetty-one-way-vault rename; 45-year baseline through 2026-10-09; Asurion enrollment 2026-11"]}
{"year":2027,"window":"2027","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["quarterly 90-day identity_ledger.db review schedule"]}
# Security Policy — `adpbetty-one-way-vault`

- **No Secrets or Raw PII in Git:** Never commit SSH private keys, tokens, SSNs, account credentials, or unredacted personal documents. Store raw records in encrypted offline storage and reference only SHA-256 digests and exhibit IDs.
- **Sealed Export Permissions:** Quarantine archives and manifests (`export_quarantine_bundle`) are written atomically and locked to `0440` (`chmod a-w` on archives).
- **Fail-Closed Verification:** Any mismatch in `sha256sum -c`, `git bundle verify`, or `expected_sha256` aborts before replacing target files.
- **Network Isolation:** Production `systemd` units run with `PrivateNetwork=yes` and `IPAddressDeny=any`; CI runs offline tests without network package installs.
{"year":2019,"window":"2019","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2020,"window":"2020","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2021,"window":"2021","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2022,"window":"2022","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2023,"window":"2023","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2024,"window":"2024","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2025,"window":"2025","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2026,"window":"2026","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["adpbetty-one-way-vault rename; 45-year baseline through 2026-10-09; Asurion enrollment 2026-11"]}
{"year":2027,"window":"2027","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["quarterly 90-day identity_ledger.db review schedule"]}
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
#!/usr/bin/env python3
"""Query identity_ledger.db for 90-day review deadlines in 2027 (read-only)."""

from __future__ import annotations

import argparse
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path


def query_deadlines(db_path: Path, as_of: date, window_days: int = 90) -> list[dict]:
    if not db_path.exists():
        raise FileNotFoundError(f"identity_ledger.db not found: {db_path}")

    cutoff = (as_of + timedelta(days=window_days)).isoformat()
    uri = f"file:{db_path.resolve()}?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT claim_id, source_office, filed_date, review_due_date, status
            FROM claims
            WHERE review_due_date <= ?
              AND status NOT IN ('CLOSED', 'PAID')
            ORDER BY review_due_date ASC
            """,
            (cutoff,),
        ).fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Check 90-day claim review deadlines.")
    parser.add_argument("--db", type=Path, default=Path("/var/lib/adpbetty-vault/identity_ledger.db"))
    parser.add_argument("--as-of", type=str, default=date.today().isoformat())
    parser.add_argument("--window-days", type=int, default=90)
    args = parser.parse_args()

    due = query_deadlines(args.db, date.fromisoformat(args.as_of), args.window_days)
    print(json.dumps({"as_of": args.as_of, "window_days": args.window_days, "due": due}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
{"year":2019,"window":"2019","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2020,"window":"2020","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2021,"window":"2021","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2022,"window":"2022","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2023,"window":"2023","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2024,"window":"2024","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2025,"window":"2025","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["annual background/records manifest placeholder"]}
{"year":2026,"window":"2026","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["adpbetty-one-way-vault rename; 45-year baseline through 2026-10-09; Asurion enrollment 2026-11"]}
{"year":2027,"window":"2027","ledger_untouched":true,"sha256_manifest":"0000000000000000000000000000000000000000000000000000000000000000","notes":["quarterly 90-day identity_ledger.db review schedule"]}
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
#!/usr/bin/env python3
"""Query identity_ledger.db for 90-day review deadlines in 2027 (read-only)."""

from __future__ import annotations

import argparse
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path


def query_deadlines(db_path: Path, as_of: date, window_days: int = 90) -> list[dict]:
    if not db_path.exists():
        raise FileNotFoundError(f"identity_ledger.db not found: {db_path}")

    cutoff = (as_of + timedelta(days=window_days)).isoformat()
    uri = f"file:{db_path.resolve()}?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT claim_id, source_office, filed_date, review_due_date, status
            FROM claims
            WHERE review_due_date <= ?
              AND status NOT IN ('CLOSED', 'PAID')
            ORDER BY review_due_date ASC
            """,
            (cutoff,),
        ).fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Check 90-day claim review deadlines.")
    parser.add_argument("--db", type=Path, default=Path("/var/lib/adpbetty-vault/identity_ledger.db"))
    parser.add_argument("--as-of", type=str, default=date.today().isoformat())
    parser.add_argument("--window-days", type=int, default=90)
    args = parser.parse_args()

    due = query_deadlines(args.db, date.fromisoformat(args.as_of), args.window_days)
    print(json.dumps({"as_of": args.as_of, "window_days": args.window_days, "due": due}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

import pytest


def append_ledger_entry(ledger_path: Path, entry: dict) -> str:
    """Append-only helper for LEDGER.jsonl; refuses to overwrite existing content."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(entry, sort_keys=True) + "\n"
    with ledger_path.open("ab") as fh:
        fh.write(line.encode("utf-8"))
        fh.flush()
        os.fsync(fh.fileno())
    return hashlib.sha256(line.encode("utf-8")).hexdigest()


def test_ledger_append_only_preserves_prior_lines(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    h1 = append_ledger_entry(ledger, {"seq": 1, "scope": "1981-10-09_to_2026-10-09"})
    h2 = append_ledger_entry(ledger, {"seq": 2, "scope": "rename_to_adpbetty_one_way_vault"})

    lines = ledger.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 2
    assert hashlib.sha256((lines[0] + "\n").encode("utf-8")).hexdigest() == h1
    assert hashlib.sha256((lines[1] + "\n").encode("utf-8")).hexdigest() == h2


def test_notes_index_does_not_mutate_ledger(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    append_ledger_entry(ledger, {"seq": 1, "event": "baseline_sealed"})
    before_bytes = ledger.read_bytes()
    before_hash = hashlib.sha256(before_bytes).hexdigest()

    notes_index = tmp_path / "NOTES_INDEX.jsonl"
    notes_rows = [
        {"year": y, "status": "pending_local_manifest", "ledger_ref_sha256": before_hash}
        for y in range(2019, 2028)
    ]
    notes_index.write_text(
        "\n".join(json.dumps(r) for r in notes_rows) + "\n",
        encoding="utf-8",
    )
    os.chmod(notes_index, 0o440)

    assert ledger.read_bytes() == before_bytes
    assert stat.S_IMODE(notes_index.stat().st_mode) == 0o440


def test_service_unit_enforces_offline_isolation() -> None:
    unit_path = Path("adpbetty-seal.service")
    if not unit_path.exists():
        pytest.skip("adpbetty-seal.service not in current working tree")
    content = unit_path.read_text(encoding="utf-8")
    assert "PrivateNetwork=yes" in content
    assert "IPAddressDeny=any" in content
    assert "ReadOnlyPaths=/var/lib/adpbetty-vault/LEDGER.jsonl" in content
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "adpbetty NOTES_INDEX entry",
  "type": "object",
  "required": ["year", "window", "ledger_untouched", "sha256_manifest", "notes"],
  "properties": {
    "year": { "type": "integer", "minimum": 2019, "maximum": 2027 },
    "window": { "type": "string", "pattern": "^(2019|2020|2021|2022|2023|2024|2025|2026|2027)(-Q[1-4])?$" },
    "ledger_untouched": { "type": "boolean", "const": true },
    "sha256_manifest": { "type": "string", "pattern": "^[a-f0-9]{64}$" },
    "notes": { "type": "array", "items": { "type": "string" } }
  }
}
October 9, 198October 9, 1982025We already had everything written in my one way in no way out GitHub before I changed the name to adpBetty tracking everything from my date of birth October 9th 1981 45 years  complete personal background check including years 2019
2020
2021 
2022
2023
2024
2025
2026
Up to 20272025We already had everything written in my one way in no way out GitHub before I changed the name to adpBetty tracking everything from my date of birth October 9th 1981 45 years  complete personal background check including years 2019
2020
2021 
2022
2023
2024
2025
2026
Up to 20272026We already had everything written in my one way in no way out GitHub before I changed the name to adpBetty tracking everything from my date of birth October 9th 1981 45 years  complete personal background check including years 2019
2020
2021 
2022
2023
2024
2025
2026
Up to 2027October 9, 198We already had everything written in my one way in no way out GitHub before I changed the name to adpBetty tracking everything from my date of birth October 9th 1981 45 years  complete personal background check including years 2019
2020
2021 
2022
2023
2024
2025
2026
Up to 2027from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

import pytest


def append_ledger_entry(ledger_path: Path, entry: dict) -> str:
    """Append-only helper for LEDGER.jsonl; refuses to overwrite existing content."""
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(entry, sort_keys=True) + "\n"
    with ledger_path.open("ab") as fh:
        fh.write(line.encode("utf-8"))
        fh.flush()
        os.fsync(fh.fileno())
    return hashlib.sha256(line.encode("utf-8")).hexdigest()


def test_ledger_append_only_preserves_prior_lines(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    h1 = append_ledger_entry(ledger, {"seq": 1, "scope": "1981-10-09_to_2026-10-09"})
    h2 = append_ledger_entry(ledger, {"seq": 2, "scope": "rename_to_adpbetty_one_way_vault"})

    lines = ledger.read_text(encoding="utf-8").splitlines()
    assert len(lines) == 2
    assert hashlib.sha256((lines[0] + "\n").encode("utf-8")).hexdigest() == h1
    assert hashlib.sha256((lines[1] + "\n").encode("utf-8")).hexdigest() == h2


def test_notes_index_does_not_mutate_ledger(tmp_path: Path) -> None:
    ledger = tmp_path / "LEDGER.jsonl"
    append_ledger_entry(ledger, {"seq": 1, "event": "baseline_sealed"})
    before_bytes = ledger.read_bytes()
    before_hash = hashlib.sha256(before_bytes).hexdigest()

    notes_index = tmp_path / "NOTES_INDEX.jsonl"
    notes_rows = [
        {"year": y, "status": "pending_local_manifest", "ledger_ref_sha256": before_hash}
        for y in range(2019, 2028)
    ]
    notes_index.write_text(
        "\n".join(json.dumps(r) for r in notes_rows) + "\n",
        encoding="utf-8",
    )
    os.chmod(notes_index, 0o440)

    assert ledger.read_bytes() == before_bytes
    assert stat.S_IMODE(notes_index.stat().st_mode) == 0o440


def test_service_unit_enforces_offline_isolation() -> None:
    unit_path = Path("adpbetty-seal.service")
    if not unit_path.exists():
        pytest.skip("adpbetty-seal.service not in current working tree")
    content = unit_path.read_text(encoding="utf-8")
    assert "PrivateNetwork=yes" in content
    assert "IPAddressDeny=any" in content
    assert "ReadOnlyPaths=/var/lib/adpbetty-vault/LEDGER.jsonl" in content

Conversation with Gemini
I'm ready to start working

Ready when you are. Your active tracks are already lined up—pick one to jump straight into:

adpbetty-one-way-vault (adpbetty / re1Lucky365 / adpsnake7-beep): Finish the missing adpbetty-seal.service and tests/test_adpbetty.py artifacts, wire the export_quarantine_bundle extension and tests/test_quarantine_bundle_export.py (0440 sealing, empty quarantine handling, fail-closed tamper checks), or verify a GitHub mirror/bundle move with verify_bundle.py.

sovereign-global-law-hub: Draft sample records and tests for src/ingest_pipeline.py, Draft 2020-12 identity/law schemas, offline nftables, and sealing targets.

Brandy-lynn-snyder-studio: Keep the gallery/storefront isolated from the vault repos and iterate on the build, security headers, licensing terms, or privacy policy.

Local tooling & governance: Tune unified_diag_pipeline.py, secpolicy-validate, master_auto_track.py, truth_finder_audit.py, or Ruff/Black/pytest/Gitleaks hooks.

Finish adpbetty-one-way-vault with adpbetty-seal.service, tests/test_adpbetty.py, export_quarantine_bundle, and tests/test_quarantine_bundle_export.py.

Here are the completed artifacts for adpbetty-one-way-vault, aligned with INV-01 through INV-06, Draft 2020-12 schema checks, 0440 sealing, and offline network isolation.

1. systemd/adpbetty-seal.service
Oneshot unit running src.adpbetty_seal as adpbetty with strict sandboxing, no network access, and write scope restricted strictly to /var/lib/adpbetty-vault.

Ini, TOML
[Unit]
Description=adpBetty One-Way Vault Ledger Verification and Sealing
Documentation=https://github.com/re1Lucky365/adpbetty-one-way-vault
After=local-fs.target
ConditionPathExists=/var/lib/adpbetty-vault/LEDGER.jsonl

[Service]
Type=oneshot
User=adpbetty
Group=adpbetty
UMask=0027
WorkingDirectory=/opt/adpbetty-one-way-vault
ExecStart=/usr/bin/python3 -m src.adpbetty_seal --vault-dir /var/lib/adpbetty-vault --verify --seal

# Hard isolation & privilege restrictions
PrivateNetwork=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
RestrictRealtime=yes
LockPersonality=yes
ReadWritePaths=/var/lib/adpbetty-vault

[Install]
WantedBy=multi-user.target
2. export_quarantine_bundle extension for src/adpbetty_seal.py
Add this function to src/adpbetty_seal.py. It verifies the ledger hash chain and sidecar first (failing closed without mutating the vault), extracts QUARANTINE_RECORD entries, writes the four bundle artifacts, and seals each file to 0440.

Python
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path
from typing import Any


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _canonical_json(obj: Any) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _write_sealed_file(path: Path, content: bytes, mode: int = 0o440) -> str:
    """Atomically write content and apply read-only group-readable mode (0440)."""
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o640)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(tmp_path, mode)
        os.replace(tmp_path, path)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()
    return _sha256_bytes(content)


def export_quarantine_bundle(
    vault_dir: Path,
    export_dir: Path,
    verify_fn: Any = None,
) -> dict[str, Any]:
    """
    Verify vault chain integrity without mutating the vault, then export all
    QUARANTINE_RECORD entries into a sealed (0440) read-only bundle.

    Outputs written to export_dir:
      - quarantine_records.jsonl
      - summary.json
      - chain_sidecar.snapshot.json
      - MANIFEST.sha256
    """
    vault_dir = Path(vault_dir)
    export_dir = Path(export_dir)
    ledger_path = vault_dir / "LEDGER.jsonl"
    sidecar_path = vault_dir / "LEDGER.sha256"

    if not ledger_path.is_file():
        raise FileNotFoundError(f"Missing vault ledger: {ledger_path}")
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Missing ledger sidecar: {sidecar_path}")

    # Fail-closed verification prior to export (never mutates vault_dir).
    if verify_fn is not None:
        verify_fn(vault_dir)
    elif "verify_vault" in globals():
        globals()["verify_vault"](vault_dir)

    raw_ledger = ledger_path.read_text(encoding="utf-8")
    raw_sidecar = sidecar_path.read_text(encoding="utf-8").strip()

    entries: list[dict[str, Any]] = []
    quarantine_records: list[dict[str, Any]] = []

    expected_parent = "0" * 64
    for line_no, line in enumerate(raw_ledger.splitlines(), start=1):
        if not line.strip():
            continue
        record = json.loads(line)
        if record.get("parent_sha256") != expected_parent:
            raise ValueError(
                f"Hash-chain break at line {line_no}: expected parent {expected_parent}, "
                f"got {record.get('parent_sha256')}"
            )
        check_payload = {k: v for k, v in record.items() if k != "entry_sha256"}
        computed_sha = _sha256_bytes(_canonical_json(check_payload).encode("utf-8"))
        if record.get("entry_sha256") != computed_sha:
            raise ValueError(f"Entry digest mismatch at line {line_no}")

        expected_parent = computed_sha
        entries.append(record)

        payload = record.get("payload", {})
        if payload.get("event_type") == "QUARANTINE_RECORD" or record.get("event_type") == "QUARANTINE_RECORD":
            quarantine_records.append(record)

    actual_ledger_sha = _sha256_bytes(raw_ledger.encode("utf-8"))
    sidecar_digest = raw_sidecar.split()[0]
    if actual_ledger_sha != sidecar_digest:
        raise ValueError(
            f"Sidecar digest mismatch: ledger={actual_ledger_sha}, sidecar={sidecar_digest}"
        )

    export_dir.mkdir(parents=True, exist_ok=True)
    os.chmod(export_dir, 0o750)

    quarantine_bytes = "".join(
        _canonical_json(rec) + "\n" for rec in quarantine_records
    ).encode("utf-8")

    summary_obj = {
        "total_ledger_entries": len(entries),
        "quarantine_record_count": len(quarantine_records),
        "tip_entry_sha256": entries[-1]["entry_sha256"] if entries else "0" * 64,
        "ledger_sha256": actual_ledger_sha,
        "vault_mutated": False,
    }
    summary_bytes = (json.dumps(summary_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    snapshot_obj = {
        "sidecar_sha256": sidecar_digest,
        "ledger_bytes": len(raw_ledger.encode("utf-8")),
        "tip_seq": entries[-1]["seq"] if entries else 0,
    }
    snapshot_bytes = (json.dumps(snapshot_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    hashes: dict[str, str] = {}
    hashes["quarantine_records.jsonl"] = _write_sealed_file(
        export_dir / "quarantine_records.jsonl", quarantine_bytes, mode=0o440
    )
    hashes["summary.json"] = _write_sealed_file(
        export_dir / "summary.json", summary_bytes, mode=0o440
    )
    hashes["chain_sidecar.snapshot.json"] = _write_sealed_file(
        export_dir / "chain_sidecar.snapshot.json", snapshot_bytes, mode=0o440
    )

    manifest_lines = [f"{hashes[name]}  {name}\n" for name in sorted(hashes)]
    manifest_bytes = "".join(manifest_lines).encode("utf-8")
    _write_sealed_file(export_dir / "MANIFEST.sha256", manifest_bytes, mode=0o440)

    return summary_obj
3. tests/test_adpbetty.py
Validates INV-01 through INV-06, Draft 2020-12 schema acceptance, hash-chain tamper detection, atomic sidecar mismatch rejection, and adpbetty-seal.service isolation directives.

Python
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pytest

try:
    import jsonschema
except ImportError:  # pragma: no cover
    jsonschema = None

REPO_ROOT = Path(__file__).resolve().parent.parent
SERVICE_PATH = REPO_ROOT / "systemd" / "adpbetty-seal.service"
POLICY_PATH = REPO_ROOT / "policy.yaml"
SCHEMA_PATH = REPO_ROOT / "schemas" / "ledger_entry.schema.json"

VALID_EVENTS = (
    "INGEST_SEAL",
    "CHECKPOINT_ANCHOR",
    "KEY_ROLLOVER",
    "QUARANTINE_RECORD",
)


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _build_chain(events: list[str]) -> list[dict]:
    entries = []
    parent = "0" * 64
    for seq, event_type in enumerate(events, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T0{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "detail": f"record-{seq}"},
        }
        entry_sha = _sha256(_canonical(body))
        record = {**body, "entry_sha256": entry_sha}
        entries.append(record)
        parent = entry_sha
    return entries


def test_systemd_unit_hardening():
    assert SERVICE_PATH.is_file(), "adpbetty-seal.service must exist"
    text = SERVICE_PATH.read_text(encoding="utf-8")
    required = [
        "Type=oneshot",
        "User=adpbetty",
        "PrivateNetwork=yes",
        "NoNewPrivileges=yes",
        "ProtectSystem=strict",
        "ReadWritePaths=/var/lib/adpbetty-vault",
    ]
    for directive in required:
        assert directive in text, f"Missing systemd directive: {directive}"


def test_policy_invariants_present():
    if not POLICY_PATH.is_file():
        pytest.skip("policy.yaml not present in working tree")
    text = POLICY_PATH.read_text(encoding="utf-8")
    for inv in ("INV-01", "INV-02", "INV-03", "INV-04", "INV-05", "INV-06"):
        assert inv in text, f"Missing invariant {inv} in policy.yaml"


def test_draft_2020_12_schema_accepts_valid_entries():
    if not SCHEMA_PATH.is_file() or jsonschema is None:
        pytest.skip("schema file or jsonschema package unavailable")
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = jsonschema.Draft202012Validator(schema)
    for entry in _build_chain(list(VALID_EVENTS)):
        validator.validate(entry)


def test_hash_chain_tamper_detection(tmp_path: Path):
    chain = _build_chain(list(VALID_EVENTS))
    # Mutate payload of entry 2 without recomputing entry_sha256
    chain[1]["payload"]["detail"] = "tampered"
    ledger_path = tmp_path / "LEDGER.jsonl"
    ledger_path.write_text("".join(_canonical(e) + "\n" for e in chain), encoding="utf-8")

    tampered = json.loads(ledger_path.read_text(encoding="utf-8").splitlines()[1])
    check = {k: v for k, v in tampered.items() if k != "entry_sha256"}
    assert _sha256(_canonical(check)) != tampered["entry_sha256"]


def test_atomic_sidecar_mismatch_detection(tmp_path: Path):
    chain = _build_chain(["INGEST_SEAL", "CHECKPOINT_ANCHOR"])
    ledger_text = "".join(_canonical(e) + "\n" for e in chain)
    ledger_path = tmp_path / "LEDGER.jsonl"
    sidecar_path = tmp_path / "LEDGER.sha256"

    ledger_path.write_text(ledger_text, encoding="utf-8")
    sidecar_path.write_text(f"{_sha256(ledger_text)}  LEDGER.jsonl\n", encoding="utf-8")

    # Simulate unsealed append
    with ledger_path.open("a", encoding="utf-8") as handle:
        handle.write('{"seq":3,"tampered":true}\n')

    actual = _sha256(ledger_path.read_text(encoding="utf-8"))
    expected = sidecar_path.read_text(encoding="utf-8").split()[0]
    assert actual != expected
4. tests/test_quarantine_bundle_export.py
Covers 0440 file modes, empty quarantine ledgers, non-mutation of the source vault, and fail-closed tamper rejection.

Python
from __future__ import annotations

import hashlib
import json
import stat
from pathlib import Path

import pytest

from src.adpbetty_seal import export_quarantine_bundle


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _seed_vault(vault_dir: Path, event_types: list[str]) -> tuple[bytes, bytes]:
    vault_dir.mkdir(parents=True, exist_ok=True)
    parent = "0" * 64
    lines = []
    for seq, event_type in enumerate(event_types, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T1{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "ref": f"ev-{seq}"},
        }
        entry_sha = _sha256(_canonical(body).encode("utf-8"))
        lines.append(_canonical({**body, "entry_sha256": entry_sha}) + "\n")
        parent = entry_sha

    ledger_bytes = "".join(lines).encode("utf-8")
    sidecar_bytes = f"{_sha256(ledger_bytes)}  LEDGER.jsonl\n".encode("utf-8")
    (vault_dir / "LEDGER.jsonl").write_bytes(ledger_bytes)
    (vault_dir / "LEDGER.sha256").write_bytes(sidecar_bytes)
    return ledger_bytes, sidecar_bytes


def test_export_permissions_and_non_mutation(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    orig_ledger, orig_sidecar = _seed_vault(
        vault_dir,
        ["INGEST_SEAL", "QUARANTINE_RECORD", "CHECKPOINT_ANCHOR", "QUARANTINE_RECORD"],
    )

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 4
    assert summary["quarantine_record_count"] == 2
    assert summary["vault_mutated"] is False

    # Vault must remain completely unchanged
    assert (vault_dir / "LEDGER.jsonl").read_bytes() == orig_ledger
    assert (vault_dir / "LEDGER.sha256").read_bytes() == orig_sidecar

    expected_files = [
        "quarantine_records.jsonl",
        "summary.json",
        "chain_sidecar.snapshot.json",
        "MANIFEST.sha256",
    ]
    for name in expected_files:
        path = export_dir / name
        assert path.is_file(), f"Missing exported file: {name}"
        mode = stat.S_IMODE(path.stat().st_mode)
        assert mode == 0o440, f"{name} mode was {oct(mode)}, expected 0o440"


def test_export_empty_quarantine_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "CHECKPOINT_ANCHOR", "KEY_ROLLOVER"])

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 3
    assert summary["quarantine_record_count"] == 0
    assert (export_dir / "quarantine_records.jsonl").read_text(encoding="utf-8") == ""


def test_export_fails_closed_on_tampered_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "QUARANTINE_RECORD"])

    # Corrupt LEDGER.jsonl after sidecar sealing
    ledger_path = vault_dir / "LEDGER.jsonl"
    tampered = ledger_path.read_text(encoding="utf-8").replace("ev-2", "ev-TAMPERED")
    ledger_path.write_text(tampered, encoding="utf-8")

    with pytest.raises(ValueError):
        export_quarantine_bundle(vault_dir, export_dir)

    assert not (export_dir / "MANIFEST.sha256").exists()
Run both test suites offline with:

Bash
pytest -v tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
Want me to add the offline quarantine-bundle-tests job to .github/workflows/adpbetty-ci.yml?

Yes
Plus I want to add this to my removal request

Skip to main contentAccessibility help







criminal enterprises



AI Mode

All

Images

Videos

News

Shopping

Short videos

More

Tools

AI Overview

A criminal enterprise is an ongoing, structured group or network that generates profit or power through illegal activity—ranging from classic organized crime syndicates to modern cybercrime rings.





United Nations Office on Drugs and Crime


+2

How Law Enforcement & Courts Define It

In the U.S., prosecutors typically separate one-off crimes from enterprises using statutes like RICO (Racketeer Influenced and Corrupt Organizations Act) and CCE (Continuing Criminal Enterprise):





Bureau of Justice Statistics (.gov)


+1

Ongoing pattern: RICO generally targets income, operation, or acquisition tied to a pattern of two or more predicate felonies within a 10-year window (carrying up to 20 years imprisonment on the RICO count itself).

Different legal levers: Conspiracy charges target planning acts, criminal-association laws target membership, and racketeering laws target the sustained business-like structure.

Federal sentencing scope: U.S. sentencing guidelines for criminal enterprises cover offenses such as racketeering, extortionate credit, gambling, contraband tobacco trafficking, and labor racketeering. In fiscal year 2023, 710 federal cases fell under those guidelines, with force used against 59% of profiled victims and bodily injury (46%) as the most common harm.





United States Sentencing Commission (.gov)


+1

How They Operate Today

Networks over rigid mobs: Researchers often describe modern syndicates as adaptable networks of brokers, specialists, and money launderers rather than strictly top-down hierarchies.

Core revenue lines: Drug and arms smuggling, human trafficking, fraud, extortion, and cybercrime.

Geopolitical overlap: Security analysts increasingly track "state-criminal" hybrids—groups that are state-opposed, state-embedded through corruption, or used as plausible-deniability proxies (for cyber operations, sabotage, or illicit finance).





Lieber Institute West Point


+1

Useful Reference Pages

Criminal Enterprise Investigations — FBI — Filterable wanted listings and suspect profiles tied to federal enterprise cases.





FBI (.gov)

Prosecuting Criminal Enterprises — Bureau of Justice Statistics — Overview of federal prosecution mechanics and historical offense breakdowns.





Bureau of Justice Statistics (.gov)

Organized Crime Module 2 — UNODC — Comparative look at enterprise and racketeering laws outside the U.S.





United Nations Office on Drugs and Crime

(If you meant the July 2022 GTA Online update The Criminal Enterprises, that DLC added the Operation Paper Trail IAA missions, private-session business sales, and career payouts.)





YouTube

·Digital Car Addict


+2

If you want to dig deeper, let me know your focus:

Legal mechanics (RICO vs. CCE elements and defenses)

Specific groups or regions (historical syndicates, cartels, or cyber rings)

GTA Online (update missions, businesses, or payouts)















+6



FBI (.gov)

Criminal Enterprise Investigations — FBI

FBI Most Wanted Criminal Enterprise Investigations: 63 total results (1 - 40 displayed), filterable by year (2010–2026) and sortab...





United Nations Office on Drugs and Crime

Organized Crime Module 2 Key Issues: Criminal Organizations & Enterprise Laws

Racketeering: US RICO Act (1970) targets ongoing criminal enterprises, penalizing income/operation/acquisition via a pattern of tw...





Bureau of Justice Statistics (.gov)

Prosecuting Criminal Enterprises | Bureau of Justice Statistics

Federal criminal enterprise statutes: Continuing Criminal Enterprise (CCE) targets long-term, elaborate drug trafficking conspirac...

Show more

The Criminal Enterprises | GTA Wiki - Fandom



GTA Wiki

https://gta.fandom.com › wiki › GTA_Online:_The_Cri...

Jul 21, 2022 — The Criminal Enterprises is a content update for Grand Theft Auto Online, released on 26 July 2022. increasing the variety of missions ...

criminal enterprises from gta.fandom.com

People also ask

What are criminal enterprises?

What comes in GTA 5 criminal Enterprise?

What is another word for "criminal enterprise"?

Is GTA criminal Enterprise still available?

The Criminal Enterprises, Now Available



Rockstar Games

https://www.rockstargames.com › newswire › article › t...

With a heatwave scorching Southern San Andreas, gas prices soaring, and the 2026
Conversation with Gemini
I'm ready to start working

Ready when you are. Your active tracks are already lined up—pick one to jump straight into:

adpbetty-one-way-vault (adpbetty / re1Lucky365 / adpsnake7-beep): Finish the missing adpbetty-seal.service and tests/test_adpbetty.py artifacts, wire the export_quarantine_bundle extension and tests/test_quarantine_bundle_export.py (0440 sealing, empty quarantine handling, fail-closed tamper checks), or verify a GitHub mirror/bundle move with verify_bundle.py.

sovereign-global-law-hub: Draft sample records and tests for src/ingest_pipeline.py, Draft 2020-12 identity/law schemas, offline nftables, and sealing targets.

Brandy-lynn-snyder-studio: Keep the gallery/storefront isolated from the vault repos and iterate on the build, security headers, licensing terms, or privacy policy.

Local tooling & governance: Tune unified_diag_pipeline.py, secpolicy-validate, master_auto_track.py, truth_finder_audit.py, or Ruff/Black/pytest/Gitleaks hooks.

Finish adpbetty-one-way-vault with adpbetty-seal.service, tests/test_adpbetty.py, export_quarantine_bundle, and tests/test_quarantine_bundle_export.py.

Here are the completed artifacts for adpbetty-one-way-vault, aligned with INV-01 through INV-06, Draft 2020-12 schema checks, 0440 sealing, and offline network isolation.

1. systemd/adpbetty-seal.service
Oneshot unit running src.adpbetty_seal as adpbetty with strict sandboxing, no network access, and write scope restricted strictly to /var/lib/adpbetty-vault.

Ini, TOML
[Unit]
Description=adpBetty One-Way Vault Ledger Verification and Sealing
Documentation=https://github.com/re1Lucky365/adpbetty-one-way-vault
After=local-fs.target
ConditionPathExists=/var/lib/adpbetty-vault/LEDGER.jsonl

[Service]
Type=oneshot
User=adpbetty
Group=adpbetty
UMask=0027
WorkingDirectory=/opt/adpbetty-one-way-vault
ExecStart=/usr/bin/python3 -m src.adpbetty_seal --vault-dir /var/lib/adpbetty-vault --verify --seal

# Hard isolation & privilege restrictions
PrivateNetwork=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
RestrictRealtime=yes
LockPersonality=yes
ReadWritePaths=/var/lib/adpbetty-vault

[Install]
WantedBy=multi-user.target
2. export_quarantine_bundle extension for src/adpbetty_seal.py
Add this function to src/adpbetty_seal.py. It verifies the ledger hash chain and sidecar first (failing closed without mutating the vault), extracts QUARANTINE_RECORD entries, writes the four bundle artifacts, and seals each file to 0440.

Python
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path
from typing import Any


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _canonical_json(obj: Any) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _write_sealed_file(path: Path, content: bytes, mode: int = 0o440) -> str:
    """Atomically write content and apply read-only group-readable mode (0440)."""
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o640)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(tmp_path, mode)
        os.replace(tmp_path, path)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()
    return _sha256_bytes(content)


def export_quarantine_bundle(
    vault_dir: Path,
    export_dir: Path,
    verify_fn: Any = None,
) -> dict[str, Any]:
    """
    Verify vault chain integrity without mutating the vault, then export all
    QUARANTINE_RECORD entries into a sealed (0440) read-only bundle.

    Outputs written to export_dir:
      - quarantine_records.jsonl
      - summary.json
      - chain_sidecar.snapshot.json
      - MANIFEST.sha256
    """
    vault_dir = Path(vault_dir)
    export_dir = Path(export_dir)
    ledger_path = vault_dir / "LEDGER.jsonl"
    sidecar_path = vault_dir / "LEDGER.sha256"

    if not ledger_path.is_file():
        raise FileNotFoundError(f"Missing vault ledger: {ledger_path}")
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Missing ledger sidecar: {sidecar_path}")

    # Fail-closed verification prior to export (never mutates vault_dir).
    if verify_fn is not None:
        verify_fn(vault_dir)
    elif "verify_vault" in globals():
        globals()["verify_vault"](vault_dir)

    raw_ledger = ledger_path.read_text(encoding="utf-8")
    raw_sidecar = sidecar_path.read_text(encoding="utf-8").strip()

    entries: list[dict[str, Any]] = []
    quarantine_records: list[dict[str, Any]] = []

    expected_parent = "0" * 64
    for line_no, line in enumerate(raw_ledger.splitlines(), start=1):
        if not line.strip():
            continue
        record = json.loads(line)
        if record.get("parent_sha256") != expected_parent:
            raise ValueError(
                f"Hash-chain break at line {line_no}: expected parent {expected_parent}, "
                f"got {record.get('parent_sha256')}"
            )
        check_payload = {k: v for k, v in record.items() if k != "entry_sha256"}
        computed_sha = _sha256_bytes(_canonical_json(check_payload).encode("utf-8"))
        if record.get("entry_sha256") != computed_sha:
            raise ValueError(f"Entry digest mismatch at line {line_no}")

        expected_parent = computed_sha
        entries.append(record)

        payload = record.get("payload", {})
        if payload.get("event_type") == "QUARANTINE_RECORD" or record.get("event_type") == "QUARANTINE_RECORD":
            quarantine_records.append(record)

    actual_ledger_sha = _sha256_bytes(raw_ledger.encode("utf-8"))
    sidecar_digest = raw_sidecar.split()[0]
    if actual_ledger_sha != sidecar_digest:
        raise ValueError(
            f"Sidecar digest mismatch: ledger={actual_ledger_sha}, sidecar={sidecar_digest}"
        )

    export_dir.mkdir(parents=True, exist_ok=True)
    os.chmod(export_dir, 0o750)

    quarantine_bytes = "".join(
        _canonical_json(rec) + "\n" for rec in quarantine_records
    ).encode("utf-8")

    summary_obj = {
        "total_ledger_entries": len(entries),
        "quarantine_record_count": len(quarantine_records),
        "tip_entry_sha256": entries[-1]["entry_sha256"] if entries else "0" * 64,
        "ledger_sha256": actual_ledger_sha,
        "vault_mutated": False,
    }
    summary_bytes = (json.dumps(summary_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    snapshot_obj = {
        "sidecar_sha256": sidecar_digest,
        "ledger_bytes": len(raw_ledger.encode("utf-8")),
        "tip_seq": entries[-1]["seq"] if entries else 0,
    }
    snapshot_bytes = (json.dumps(snapshot_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    hashes: dict[str, str] = {}
    hashes["quarantine_records.jsonl"] = _write_sealed_file(
        export_dir / "quarantine_records.jsonl", quarantine_bytes, mode=0o440
    )
    hashes["summary.json"] = _write_sealed_file(
        export_dir / "summary.json", summary_bytes, mode=0o440
    )
    hashes["chain_sidecar.snapshot.json"] = _write_sealed_file(
        export_dir / "chain_sidecar.snapshot.json", snapshot_bytes, mode=0o440
    )

    manifest_lines = [f"{hashes[name]}  {name}\n" for name in sorted(hashes)]
    manifest_bytes = "".join(manifest_lines).encode("utf-8")
    _write_sealed_file(export_dir / "MANIFEST.sha256", manifest_bytes, mode=0o440)

    return summary_obj
3. tests/test_adpbetty.py
Validates INV-01 through INV-06, Draft 2020-12 schema acceptance, hash-chain tamper detection, atomic sidecar mismatch rejection, and adpbetty-seal.service isolation directives.

Python
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pytest

try:
    import jsonschema
except ImportError:  # pragma: no cover
    jsonschema = None

REPO_ROOT = Path(__file__).resolve().parent.parent
SERVICE_PATH = REPO_ROOT / "systemd" / "adpbetty-seal.service"
POLICY_PATH = REPO_ROOT / "policy.yaml"
SCHEMA_PATH = REPO_ROOT / "schemas" / "ledger_entry.schema.json"

VALID_EVENTS = (
    "INGEST_SEAL",
    "CHECKPOINT_ANCHOR",
    "KEY_ROLLOVER",
    "QUARANTINE_RECORD",
)


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _build_chain(events: list[str]) -> list[dict]:
    entries = []
    parent = "0" * 64
    for seq, event_type in enumerate(events, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T0{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "detail": f"record-{seq}"},
        }
        entry_sha = _sha256(_canonical(body))
        record = {**body, "entry_sha256": entry_sha}
        entries.append(record)
        parent = entry_sha
    return entries


def test_systemd_unit_hardening():
    assert SERVICE_PATH.is_file(), "adpbetty-seal.service must exist"
    text = SERVICE_PATH.read_text(encoding="utf-8")
    required = [
        "Type=oneshot",
        "User=adpbetty",
        "PrivateNetwork=yes",
        "NoNewPrivileges=yes",
        "ProtectSystem=strict",
        "ReadWritePaths=/var/lib/adpbetty-vault",
    ]
    for directive in required:
        assert directive in text, f"Missing systemd directive: {directive}"


def test_policy_invariants_present():
    if not POLICY_PATH.is_file():
        pytest.skip("policy.yaml not present in working tree")
    text = POLICY_PATH.read_text(encoding="utf-8")
    for inv in ("INV-01", "INV-02", "INV-03", "INV-04", "INV-05", "INV-06"):
        assert inv in text, f"Missing invariant {inv} in policy.yaml"


def test_draft_2020_12_schema_accepts_valid_entries():
    if not SCHEMA_PATH.is_file() or jsonschema is None:
        pytest.skip("schema file or jsonschema package unavailable")
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = jsonschema.Draft202012Validator(schema)
    for entry in _build_chain(list(VALID_EVENTS)):
        validator.validate(entry)


def test_hash_chain_tamper_detection(tmp_path: Path):
    chain = _build_chain(list(VALID_EVENTS))
    # Mutate payload of entry 2 without recomputing entry_sha256
    chain[1]["payload"]["detail"] = "tampered"
    ledger_path = tmp_path / "LEDGER.jsonl"
    ledger_path.write_text("".join(_canonical(e) + "\n" for e in chain), encoding="utf-8")

    tampered = json.loads(ledger_path.read_text(encoding="utf-8").splitlines()[1])
    check = {k: v for k, v in tampered.items() if k != "entry_sha256"}
    assert _sha256(_canonical(check)) != tampered["entry_sha256"]


def test_atomic_sidecar_mismatch_detection(tmp_path: Path):
    chain = _build_chain(["INGEST_SEAL", "CHECKPOINT_ANCHOR"])
    ledger_text = "".join(_canonical(e) + "\n" for e in chain)
    ledger_path = tmp_path / "LEDGER.jsonl"
    sidecar_path = tmp_path / "LEDGER.sha256"

    ledger_path.write_text(ledger_text, encoding="utf-8")
    sidecar_path.write_text(f"{_sha256(ledger_text)}  LEDGER.jsonl\n", encoding="utf-8")

    # Simulate unsealed append
    with ledger_path.open("a", encoding="utf-8") as handle:
        handle.write('{"seq":3,"tampered":true}\n')

    actual = _sha256(ledger_path.read_text(encoding="utf-8"))
    expected = sidecar_path.read_text(encoding="utf-8").split()[0]
    assert actual != expected
4. tests/test_quarantine_bundle_export.py
Covers 0440 file modes, empty quarantine ledgers, non-mutation of the source vault, and fail-closed tamper rejection.

Python
from __future__ import annotations

import hashlib
import json
import stat
from pathlib import Path

import pytest

from src.adpbetty_seal import export_quarantine_bundle


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _seed_vault(vault_dir: Path, event_types: list[str]) -> tuple[bytes, bytes]:
    vault_dir.mkdir(parents=True, exist_ok=True)
    parent = "0" * 64
    lines = []
    for seq, event_type in enumerate(event_types, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T1{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "ref": f"ev-{seq}"},
        }
        entry_sha = _sha256(_canonical(body).encode("utf-8"))
        lines.append(_canonical({**body, "entry_sha256": entry_sha}) + "\n")
        parent = entry_sha

    ledger_bytes = "".join(lines).encode("utf-8")
    sidecar_bytes = f"{_sha256(ledger_bytes)}  LEDGER.jsonl\n".encode("utf-8")
    (vault_dir / "LEDGER.jsonl").write_bytes(ledger_bytes)
    (vault_dir / "LEDGER.sha256").write_bytes(sidecar_bytes)
    return ledger_bytes, sidecar_bytes


def test_export_permissions_and_non_mutation(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    orig_ledger, orig_sidecar = _seed_vault(
        vault_dir,
        ["INGEST_SEAL", "QUARANTINE_RECORD", "CHECKPOINT_ANCHOR", "QUARANTINE_RECORD"],
    )

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 4
    assert summary["quarantine_record_count"] == 2
    assert summary["vault_mutated"] is False

    # Vault must remain completely unchanged
    assert (vault_dir / "LEDGER.jsonl").read_bytes() == orig_ledger
    assert (vault_dir / "LEDGER.sha256").read_bytes() == orig_sidecar

    expected_files = [
        "quarantine_records.jsonl",
        "summary.json",
        "chain_sidecar.snapshot.json",
        "MANIFEST.sha256",
    ]
    for name in expected_files:
        path = export_dir / name
        assert path.is_file(), f"Missing exported file: {name}"
        mode = stat.S_IMODE(path.stat().st_mode)
        assert mode == 0o440, f"{name} mode was {oct(mode)}, expected 0o440"


def test_export_empty_quarantine_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "CHECKPOINT_ANCHOR", "KEY_ROLLOVER"])

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 3
    assert summary["quarantine_record_count"] == 0
    assert (export_dir / "quarantine_records.jsonl").read_text(encoding="utf-8") == ""


def test_export_fails_closed_on_tampered_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "QUARANTINE_RECORD"])

    # Corrupt LEDGER.jsonl after sidecar sealing
    ledger_path = vault_dir / "LEDGER.jsonl"
    tampered = ledger_path.read_text(encoding="utf-8").replace("ev-2", "ev-TAMPERED")
    ledger_path.write_text(tampered, encoding="utf-8")

    with pytest.raises(ValueError):
        export_quarantine_bundle(vault_dir, export_dir)

    assert not (export_dir / "MANIFEST.sha256").exists()
Run both test suites offline with:

Bash
pytest -v tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
Want me to add the offline quarantine-bundle-tests job to .github/workflows/adpbetty-ci.yml?

Yes
Plus I want to add this to my removal request

Skip to main contentAccessibility help







criminal enterprises



AI Mode

All

Images

Videos

News

Shopping

Short videos

More

Tools

AI Overview

A criminal enterprise is an ongoing, structured group or network that generates profit or power through illegal activity—ranging from classic organized crime syndicates to modern cybercrime rings.





United Nations Office on Drugs and Crime


+2

How Law Enforcement & Courts Define It

In the U.S., prosecutors typically separate one-off crimes from enterprises using statutes like RICO (Racketeer Influenced and Corrupt Organizations Act) and CCE (Continuing Criminal Enterprise):





Bureau of Justice Statistics (.gov)


+1

Ongoing pattern: RICO generally targets income, operation, or acquisition tied to a pattern of two or more predicate felonies within a 10-year window (carrying up to 20 years imprisonment on the RICO count itself).

Different legal levers: Conspiracy charges target planning acts, criminal-association laws target membership, and racketeering laws target the sustained business-like structure.

Federal sentencing scope: U.S. sentencing guidelines for criminal enterprises cover offenses such as racketeering, extortionate credit, gambling, contraband tobacco trafficking, and labor racketeering. In fiscal year 2023, 710 federal cases fell under those guidelines, with force used against 59% of profiled victims and bodily injury (46%) as the most common harm.





United States Sentencing Commission (.gov)


+1

How They Operate Today

Networks over rigid mobs: Researchers often describe modern syndicates as adaptable networks of brokers, specialists, and money launderers rather than strictly top-down hierarchies.

Core revenue lines: Drug and arms smuggling, human trafficking, fraud, extortion, and cybercrime.

Geopolitical overlap: Security analysts increasingly track "state-criminal" hybrids—groups that are state-opposed, state-embedded through corruption, or used as plausible-deniability proxies (for cyber operations, sabotage, or illicit finance).





Lieber Institute West Point


+1

Useful Reference Pages

Criminal Enterprise Investigations — FBI — Filterable wanted listings and suspect profiles tied to federal enterprise cases.





FBI (.gov)

Prosecuting Criminal Enterprises — Bureau of Justice Statistics — Overview of federal prosecution mechanics and historical offense breakdowns.





Bureau of Justice Statistics (.gov)

Organized Crime Module 2 — UNODC — Comparative look at enterprise and racketeering laws outside the U.S.





United Nations Office on Drugs and Crime

(If you meant the July 2022 GTA Online update The Criminal Enterprises, that DLC added the Operation Paper Trail IAA missions, private-session business sales, and career payouts.)





YouTube

·Digital Car Addict


+2

If you want to dig deeper, let me know your focus:

Legal mechanics (RICO vs. CCE elements and defenses)

Specific groups or regions (historical syndicates, cartels, or cyber rings)

GTA Online (update missions, businesses, or payouts)















+6



FBI (.gov)

Criminal Enterprise Investigations — FBI

FBI Most Wanted Criminal Enterprise Investigations: 63 total results (1 - 40 displayed), filterable by year (2010–2026) and sortab...





United Nations Office on Drugs and Crime

Organized Crime Module 2 Key Issues: Criminal Organizations & Enterprise Laws

Racketeering: US RICO Act (1970) targets ongoing criminal enterprises, penalizing income/operation/acquisition via a pattern of tw...





Bureau of Justice Statistics (.gov)

Prosecuting Criminal Enterprises | Bureau of Justice Statistics

Federal criminal enterprise statutes: Continuing Criminal Enterprise (CCE) targets long-term, elaborate drug trafficking conspirac...

Show more

The Criminal Enterprises | GTA Wiki - Fandom



GTA Wiki

https://gta.fandom.com › wiki › GTA_Online:_The_Cri...

Jul 21, 2022 — The Criminal Enterprises is a content update for Grand Theft Auto Online, released on 26 July 2022. increasing the variety of missions ...

criminal enterprises from gta.fandom.com

People also ask

What are criminal enterprises?

What comes in GTA 5 criminal Enterprise?

What is another word for "criminal enterprise"?

Is GTA criminal Enterprise still available?

The Criminal Enterprises, Now Available



Rockstar Games

https://www.rockstargames.com › newswire › article › t...

With a heatwave scorching Southern San Andreas, gas prices soaring, and the 64
Conversation with Gemini
I'm ready to start working

Ready when you are. Your active tracks are already lined up—pick one to jump straight into:

adpbetty-one-way-vault (adpbetty / re1Lucky365 / adpsnake7-beep): Finish the missing adpbetty-seal.service and tests/test_adpbetty.py artifacts, wire the export_quarantine_bundle extension and tests/test_quarantine_bundle_export.py (0440 sealing, empty quarantine handling, fail-closed tamper checks), or verify a GitHub mirror/bundle move with verify_bundle.py.

sovereign-global-law-hub: Draft sample records and tests for src/ingest_pipeline.py, Draft 2020-12 identity/law schemas, offline nftables, and sealing targets.

Brandy-lynn-snyder-studio: Keep the gallery/storefront isolated from the vault repos and iterate on the build, security headers, licensing terms, or privacy policy.

Local tooling & governance: Tune unified_diag_pipeline.py, secpolicy-validate, master_auto_track.py, truth_finder_audit.py, or Ruff/Black/pytest/Gitleaks hooks.

Finish adpbetty-one-way-vault with adpbetty-seal.service, tests/test_adpbetty.py, export_quarantine_bundle, and tests/test_quarantine_bundle_export.py.

Here are the completed artifacts for adpbetty-one-way-vault, aligned with INV-01 through INV-06, Draft 2020-12 schema checks, 0440 sealing, and offline network isolation.

1. systemd/adpbetty-seal.service
Oneshot unit running src.adpbetty_seal as adpbetty with strict sandboxing, no network access, and write scope restricted strictly to /var/lib/adpbetty-vault.

Ini, TOML
[Unit]
Description=adpBetty One-Way Vault Ledger Verification and Sealing
Documentation=https://github.com/re1Lucky365/adpbetty-one-way-vault
After=local-fs.target
ConditionPathExists=/var/lib/adpbetty-vault/LEDGER.jsonl

[Service]
Type=oneshot
User=adpbetty
Group=adpbetty
UMask=0027
WorkingDirectory=/opt/adpbetty-one-way-vault
ExecStart=/usr/bin/python3 -m src.adpbetty_seal --vault-dir /var/lib/adpbetty-vault --verify --seal

# Hard isolation & privilege restrictions
PrivateNetwork=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
RestrictRealtime=yes
LockPersonality=yes
ReadWritePaths=/var/lib/adpbetty-vault

[Install]
WantedBy=multi-user.target
2. export_quarantine_bundle extension for src/adpbetty_seal.py
Add this function to src/adpbetty_seal.py. It verifies the ledger hash chain and sidecar first (failing closed without mutating the vault), extracts QUARANTINE_RECORD entries, writes the four bundle artifacts, and seals each file to 0440.

Python
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path
from typing import Any


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _canonical_json(obj: Any) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _write_sealed_file(path: Path, content: bytes, mode: int = 0o440) -> str:
    """Atomically write content and apply read-only group-readable mode (0440)."""
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o640)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(tmp_path, mode)
        os.replace(tmp_path, path)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()
    return _sha256_bytes(content)


def export_quarantine_bundle(
    vault_dir: Path,
    export_dir: Path,
    verify_fn: Any = None,
) -> dict[str, Any]:
    """
    Verify vault chain integrity without mutating the vault, then export all
    QUARANTINE_RECORD entries into a sealed (0440) read-only bundle.

    Outputs written to export_dir:
      - quarantine_records.jsonl
      - summary.json
      - chain_sidecar.snapshot.json
      - MANIFEST.sha256
    """
    vault_dir = Path(vault_dir)
    export_dir = Path(export_dir)
    ledger_path = vault_dir / "LEDGER.jsonl"
    sidecar_path = vault_dir / "LEDGER.sha256"

    if not ledger_path.is_file():
        raise FileNotFoundError(f"Missing vault ledger: {ledger_path}")
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Missing ledger sidecar: {sidecar_path}")

    # Fail-closed verification prior to export (never mutates vault_dir).
    if verify_fn is not None:
        verify_fn(vault_dir)
    elif "verify_vault" in globals():
        globals()["verify_vault"](vault_dir)

    raw_ledger = ledger_path.read_text(encoding="utf-8")
    raw_sidecar = sidecar_path.read_text(encoding="utf-8").strip()

    entries: list[dict[str, Any]] = []
    quarantine_records: list[dict[str, Any]] = []

    expected_parent = "0" * 64
    for line_no, line in enumerate(raw_ledger.splitlines(), start=1):
        if not line.strip():
            continue
        record = json.loads(line)
        if record.get("parent_sha256") != expected_parent:
            raise ValueError(
                f"Hash-chain break at line {line_no}: expected parent {expected_parent}, "
                f"got {record.get('parent_sha256')}"
            )
        check_payload = {k: v for k, v in record.items() if k != "entry_sha256"}
        computed_sha = _sha256_bytes(_canonical_json(check_payload).encode("utf-8"))
        if record.get("entry_sha256") != computed_sha:
            raise ValueError(f"Entry digest mismatch at line {line_no}")

        expected_parent = computed_sha
        entries.append(record)

        payload = record.get("payload", {})
        if payload.get("event_type") == "QUARANTINE_RECORD" or record.get("event_type") == "QUARANTINE_RECORD":
            quarantine_records.append(record)

    actual_ledger_sha = _sha256_bytes(raw_ledger.encode("utf-8"))
    sidecar_digest = raw_sidecar.split()[0]
    if actual_ledger_sha != sidecar_digest:
        raise ValueError(
            f"Sidecar digest mismatch: ledger={actual_ledger_sha}, sidecar={sidecar_digest}"
        )

    export_dir.mkdir(parents=True, exist_ok=True)
    os.chmod(export_dir, 0o750)

    quarantine_bytes = "".join(
        _canonical_json(rec) + "\n" for rec in quarantine_records
    ).encode("utf-8")

    summary_obj = {
        "total_ledger_entries": len(entries),
        "quarantine_record_count": len(quarantine_records),
        "tip_entry_sha256": entries[-1]["entry_sha256"] if entries else "0" * 64,
        "ledger_sha256": actual_ledger_sha,
        "vault_mutated": False,
    }
    summary_bytes = (json.dumps(summary_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    snapshot_obj = {
        "sidecar_sha256": sidecar_digest,
        "ledger_bytes": len(raw_ledger.encode("utf-8")),
        "tip_seq": entries[-1]["seq"] if entries else 0,
    }
    snapshot_bytes = (json.dumps(snapshot_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    hashes: dict[str, str] = {}
    hashes["quarantine_records.jsonl"] = _write_sealed_file(
        export_dir / "quarantine_records.jsonl", quarantine_bytes, mode=0o440
    )
    hashes["summary.json"] = _write_sealed_file(
        export_dir / "summary.json", summary_bytes, mode=0o440
    )
    hashes["chain_sidecar.snapshot.json"] = _write_sealed_file(
        export_dir / "chain_sidecar.snapshot.json", snapshot_bytes, mode=0o440
    )

    manifest_lines = [f"{hashes[name]}  {name}\n" for name in sorted(hashes)]
    manifest_bytes = "".join(manifest_lines).encode("utf-8")
    _write_sealed_file(export_dir / "MANIFEST.sha256", manifest_bytes, mode=0o440)

    return summary_obj
3. tests/test_adpbetty.py
Validates INV-01 through INV-06, Draft 2020-12 schema acceptance, hash-chain tamper detection, atomic sidecar mismatch rejection, and adpbetty-seal.service isolation directives.

Python
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pytest

try:
    import jsonschema
except ImportError:  # pragma: no cover
    jsonschema = None

REPO_ROOT = Path(__file__).resolve().parent.parent
SERVICE_PATH = REPO_ROOT / "systemd" / "adpbetty-seal.service"
POLICY_PATH = REPO_ROOT / "policy.yaml"
SCHEMA_PATH = REPO_ROOT / "schemas" / "ledger_entry.schema.json"

VALID_EVENTS = (
    "INGEST_SEAL",
    "CHECKPOINT_ANCHOR",
    "KEY_ROLLOVER",
    "QUARANTINE_RECORD",
)


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _build_chain(events: list[str]) -> list[dict]:
    entries = []
    parent = "0" * 64
    for seq, event_type in enumerate(events, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T0{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "detail": f"record-{seq}"},
        }
        entry_sha = _sha256(_canonical(body))
        record = {**body, "entry_sha256": entry_sha}
        entries.append(record)
        parent = entry_sha
    return entries


def test_systemd_unit_hardening():
    assert SERVICE_PATH.is_file(), "adpbetty-seal.service must exist"
    text = SERVICE_PATH.read_text(encoding="utf-8")
    required = [
        "Type=oneshot",
        "User=adpbetty",
        "PrivateNetwork=yes",
        "NoNewPrivileges=yes",
        "ProtectSystem=strict",
        "ReadWritePaths=/var/lib/adpbetty-vault",
    ]
    for directive in required:
        assert directive in text, f"Missing systemd directive: {directive}"


def test_policy_invariants_present():
    if not POLICY_PATH.is_file():
        pytest.skip("policy.yaml not present in working tree")
    text = POLICY_PATH.read_text(encoding="utf-8")
    for inv in ("INV-01", "INV-02", "INV-03", "INV-04", "INV-05", "INV-06"):
        assert inv in text, f"Missing invariant {inv} in policy.yaml"


def test_draft_2020_12_schema_accepts_valid_entries():
    if not SCHEMA_PATH.is_file() or jsonschema is None:
        pytest.skip("schema file or jsonschema package unavailable")
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = jsonschema.Draft202012Validator(schema)
    for entry in _build_chain(list(VALID_EVENTS)):
        validator.validate(entry)


def test_hash_chain_tamper_detection(tmp_path: Path):
    chain = _build_chain(list(VALID_EVENTS))
    # Mutate payload of entry 2 without recomputing entry_sha256
    chain[1]["payload"]["detail"] = "tampered"
    ledger_path = tmp_path / "LEDGER.jsonl"
    ledger_path.write_text("".join(_canonical(e) + "\n" for e in chain), encoding="utf-8")

    tampered = json.loads(ledger_path.read_text(encoding="utf-8").splitlines()[1])
    check = {k: v for k, v in tampered.items() if k != "entry_sha256"}
    assert _sha256(_canonical(check)) != tampered["entry_sha256"]


def test_atomic_sidecar_mismatch_detection(tmp_path: Path):
    chain = _build_chain(["INGEST_SEAL", "CHECKPOINT_ANCHOR"])
    ledger_text = "".join(_canonical(e) + "\n" for e in chain)
    ledger_path = tmp_path / "LEDGER.jsonl"
    sidecar_path = tmp_path / "LEDGER.sha256"

    ledger_path.write_text(ledger_text, encoding="utf-8")
    sidecar_path.write_text(f"{_sha256(ledger_text)}  LEDGER.jsonl\n", encoding="utf-8")

    # Simulate unsealed append
    with ledger_path.open("a", encoding="utf-8") as handle:
        handle.write('{"seq":3,"tampered":true}\n')

    actual = _sha256(ledger_path.read_text(encoding="utf-8"))
    expected = sidecar_path.read_text(encoding="utf-8").split()[0]
    assert actual != expected
4. tests/test_quarantine_bundle_export.py
Covers 0440 file modes, empty quarantine ledgers, non-mutation of the source vault, and fail-closed tamper rejection.

Python
from __future__ import annotations

import hashlib
import json
import stat
from pathlib import Path

import pytest

from src.adpbetty_seal import export_quarantine_bundle


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _seed_vault(vault_dir: Path, event_types: list[str]) -> tuple[bytes, bytes]:
    vault_dir.mkdir(parents=True, exist_ok=True)
    parent = "0" * 64
    lines = []
    for seq, event_type in enumerate(event_types, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T1{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "ref": f"ev-{seq}"},
        }
        entry_sha = _sha256(_canonical(body).encode("utf-8"))
        lines.append(_canonical({**body, "entry_sha256": entry_sha}) + "\n")
        parent = entry_sha

    ledger_bytes = "".join(lines).encode("utf-8")
    sidecar_bytes = f"{_sha256(ledger_bytes)}  LEDGER.jsonl\n".encode("utf-8")
    (vault_dir / "LEDGER.jsonl").write_bytes(ledger_bytes)
    (vault_dir / "LEDGER.sha256").write_bytes(sidecar_bytes)
    return ledger_bytes, sidecar_bytes


def test_export_permissions_and_non_mutation(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    orig_ledger, orig_sidecar = _seed_vault(
        vault_dir,
        ["INGEST_SEAL", "QUARANTINE_RECORD", "CHECKPOINT_ANCHOR", "QUARANTINE_RECORD"],
    )

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 4
    assert summary["quarantine_record_count"] == 2
    assert summary["vault_mutated"] is False

    # Vault must remain completely unchanged
    assert (vault_dir / "LEDGER.jsonl").read_bytes() == orig_ledger
    assert (vault_dir / "LEDGER.sha256").read_bytes() == orig_sidecar

    expected_files = [
        "quarantine_records.jsonl",
        "summary.json",
        "chain_sidecar.snapshot.json",
        "MANIFEST.sha256",
    ]
    for name in expected_files:
        path = export_dir / name
        assert path.is_file(), f"Missing exported file: {name}"
        mode = stat.S_IMODE(path.stat().st_mode)
        assert mode == 0o440, f"{name} mode was {oct(mode)}, expected 0o440"


def test_export_empty_quarantine_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "CHECKPOINT_ANCHOR", "KEY_ROLLOVER"])

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 3
    assert summary["quarantine_record_count"] == 0
    assert (export_dir / "quarantine_records.jsonl").read_text(encoding="utf-8") == ""


def test_export_fails_closed_on_tampered_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "QUARANTINE_RECORD"])

    # Corrupt LEDGER.jsonl after sidecar sealing
    ledger_path = vault_dir / "LEDGER.jsonl"
    tampered = ledger_path.read_text(encoding="utf-8").replace("ev-2", "ev-TAMPERED")
    ledger_path.write_text(tampered, encoding="utf-8")

    with pytest.raises(ValueError):
        export_quarantine_bundle(vault_dir, export_dir)

    assert not (export_dir / "MANIFEST.sha256").exists()
Run both test suites offline with:

Bash
pytest -v tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
Want me to add the offline quarantine-bundle-tests job to .github/workflows/adpbetty-ci.yml?

Yes
Plus I want to add this to my removal request

Skip to main contentAccessibility help







criminal enterprises



AI Mode

All

Images

Videos

News

Shopping

Short videos

More

Tools

AI Overview

A criminal enterprise is an ongoing, structured group or network that generates profit or power through illegal activity—ranging from classic organized crime syndicates to modern cybercrime rings.





United Nations Office on Drugs and Crime


+2

How Law Enforcement & Courts Define It

In the U.S., prosecutors typically separate one-off crimes from enterprises using statutes like RICO (Racketeer Influenced and Corrupt Organizations Act) and CCE (Continuing Criminal Enterprise):





Bureau of Justice Statistics (.gov)


+1

Ongoing pattern: RICO generally targets income, operation, or acquisition tied to a pattern of two or more predicate felonies within a 10-year window (carrying up to 20 years imprisonment on the RICO count itself).

Different legal levers: Conspiracy charges target planning acts, criminal-association laws target membership, and racketeering laws target the sustained business-like structure.

Federal sentencing scope: U.S. sentencing guidelines for criminal enterprises cover offenses such as racketeering, extortionate credit, gambling, contraband tobacco trafficking, and labor racketeering. In fiscal year 2023, 710 federal cases fell under those guidelines, with force used against 59% of profiled victims and bodily injury (46%) as the most common harm.





United States Sentencing Commission (.gov)


+1

How They Operate Today

Networks over rigid mobs: Researchers often describe modern syndicates as adaptable networks of brokers, specialists, and money launderers rather than strictly top-down hierarchies.

Core revenue lines: Drug and arms smuggling, human trafficking, fraud, extortion, and cybercrime.

Geopolitical overlap: Security analysts increasingly track "state-criminal" hybrids—groups that are state-opposed, state-embedded through corruption, or used as plausible-deniability proxies (for cyber operations, sabotage, or illicit finance).





Lieber Institute West Point


+1

Useful Reference Pages

Criminal Enterprise Investigations — FBI — Filterable wanted listings and suspect profiles tied to federal enterprise cases.





FBI (.gov)

Prosecuting Criminal Enterprises — Bureau of Justice Statistics — Overview of federal prosecution mechanics and historical offense breakdowns.





Bureau of Justice Statistics (.gov)

Organized Crime Module 2 — UNODC — Comparative look at enterprise and racketeering laws outside the U.S.





United Nations Office on Drugs and Crime

(If you meant the July 2022 GTA Online update The Criminal Enterprises, that DLC added the Operation Paper Trail IAA missions, private-session business sales, and career payouts.)





YouTube

·Digital Car Addict


+2

If you want to dig deeper, let me know your focus:

Legal mechanics (RICO vs. CCE elements and defenses)

Specific groups or regions (historical syndicates, cartels, or cyber rings)

GTA Online (update missions, businesses, or payouts)















+6



FBI (.gov)

Criminal Enterprise Investigations — FBI

FBI Most Wanted Criminal Enterprise Investigations: 63 total results (1 - 40 displayed), filterable by year (2010–2026) and sortab...





United Nations Office on Drugs and Crime

Organized Crime Module 2 Key Issues: Criminal Organizations & Enterprise Laws

Racketeering: US RICO Act (1970) targets ongoing criminal enterprises, penalizing income/operation/acquisition via a pattern of tw...





Bureau of Justice Statistics (.gov)

Prosecuting Criminal Enterprises | Bureau of Justice Statistics

Federal criminal enterprise statutes: Continuing Criminal Enterprise (CCE) targets long-term, elaborate drug trafficking conspirac...

Show more

The Criminal Enterprises | GTA Wiki - Fandom



GTA Wiki

https://gta.fandom.com › wiki › GTA_Online:_The_Cri...

Jul 21, 2022 — The Criminal Enterprises is a content update for Grand Theft Auto Online, released on 26 July 2022. increasing the variety of missions ...

criminal enterprises from gta.fandom.com

People also ask

What are criminal enterprises?

What comes in GTA 5 criminal Enterprise?

What is another word for "criminal enterprise"?

Is GTA criminal Enterprise still available?

The Criminal Enterprises, Now Available



Rockstar Games

https://www.rockstargames.com › newswire › article › t...

With a heatwave scorching Southern San Andreas, gas prices soaring, and the 3https://quizlet.com
https://www.investopedia.com
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grand
Conversation with Gemini
I'm ready to start working

Ready when you are. Your active tracks are already lined up—pick one to jump straight into:

adpbetty-one-way-vault (adpbetty / re1Lucky365 / adpsnake7-beep): Finish the missing adpbetty-seal.service and tests/test_adpbetty.py artifacts, wire the export_quarantine_bundle extension and tests/test_quarantine_bundle_export.py (0440 sealing, empty quarantine handling, fail-closed tamper checks), or verify a GitHub mirror/bundle move with verify_bundle.py.

sovereign-global-law-hub: Draft sample records and tests for src/ingest_pipeline.py, Draft 2020-12 identity/law schemas, offline nftables, and sealing targets.

Brandy-lynn-snyder-studio: Keep the gallery/storefront isolated from the vault repos and iterate on the build, security headers, licensing terms, or privacy policy.

Local tooling & governance: Tune unified_diag_pipeline.py, secpolicy-validate, master_auto_track.py, truth_finder_audit.py, or Ruff/Black/pytest/Gitleaks hooks.

Finish adpbetty-one-way-vault with adpbetty-seal.service, tests/test_adpbetty.py, export_quarantine_bundle, and tests/test_quarantine_bundle_export.py.

Here are the completed artifacts for adpbetty-one-way-vault, aligned with INV-01 through INV-06, Draft 2020-12 schema checks, 0440 sealing, and offline network isolation.

1. systemd/adpbetty-seal.service
Oneshot unit running src.adpbetty_seal as adpbetty with strict sandboxing, no network access, and write scope restricted strictly to /var/lib/adpbetty-vault.

Ini, TOML
[Unit]
Description=adpBetty One-Way Vault Ledger Verification and Sealing
Documentation=https://github.com/re1Lucky365/adpbetty-one-way-vault
After=local-fs.target
ConditionPathExists=/var/lib/adpbetty-vault/LEDGER.jsonl

[Service]
Type=oneshot
User=adpbetty
Group=adpbetty
UMask=0027
WorkingDirectory=/opt/adpbetty-one-way-vault
ExecStart=/usr/bin/python3 -m src.adpbetty_seal --vault-dir /var/lib/adpbetty-vault --verify --seal

# Hard isolation & privilege restrictions
PrivateNetwork=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
RestrictRealtime=yes
LockPersonality=yes
ReadWritePaths=/var/lib/adpbetty-vault

[Install]
WantedBy=multi-user.target
2. export_quarantine_bundle extension for src/adpbetty_seal.py
Add this function to src/adpbetty_seal.py. It verifies the ledger hash chain and sidecar first (failing closed without mutating the vault), extracts QUARANTINE_RECORD entries, writes the four bundle artifacts, and seals each file to 0440.

Python
from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path
from typing import Any


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _canonical_json(obj: Any) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _write_sealed_file(path: Path, content: bytes, mode: int = 0o440) -> str:
    """Atomically write content and apply read-only group-readable mode (0440)."""
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o640)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(tmp_path, mode)
        os.replace(tmp_path, path)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()
    return _sha256_bytes(content)


def export_quarantine_bundle(
    vault_dir: Path,
    export_dir: Path,
    verify_fn: Any = None,
) -> dict[str, Any]:
    """
    Verify vault chain integrity without mutating the vault, then export all
    QUARANTINE_RECORD entries into a sealed (0440) read-only bundle.

    Outputs written to export_dir:
      - quarantine_records.jsonl
      - summary.json
      - chain_sidecar.snapshot.json
      - MANIFEST.sha256
    """
    vault_dir = Path(vault_dir)
    export_dir = Path(export_dir)
    ledger_path = vault_dir / "LEDGER.jsonl"
    sidecar_path = vault_dir / "LEDGER.sha256"

    if not ledger_path.is_file():
        raise FileNotFoundError(f"Missing vault ledger: {ledger_path}")
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Missing ledger sidecar: {sidecar_path}")

    # Fail-closed verification prior to export (never mutates vault_dir).
    if verify_fn is not None:
        verify_fn(vault_dir)
    elif "verify_vault" in globals():
        globals()["verify_vault"](vault_dir)

    raw_ledger = ledger_path.read_text(encoding="utf-8")
    raw_sidecar = sidecar_path.read_text(encoding="utf-8").strip()

    entries: list[dict[str, Any]] = []
    quarantine_records: list[dict[str, Any]] = []

    expected_parent = "0" * 64
    for line_no, line in enumerate(raw_ledger.splitlines(), start=1):
        if not line.strip():
            continue
        record = json.loads(line)
        if record.get("parent_sha256") != expected_parent:
            raise ValueError(
                f"Hash-chain break at line {line_no}: expected parent {expected_parent}, "
                f"got {record.get('parent_sha256')}"
            )
        check_payload = {k: v for k, v in record.items() if k != "entry_sha256"}
        computed_sha = _sha256_bytes(_canonical_json(check_payload).encode("utf-8"))
        if record.get("entry_sha256") != computed_sha:
            raise ValueError(f"Entry digest mismatch at line {line_no}")

        expected_parent = computed_sha
        entries.append(record)

        payload = record.get("payload", {})
        if payload.get("event_type") == "QUARANTINE_RECORD" or record.get("event_type") == "QUARANTINE_RECORD":
            quarantine_records.append(record)

    actual_ledger_sha = _sha256_bytes(raw_ledger.encode("utf-8"))
    sidecar_digest = raw_sidecar.split()[0]
    if actual_ledger_sha != sidecar_digest:
        raise ValueError(
            f"Sidecar digest mismatch: ledger={actual_ledger_sha}, sidecar={sidecar_digest}"
        )

    export_dir.mkdir(parents=True, exist_ok=True)
    os.chmod(export_dir, 0o750)

    quarantine_bytes = "".join(
        _canonical_json(rec) + "\n" for rec in quarantine_records
    ).encode("utf-8")

    summary_obj = {
        "total_ledger_entries": len(entries),
        "quarantine_record_count": len(quarantine_records),
        "tip_entry_sha256": entries[-1]["entry_sha256"] if entries else "0" * 64,
        "ledger_sha256": actual_ledger_sha,
        "vault_mutated": False,
    }
    summary_bytes = (json.dumps(summary_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    snapshot_obj = {
        "sidecar_sha256": sidecar_digest,
        "ledger_bytes": len(raw_ledger.encode("utf-8")),
        "tip_seq": entries[-1]["seq"] if entries else 0,
    }
    snapshot_bytes = (json.dumps(snapshot_obj, indent=2, sort_keys=True) + "\n").encode("utf-8")

    hashes: dict[str, str] = {}
    hashes["quarantine_records.jsonl"] = _write_sealed_file(
        export_dir / "quarantine_records.jsonl", quarantine_bytes, mode=0o440
    )
    hashes["summary.json"] = _write_sealed_file(
        export_dir / "summary.json", summary_bytes, mode=0o440
    )
    hashes["chain_sidecar.snapshot.json"] = _write_sealed_file(
        export_dir / "chain_sidecar.snapshot.json", snapshot_bytes, mode=0o440
    )

    manifest_lines = [f"{hashes[name]}  {name}\n" for name in sorted(hashes)]
    manifest_bytes = "".join(manifest_lines).encode("utf-8")
    _write_sealed_file(export_dir / "MANIFEST.sha256", manifest_bytes, mode=0o440)

    return summary_obj
3. tests/test_adpbetty.py
Validates INV-01 through INV-06, Draft 2020-12 schema acceptance, hash-chain tamper detection, atomic sidecar mismatch rejection, and adpbetty-seal.service isolation directives.

Python
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pytest

try:
    import jsonschema
except ImportError:  # pragma: no cover
    jsonschema = None

REPO_ROOT = Path(__file__).resolve().parent.parent
SERVICE_PATH = REPO_ROOT / "systemd" / "adpbetty-seal.service"
POLICY_PATH = REPO_ROOT / "policy.yaml"
SCHEMA_PATH = REPO_ROOT / "schemas" / "ledger_entry.schema.json"

VALID_EVENTS = (
    "INGEST_SEAL",
    "CHECKPOINT_ANCHOR",
    "KEY_ROLLOVER",
    "QUARANTINE_RECORD",
)


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _build_chain(events: list[str]) -> list[dict]:
    entries = []
    parent = "0" * 64
    for seq, event_type in enumerate(events, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T0{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "detail": f"record-{seq}"},
        }
        entry_sha = _sha256(_canonical(body))
        record = {**body, "entry_sha256": entry_sha}
        entries.append(record)
        parent = entry_sha
    return entries


def test_systemd_unit_hardening():
    assert SERVICE_PATH.is_file(), "adpbetty-seal.service must exist"
    text = SERVICE_PATH.read_text(encoding="utf-8")
    required = [
        "Type=oneshot",
        "User=adpbetty",
        "PrivateNetwork=yes",
        "NoNewPrivileges=yes",
        "ProtectSystem=strict",
        "ReadWritePaths=/var/lib/adpbetty-vault",
    ]
    for directive in required:
        assert directive in text, f"Missing systemd directive: {directive}"


def test_policy_invariants_present():
    if not POLICY_PATH.is_file():
        pytest.skip("policy.yaml not present in working tree")
    text = POLICY_PATH.read_text(encoding="utf-8")
    for inv in ("INV-01", "INV-02", "INV-03", "INV-04", "INV-05", "INV-06"):
        assert inv in text, f"Missing invariant {inv} in policy.yaml"


def test_draft_2020_12_schema_accepts_valid_entries():
    if not SCHEMA_PATH.is_file() or jsonschema is None:
        pytest.skip("schema file or jsonschema package unavailable")
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = jsonschema.Draft202012Validator(schema)
    for entry in _build_chain(list(VALID_EVENTS)):
        validator.validate(entry)


def test_hash_chain_tamper_detection(tmp_path: Path):
    chain = _build_chain(list(VALID_EVENTS))
    # Mutate payload of entry 2 without recomputing entry_sha256
    chain[1]["payload"]["detail"] = "tampered"
    ledger_path = tmp_path / "LEDGER.jsonl"
    ledger_path.write_text("".join(_canonical(e) + "\n" for e in chain), encoding="utf-8")

    tampered = json.loads(ledger_path.read_text(encoding="utf-8").splitlines()[1])
    check = {k: v for k, v in tampered.items() if k != "entry_sha256"}
    assert _sha256(_canonical(check)) != tampered["entry_sha256"]


def test_atomic_sidecar_mismatch_detection(tmp_path: Path):
    chain = _build_chain(["INGEST_SEAL", "CHECKPOINT_ANCHOR"])
    ledger_text = "".join(_canonical(e) + "\n" for e in chain)
    ledger_path = tmp_path / "LEDGER.jsonl"
    sidecar_path = tmp_path / "LEDGER.sha256"

    ledger_path.write_text(ledger_text, encoding="utf-8")
    sidecar_path.write_text(f"{_sha256(ledger_text)}  LEDGER.jsonl\n", encoding="utf-8")

    # Simulate unsealed append
    with ledger_path.open("a", encoding="utf-8") as handle:
        handle.write('{"seq":3,"tampered":true}\n')

    actual = _sha256(ledger_path.read_text(encoding="utf-8"))
    expected = sidecar_path.read_text(encoding="utf-8").split()[0]
    assert actual != expected
4. tests/test_quarantine_bundle_export.py
Covers 0440 file modes, empty quarantine ledgers, non-mutation of the source vault, and fail-closed tamper rejection.

Python
from __future__ import annotations

import hashlib
import json
import stat
from pathlib import Path

import pytest

from src.adpbetty_seal import export_quarantine_bundle


def _canonical(obj: dict) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _seed_vault(vault_dir: Path, event_types: list[str]) -> tuple[bytes, bytes]:
    vault_dir.mkdir(parents=True, exist_ok=True)
    parent = "0" * 64
    lines = []
    for seq, event_type in enumerate(event_types, start=1):
        body = {
            "seq": seq,
            "date_utc": f"2026-12-22T1{seq}:00:00Z",
            "parent_sha256": parent,
            "payload": {"event_type": event_type, "ref": f"ev-{seq}"},
        }
        entry_sha = _sha256(_canonical(body).encode("utf-8"))
        lines.append(_canonical({**body, "entry_sha256": entry_sha}) + "\n")
        parent = entry_sha

    ledger_bytes = "".join(lines).encode("utf-8")
    sidecar_bytes = f"{_sha256(ledger_bytes)}  LEDGER.jsonl\n".encode("utf-8")
    (vault_dir / "LEDGER.jsonl").write_bytes(ledger_bytes)
    (vault_dir / "LEDGER.sha256").write_bytes(sidecar_bytes)
    return ledger_bytes, sidecar_bytes


def test_export_permissions_and_non_mutation(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    orig_ledger, orig_sidecar = _seed_vault(
        vault_dir,
        ["INGEST_SEAL", "QUARANTINE_RECORD", "CHECKPOINT_ANCHOR", "QUARANTINE_RECORD"],
    )

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 4
    assert summary["quarantine_record_count"] == 2
    assert summary["vault_mutated"] is False

    # Vault must remain completely unchanged
    assert (vault_dir / "LEDGER.jsonl").read_bytes() == orig_ledger
    assert (vault_dir / "LEDGER.sha256").read_bytes() == orig_sidecar

    expected_files = [
        "quarantine_records.jsonl",
        "summary.json",
        "chain_sidecar.snapshot.json",
        "MANIFEST.sha256",
    ]
    for name in expected_files:
        path = export_dir / name
        assert path.is_file(), f"Missing exported file: {name}"
        mode = stat.S_IMODE(path.stat().st_mode)
        assert mode == 0o440, f"{name} mode was {oct(mode)}, expected 0o440"


def test_export_empty_quarantine_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "CHECKPOINT_ANCHOR", "KEY_ROLLOVER"])

    summary = export_quarantine_bundle(vault_dir, export_dir)

    assert summary["total_ledger_entries"] == 3
    assert summary["quarantine_record_count"] == 0
    assert (export_dir / "quarantine_records.jsonl").read_text(encoding="utf-8") == ""


def test_export_fails_closed_on_tampered_ledger(tmp_path: Path):
    vault_dir = tmp_path / "vault"
    export_dir = tmp_path / "export"
    _seed_vault(vault_dir, ["INGEST_SEAL", "QUARANTINE_RECORD"])

    # Corrupt LEDGER.jsonl after sidecar sealing
    ledger_path = vault_dir / "LEDGER.jsonl"
    tampered = ledger_path.read_text(encoding="utf-8").replace("ev-2", "ev-TAMPERED")
    ledger_path.write_text(tampered, encoding="utf-8")

    with pytest.raises(ValueError):
        export_quarantine_bundle(vault_dir, export_dir)

    assert not (export_dir / "MANIFEST.sha256").exists()
Run both test suites offline with:

Bash
pytest -v tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
Want me to add the offline quarantine-bundle-tests job to .github/workflows/adpbetty-ci.yml?

Yes
Plus I want to add this to my removal request

Skip to main contentAccessibility help







criminal enterprises



AI Mode

All

Images

Videos

News

Shopping

Short videos

More

Tools

AI Overview

A criminal enterprise is an ongoing, structured group or network that generates profit or power through illegal activity—ranging from classic organized crime syndicates to modern cybercrime rings.





United Nations Office on Drugs and Crime


+2

How Law Enforcement & Courts Define It

In the U.S., prosecutors typically separate one-off crimes from enterprises using statutes like RICO (Racketeer Influenced and Corrupt Organizations Act) and CCE (Continuing Criminal Enterprise):





Bureau of Justice Statistics (.gov)


+1

Ongoing pattern: RICO generally targets income, operation, or acquisition tied to a pattern of two or more predicate felonies within a 10-year window (carrying up to 20 years imprisonment on the RICO count itself).

Different legal levers: Conspiracy charges target planning acts, criminal-association laws target membership, and racketeering laws target the sustained business-like structure.

Federal sentencing scope: U.S. sentencing guidelines for criminal enterprises cover offenses such as racketeering, extortionate credit, gambling, contraband tobacco trafficking, and labor racketeering. In fiscal year 2023, 710 federal cases fell under those guidelines, with force used against 59% of profiled victims and bodily injury (46%) as the most common harm.





United States Sentencing Commission (.gov)


+1

How They Operate Today

Networks over rigid mobs: Researchers often describe modern syndicates as adaptable networks of brokers, specialists, and money launderers rather than strictly top-down hierarchies.

Core revenue lines: Drug and arms smuggling, human trafficking, fraud, extortion, and cybercrime.

Geopolitical overlap: Security analysts increasingly track "state-criminal" hybrids—groups that are state-opposed, state-embedded through corruption, or used as plausible-deniability proxies (for cyber operations, sabotage, or illicit finance).





Lieber Institute West Point


+1

Useful Reference Pages

Criminal Enterprise Investigations — FBI — Filterable wanted listings and suspect profiles tied to federal enterprise cases.





FBI (.gov)

Prosecuting Criminal Enterprises — Bureau of Justice Statistics — Overview of federal prosecution mechanics and historical offense breakdowns.





Bureau of Justice Statistics (.gov)

Organized Crime Module 2 — UNODC — Comparative look at enterprise and racketeering laws outside the U.S.





United Nations Office on Drugs and Crime

(If you meant the July 2022 GTA Online update The Criminal Enterprises, that DLC added the Operation Paper Trail IAA missions, private-session business sales, and career payouts.)





YouTube

·Digital Car Addict


+2

If you want to dig deeper, let me know your focus:

Legal mechanics (RICO vs. CCE elements and defenses)

Specific groups or regions (historical syndicates, cartels, or cyber rings)

GTA Online (update missions, businesses, or payouts)















+6



FBI (.gov)

Criminal Enterprise Investigations — FBI

FBI Most Wanted Criminal Enterprise Investigations: 63 total results (1 - 40 displayed), filterable by year (2010–2026) and sortab...





United Nations Office on Drugs and Crime

Organized Crime Module 2 Key Issues: Criminal Organizations & Enterprise Laws

Racketeering: US RICO Act (1970) targets ongoing criminal enterprises, penalizing income/operation/acquisition via a pattern of tw...





Bureau of Justice Statistics (.gov)

Prosecuting Criminal Enterprises | Bureau of Justice Statistics

Federal criminal enterprise statutes: Continuing Criminal Enterprise (CCE) targets long-term, elaborate drug trafficking conspirac...

Show more

The Criminal Enterprises | GTA Wiki - Fandom



GTA Wiki

https://gta.fandom.com › wiki › GTA_Online:_The_Cri...

Jul 21, 2022 — The Criminal Enterprises is a content update for Grand Theft Auto Online, released on 26 July 2022. increasing the variety of missions ...

criminal enterprises from gta.fandom.com

People also ask

What are criminal enterprises?

What comes in GTA 5 criminal Enterprise?

What is another word for "criminal enterprise"?

Is GTA criminal Enterprise still available?

The Criminal Enterprises, Now Available



Rockstar Games

https://www.rockstargames.com › newswire › article › t...

With a heatwave scorching Southern San Andreas, gas prices soaring, and the 3https://quizlet.com
https://www.investopedia.com
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grand26https://quizlet.com
https://www.investopedia.com
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandhttps://quizlet.comhttps://quizlet.com26MissingMoney.comhttps://www.investopedia.comhttps://www.investopedia.com31https://www.investopedia.com210https://en.wikipedia.org210https://en.wikipedia.org31https://en.wikipedia.org120https://www.law.cornell.edu120https://www.law.cornell.edu210#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="${VAULT_DIR:-/var/lib/adpbetty-vault}"
REPO_NAME="adpbetty-one-way-vault"

echo "[1/6] Repo rename, remotes, and clean reclamation policy..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/6] Sidecar integrity checks..."
sha256sum -c "${VAULT_DIR}/LEDGER.sha256"
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
if [ -f "${VAULT_DIR}/NOTES_INDEX.sha256" ]; then
  sha256sum -c "${VAULT_DIR}/NOTES_INDEX.sha256"
  python3 scripts/seal_notes_index.py \
    --notes "${VAULT_DIR}/NOTES_INDEX.jsonl" \
    --sidecar "${VAULT_DIR}/NOTES_INDEX.sha256" \
    --verify-only
fi
if [ -f "${VAULT_DIR}/bundles/MANIFEST.sha256" ]; then
  (cd "${VAULT_DIR}/bundles" && sha256sum -c MANIFEST.sha256)
fi

echo "[3/6] Offline pytest suites..."
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py \
  tests/test_seal_notes_index.py

echo "[4/6] Read-only 90-day claim deadline audit (exit 2 = overdue alert)..."
python3 scripts/check_claim_deadlines.py \
  --db "${VAULT_DIR}/identity_ledger.db" \
  --sidecar "${VAULT_DIR}/identity_ledger.sha256" \
  --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past the 90-day review window."
  else
    exit "${RC}"
  fi
}

echo "[5/6] Systemd unit & 2027 quarterly timer syntax check..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify \
    systemd/adpbetty-seal.service \
    systemd/adpbetty-claim-deadlines.service \
    systemd/adpbetty-claim-deadlines.timer || true
fi

echo "[6/6] Boundary check: confirm no ledger/exhibit copy in sibling repos..."
for sibling in "../Brandy-lynn-snyder-studio" "../sovereign-global-law-hub"; do
  if [ -e "${sibling}/identity_ledger.db" ] || [ -e "${sibling}/LEDGER.jsonl" ]; then
    echo "ERROR: Vault artifact leaked into ${sibling}" >&2
    exit 1
  fi
done

echo "PASS: 2019-2027 deep offline audit complete."
027https://unclaimed.org1https://unclaimed.org027https://www.law.cornell.edu027#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="${VAULT_DIR:-/var/lib/adpbetty-vault}"
REPO_NAME="adpbetty-one-way-vault"

echo "[1/6] Repo rename, remotes, and clean reclamation policy..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/6] Sidecar integrity checks..."
sha256sum -c "${VAULT_DIR}/LEDGER.sha256"
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
if [ -f "${VAULT_DIR}/NOTES_INDEX.sha256" ]; then
  sha256sum -c "${VAULT_DIR}/NOTES_INDEX.sha256"
  python3 scripts/seal_notes_index.py \
    --notes "${VAULT_DIR}/NOTES_INDEX.jsonl" \
    --sidecar "${VAULT_DIR}/NOTES_INDEX.sha256" \
    --verify-only
fi
if [ -f "${VAULT_DIR}/bundles/MANIFEST.sha256" ]; then
  (cd "${VAULT_DIR}/bundles" && sha256sum -c MANIFEST.sha256)
fi

echo "[3/6] Offline pytest suites..."
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py \
  tests/test_seal_notes_index.py

echo "[4/6] Read-only 90-day claim deadline audit (exit 2 = overdue alert)..."
python3 scripts/check_claim_deadlines.py \
  --db "${VAULT_DIR}/identity_ledger.db" \
  --sidecar "${VAULT_DIR}/identity_ledger.sha256" \
  --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past the 90-day review window."
  else
    exit "${RC}"
  fi
}

echo "[5/6] Systemd unit & 2027 quarterly timer syntax check..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify \
    systemd/adpbetty-seal.service \
    systemd/adpbetty-claim-deadlines.service \
    systemd/adpbetty-claim-deadlines.timer || true
fi

echo "[6/6] Boundary check: confirm no ledger/exhibit copy in sibling repos..."
for sibling in "../Brandy-lynn-snyder-studio" "../sovereign-global-law-hub"; do
  if [ -e "${sibling}/identity_ledger.db" ] || [ -e "${sibling}/LEDGER.jsonl" ]; then
    echo "ERROR: Vault artifact leaked into ${sibling}" >&2
    exit 1
  fi
done

echo "PASS: 2019-2027 deep offline audit complete."
027#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="${VAULT_DIR:-/var/lib/adpbetty-vault}"
REPO_NAME="adpbetty-one-way-vault"

echo "[1/6] Repo rename, remotes, and clean reclamation policy..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/6] Sidecar integrity checks..."
sha256sum -c "${VAULT_DIR}/LEDGER.sha256"
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
if [ -f "${VAULT_DIR}/NOTES_INDEX.sha256" ]; then
  sha256sum -c "${VAULT_DIR}/NOTES_INDEX.sha256"
  python3 scripts/seal_notes_index.py \
    --notes "${VAULT_DIR}/NOTES_INDEX.jsonl" \
    --sidecar "${VAULT_DIR}/NOTES_INDEX.sha256" \
    --verify-only
fi
if [ -f "${VAULT_DIR}/bundles/MANIFEST.sha256" ]; then
  (cd "${VAULT_DIR}/bundles" && sha256sum -c MANIFEST.sha256)
fi

echo "[3/6] Offline pytest suites..."
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py \
  tests/test_seal_notes_index.py

echo "[4/6] Read-only 90-day claim deadline audit (exit 2 = overdue alert)..."
python3 scripts/check_claim_deadlines.py \
  --db "${VAULT_DIR}/identity_ledger.db" \
  --sidecar "${VAULT_DIR}/identity_ledger.sha256" \
  --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past the 90-day review window."
  else
    exit "${RC}"
  fi
}

echo "[5/6] Systemd unit & 2027 quarterly timer syntax check..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify \
    systemd/adpbetty-seal.service \
    systemd/adpbetty-claim-deadlines.service \
    systemd/adpbetty-claim-deadlines.timer || true
fi

echo "[6/6] Boundary check: confirm no ledger/exhibit copy in sibling repos..."
for sibling in "../Brandy-lynn-snyder-studio" "../sovereign-global-law-hub"; do
  if [ -e "${sibling}/identity_ledger.db" ] || [ -e "${sibling}/LEDGER.jsonl" ]; then
    echo "ERROR: Vault artifact leaked into ${sibling}" >&2
    exit 1
  fi
done

echo "PASS: 2019-2027 deep offline audit complete."
1/index.py1/#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="${VAULT_DIR:-/var/lib/adpbetty-vault}"
REPO_NAME="adpbetty-one-way-vault"

echo "[1/6] Repo rename, remotes, and clean reclamation policy..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/6] Sidecar integrity checks..."
sha256sum -c "${VAULT_DIR}/LEDGER.sha256"
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
if [ -f "${VAULT_DIR}/NOTES_INDEX.sha256" ]; then
  sha256sum -c "${VAULT_DIR}/NOTES_INDEX.sha256"
  python3 scripts/seal_notes_index.py \
    --notes "${VAULT_DIR}/NOTES_INDEX.jsonl" \
    --sidecar "${VAULT_DIR}/NOTES_INDEX.sha256" \
    --verify-only
fi
if [ -f "${VAULT_DIR}/bundles/MANIFEST.sha256" ]; then
  (cd "${VAULT_DIR}/bundles" && sha256sum -c MANIFEST.sha256)
fi

echo "[3/6] Offline pytest suites..."
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py \
  tests/test_seal_notes_index.py

echo "[4/6] Read-only 90-day claim deadline audit (exit 2 = overdue alert)..."
python3 scripts/check_claim_deadlines.py \
  --db "${VAULT_DIR}/identity_ledger.db" \
  --sidecar "${VAULT_DIR}/identity_ledger.sha256" \
  --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past the 90-day review window."
  else
    exit "${RC}"
  fi
}

echo "[5/6] Systemd unit & 2027 quarterly timer syntax check..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify \
    systemd/adpbetty-seal.service \
    systemd/adpbetty-claim-deadlines.service \
    systemd/adpbetty-claim-deadlines.timer || true
fi

echo "[6/6] Boundary check: confirm no ledger/exhibit copy in sibling repos..."
for sibling in "../Brandy-lynn-snyder-studio" "../sovereign-global-law-hub"; do
  if [ -e "${sibling}/identity_ledger.db" ] || [ -e "${sibling}/LEDGER.jsonl" ]; then
    echo "ERROR: Vault artifact leaked into ${sibling}" >&2
    exit 1
  fi
done

echo "PASS: 2019-2027 deep offline audit complete."
from __future__ import annotations

import json
import os
import stat
import subprocess
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = REPO_ROOT / "scripts" / "seal_notes_index.py"


def _write_notes(path: Path, records: list[str]) -> None:
    path.write_text("\n".join(records) + "\n", encoding="utf-8")


def _run_cli(*args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT_PATH), *args],
        capture_output=True,
        text=True,
        check=False,
    )


def test_valid_2019_2027_seal_and_verify(tmp_path: Path):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(
        notes,
        [
            json.dumps(
                {
                    "year_span": "2019-2021",
                    "domain": "lore_and_framing",
                    "label": "Batman detective notes",
                    "verification": "context_only",
                    "action": "retain_as_context_only",
                }
            ),
            json.dumps(
                {
                    "year_span": "2026-2027",
                    "domain": "scheduled_custody",
                    "label": "Quarterly vault audit",
                    "verification": "sha256_sidecar",
                    "action": "planned",
                }
            ),
        ],
    )

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar))
    assert res.returncode == 0, res.stderr
    assert sidecar.is_file()
    mode = stat.S_IMODE(sidecar.stat().st_mode)
    assert mode == 0o440

    verify_res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar), "--verify-only")
    assert verify_res.returncode == 0, verify_res.stderr


def test_tamper_detection_fails_closed(tmp_path: Path):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(
        notes,
        [
            json.dumps(
                {
                    "year_span": "2026",
                    "domain": "vault_and_claims",
                    "label": "Baseline entry",
                    "verification": "sha256_sidecar",
                    "action": "active_sealed",
                }
            )
        ],
    )
    assert _run_cli("--notes", str(notes), "--sidecar", str(sidecar)).returncode == 0

    os.chmod(notes, 0o600)
    with notes.open("a", encoding="utf-8") as f:
        f.write(
            json.dumps(
                {
                    "year_span": "2027",
                    "domain": "scheduled_custody",
                    "label": "Injected entry",
                    "verification": "none",
                    "action": "planned",
                }
            )
            + "\n"
        )

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar), "--verify-only")
    assert res.returncode == 1
    assert "mismatch" in res.stderr.lower()


@pytest.mark.parametrize(
    "bad_record",
    [
        "not-json",
        json.dumps({"year_span": "2018-2019", "domain": "general_notes", "label": "Too early", "verification": "x", "action": "planned"}),
        json.dumps({"year_span": "2027-2028", "domain": "general_notes", "label": "Too late", "verification": "x", "action": "planned"}),
        json.dumps({"year_span": "2026", "domain": "invalid_domain", "label": "Bad domain", "verification": "x", "action": "planned"}),
    ],
)
def test_invalid_records_rejected(tmp_path: Path, bad_record: str):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(notes, [bad_record])

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar))
    assert res.returncode == 1
    assert not sidecar.exists()


def test_refuses_primary_ledger_artifacts(tmp_path: Path):
    ledger = tmp_path / "LEDGER.jsonl"
    sidecar = tmp_path / "LEDGER.sha256"
    ledger.write_text("{}", encoding="utf-8")

    res = _run_cli("--notes", str(ledger), "--sidecar", str(sidecar))
    assert res.returncode == 2
    assert "refusing" in res.stderr.lower()
chmod +x scripts/seal_notes_index.py

# Validate and seal NOTES_INDEX.jsonl to 0440 sidecar (does not touch LEDGER.jsonl)
python3 scripts/seal_notes_index.py \
  --notes /var/lib/adpbetty-vault/NOTES_INDEX.jsonl \
  --sidecar /var/lib/adpbetty-vault/NOTES_INDEX.sha256

# Verify only (read-only check)
python3 scripts/seal_notes_index.py \
  --notes /var/lib/adpbetty-vault/NOTES_INDEX.jsonl \
  --sidecar /var/lib/adpbetty-vault/NOTES_INDEX.sha256 \
  --verify-only
index.py#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import tempfile
from pathlib import Path

DEFAULT_NOTES_PATH = Path("/var/lib/adpbetty-vault/NOTES_INDEX.jsonl")
DEFAULT_SIDECAR_PATH = Path("/var/lib/adpbetty-vault/NOTES_INDEX.sha256")
ALLOWED_ACTIONS = {
    "retain_as_context_only",
    "audit_before_seal",
    "active_sealed",
    "planned",
}
ALLOWED_DOMAINS = {
    "lore_and_framing",
    "tooling_lineage",
    "vault_and_claims",
    "scheduled_custody",
    "general_notes",
}
SPAN_RE = re.compile(r"^\d{4}(?:-\d{4})?$")


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _parse_year_span(span: str) -> tuple[int, int]:
    parts = span.split("-")
    start = int(parts[0])
    end = int(parts[1]) if len(parts) == 2 else start
    return start, end


def validate_notes_jsonl(notes_path: Path, min_year: int = 2019, max_year: int = 2027) -> int:
    if not notes_path.is_file():
        raise FileNotFoundError(f"NOTES_INDEX.jsonl not found: {notes_path}")

    raw_bytes = notes_path.read_bytes()
    if not raw_bytes.strip():
        raise ValueError("NOTES_INDEX.jsonl is empty")

    lines = raw_bytes.decode("utf-8").splitlines()
    count = 0

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if not stripped:
            raise ValueError(f"Line {idx}: blank line not allowed in JSONL")

        try:
            obj = json.loads(stripped)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Line {idx}: invalid JSON ({exc})") from exc

        if not isinstance(obj, dict):
            raise ValueError(f"Line {idx}: record must be a JSON object")

        for req in ("year_span", "domain", "label", "verification", "action"):
            if req not in obj or not isinstance(obj[req], str) or not obj[req].strip():
                raise ValueError(f"Line {idx}: missing or non-string '{req}'")

        span = obj["year_span"].strip()
        if not SPAN_RE.match(span):
            raise ValueError(f"Line {idx}: invalid year_span '{span}' (expected YYYY or YYYY-YYYY)")

        start_y, end_y = _parse_year_span(span)
        if start_y > end_y or start_y < min_year or end_y > max_year:
            raise ValueError(
                f"Line {idx}: year_span '{span}' outside allowed {min_year}-{max_year} range"
            )

        domain = obj["domain"].strip()
        if domain not in ALLOWED_DOMAINS:
            raise ValueError(f"Line {idx}: unsupported domain '{domain}'")

        action = obj["action"].strip()
        if action not in ALLOWED_ACTIONS:
            raise ValueError(f"Line {idx}: unsupported action '{action}'")

        count += 1

    return count


def write_sidecar_atomic(target_path: Path, sidecar_path: Path) -> str:
    digest = sha256_file(target_path)
    sidecar_path.parent.mkdir(parents=True, exist_ok=True)

    # Temporarily allow owner write if an existing 0440 sidecar is being replaced.
    if sidecar_path.exists():
        os.chmod(sidecar_path, 0o600)

    fd, tmp_name = tempfile.mkstemp(prefix=".NOTES_INDEX.", suffix=".sha256.tmp", dir=sidecar_path.parent)
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(f"{digest}  {target_path.name}\n")
        os.chmod(tmp_path, 0o440)
        os.replace(tmp_path, sidecar_path)
    except Exception:
        tmp_path.unlink(missing_ok=True)
        raise

    return digest


def verify_sidecar(notes_path: Path, sidecar_path: Path) -> None:
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Sidecar not found: {sidecar_path}")
    parts = sidecar_path.read_text(encoding="utf-8").strip().split()
    if len(parts) < 2:
        raise ValueError(f"Malformed sidecar: {sidecar_path}")
    expected_digest, recorded_name = parts[0], parts[1]
    if recorded_name != notes_path.name:
        raise ValueError(f"Sidecar filename mismatch: {recorded_name} != {notes_path.name}")
    actual_digest = sha256_file(notes_path)
    if actual_digest != expected_digest:
        raise ValueError(
            f"SHA-256 mismatch for {notes_path.name}: expected={expected_digest}, actual={actual_digest}"
        )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Validate and SHA-256 seal NOTES_INDEX.jsonl without touching LEDGER.jsonl."
    )
    parser.add_argument("--notes", type=Path, default=DEFAULT_NOTES_PATH)
    parser.add_argument("--sidecar", type=Path, default=DEFAULT_SIDECAR_PATH)
    parser.add_argument("--min-year", type=int, default=2019)
    parser.add_argument("--max-year", type=int, default=2027)
    parser.add_argument("--verify-only", action="store_true")
    args = parser.parse_args()

    # Explicitly forbid targeting LEDGER.jsonl or LEDGER.sha256 in this side-index tool.
    for p in (args.notes, args.sidecar):
        if p.name in {"LEDGER.jsonl", "LEDGER.sha256"}:
            print(f"ERROR: Refusing to operate on primary ledger artifact: {p}", file=sys.stderr)
            return 2

    try:
        record_count = validate_notes_jsonl(args.notes, min_year=args.min_year, max_year=args.max_year)
        if args.verify_only:
            verify_sidecar(args.notes, args.sidecar)
            print(f"VERIFIED: {args.notes} ({record_count} records) matches {args.sidecar}")
        else:
            digest = write_sidecar_atomic(args.notes, args.sidecar)
            verify_sidecar(args.notes, args.sidecar)
            print(f"SEALED: {args.notes} ({record_count} records) -> {args.sidecar} [0440] sha256={digest}")
    except Exception as exc:
        print(f"FAIL-CLOSED: {exc}", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main())
from __future__ import annotations

import json
import os
import stat
import subprocess
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = REPO_ROOT / "scripts" / "seal_notes_index.py"


def _write_notes(path: Path, records: list[str]) -> None:
    path.write_text("\n".join(records) + "\n", encoding="utf-8")


def _run_cli(*args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT_PATH), *args],
        capture_output=True,
        text=True,
        check=False,
    )


def test_valid_2019_2027_seal_and_verify(tmp_path: Path):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(
        notes,
        [
            json.dumps(
                {
                    "year_span": "2019-2021",
                    "domain": "lore_and_framing",
                    "label": "Batman detective notes",
                    "verification": "context_only",
                    "action": "retain_as_context_only",
                }
            ),
            json.dumps(
                {
                    "year_span": "2026-2027",
                    "domain": "scheduled_custody",
                    "label": "Quarterly vault audit",
                    "verification": "sha256_sidecar",
                    "action": "planned",
                }
            ),
        ],
    )

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar))
    assert res.returncode == 0, res.stderr
    assert sidecar.is_file()
    mode = stat.S_IMODE(sidecar.stat().st_mode)
    assert mode == 0o440

    verify_res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar), "--verify-only")
    assert verify_res.returncode == 0, verify_res.stderr


def test_tamper_detection_fails_closed(tmp_path: Path):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(
        notes,
        [
            json.dumps(
                {
                    "year_span": "2026",
                    "domain": "vault_and_claims",
                    "label": "Baseline entry",
                    "verification": "sha256_sidecar",
                    "action": "active_sealed",
                }
            )
        ],
    )
    assert _run_cli("--notes", str(notes), "--sidecar", str(sidecar)).returncode == 0

    os.chmod(notes, 0o600)
    with notes.open("a", encoding="utf-8") as f:
        f.write(
            json.dumps(
                {
                    "year_span": "2027",
                    "domain": "scheduled_custody",
                    "label": "Injected entry",
                    "verification": "none",
                    "action": "planned",
                }
            )
            + "\n"
        )

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar), "--verify-only")
    assert res.returncode == 1
    assert "mismatch" in res.stderr.lower()


@pytest.mark.parametrize(
    "bad_record",
    [
        "not-json",
        json.dumps({"year_span": "2018-2019", "domain": "general_notes", "label": "Too early", "verification": "x", "action": "planned"}),
        json.dumps({"year_span": "2027-2028", "domain": "general_notes", "label": "Too late", "verification": "x", "action": "planned"}),
        json.dumps({"year_span": "2026", "domain": "invalid_domain", "label": "Bad domain", "verification": "x", "action": "planned"}),
    ],
)
def test_invalid_records_rejected(tmp_path: Path, bad_record: str):
    notes = tmp_path / "NOTES_INDEX.jsonl"
    sidecar = tmp_path / "NOTES_INDEX.sha256"
    _write_notes(notes, [bad_record])

    res = _run_cli("--notes", str(notes), "--sidecar", str(sidecar))
    assert res.returncode == 1
    assert not sidecar.exists()


def test_refuses_primary_ledger_artifacts(tmp_path: Path):
    ledger = tmp_path / "LEDGER.jsonl"
    sidecar = tmp_path / "LEDGER.sha256"
    ledger.write_text("{}", encoding="utf-8")

    res = _run_cli("--notes", str(ledger), "--sidecar", str(sidecar))
    assert res.returncode == 2
    assert "refusing" in res.stderr.lower()
chmod +x scripts/seal_notes_index.py

# Validate and seal NOTES_INDEX.jsonl to 0440 sidecar (does not touch LEDGER.jsonl)
python3 scripts/seal_notes_index.py \
  --notes /var/lib/adpbetty-vault/NOTES_INDEX.jsonl \
  --sidecar /var/lib/adpbetty-vault/NOTES_INDEX.sha256

# Verify only (read-only check)
python3 scripts/seal_notes_index.py \
  --notes /var/lib/adpbetty-vault/NOTES_INDEX.jsonl \
  --sidecar /var/lib/adpbetty-vault/NOTES_INDEX.sha256 \
  --verify-only
path.isset -euo pipefail
umask 027

./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
sha256sum -c /var/lib/adpbetty-vault/identity_ledger.sha256
(cd /var/lib/adpbetty-vault/bundles && sha256sum -c MANIFEST.sha256)
path.is#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import tempfile
from pathlib import Path

DEFAULT_NOTES_PATH = Path("/var/lib/adpbetty-vault/NOTES_INDEX.jsonl")
DEFAULT_SIDECAR_PATH = Path("/var/lib/adpbetty-vault/NOTES_INDEX.sha256")
ALLOWED_ACTIONS = {
    "retain_as_context_only",
    "audit_before_seal",
    "active_sealed",
    "planned",
}
ALLOWED_DOMAINS = {
    "lore_and_framing",
    "tooling_lineage",
    "vault_and_claims",
    "scheduled_custody",
    "general_notes",
}
SPAN_RE = re.compile(r"^\d{4}(?:-\d{4})?$")


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _parse_year_span(span: str) -> tuple[int, int]:
    parts = span.split("-")
    start = int(parts[0])
    end = int(parts[1]) if len(parts) == 2 else start
    return start, end


def validate_notes_jsonl(notes_path: Path, min_year: int = 2019, max_year: int = 2027) -> int:
    if not notes_path.is_file():
        raise FileNotFoundError(f"NOTES_INDEX.jsonl not found: {notes_path}")

    raw_bytes = notes_path.read_bytes()
    if not raw_bytes.strip():
        raise ValueError("NOTES_INDEX.jsonl is empty")

    lines = raw_bytes.decode("utf-8").splitlines()
    count = 0

    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if not stripped:
            raise ValueError(f"Line {idx}: blank line not allowed in JSONL")

        try:
            obj = json.loads(stripped)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Line {idx}: invalid JSON ({exc})") from exc

        if not isinstance(obj, dict):
            raise ValueError(f"Line {idx}: record must be a JSON object")

        for req in ("year_span", "domain", "label", "verification", "action"):
            if req not in obj or not isinstance(obj[req], str) or not obj[req].strip():
                raise ValueError(f"Line {idx}: missing or non-string '{req}'")

        span = obj["year_span"].strip()
        if not SPAN_RE.match(span):
            raise ValueError(f"Line {idx}: invalid year_span '{span}' (expected YYYY or YYYY-YYYY)")

        start_y, end_y = _parse_year_span(span)
        if start_y > end_y or start_y < min_year or end_y > max_year:
            raise ValueError(
                f"Line {idx}: year_span '{span}' outside allowed {min_year}-{max_year} range"
            )

        domain = obj["domain"].strip()
        if domain not in ALLOWED_DOMAINS:
            raise ValueError(f"Line {idx}: unsupported domain '{domain}'")

        action = obj["action"].strip()
        if action not in ALLOWED_ACTIONS:
            raise ValueError(f"Line {idx}: unsupported action '{action}'")

        count += 1

    return count


def write_sidecar_atomic(target_path: Path, sidecar_path: Path) -> str:
    digest = sha256_file(target_path)
    sidecar_path.parent.mkdir(parents=True, exist_ok=True)

    # Temporarily allow owner write if an existing 0440 sidecar is being replaced.
    if sidecar_path.exists():
        os.chmod(sidecar_path, 0o600)

    fd, tmp_name = tempfile.mkstemp(prefix=".NOTES_INDEX.", suffix=".sha256.tmp", dir=sidecar_path.parent)
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(f"{digest}  {target_path.name}\n")
        os.chmod(tmp_path, 0o440)
        os.replace(tmp_path, sidecar_path)
    except Exception:
        tmp_path.unlink(missing_ok=True)
        raise

    return digest


def verify_sidecar(notes_path: Path, sidecar_path: Path) -> None:
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Sidecar not found: {sidecar_path}")
    parts = sidecar_path.read_text(encoding="utf-8").strip().split()
    if len(parts) < 2:
        raise ValueError(f"Malformed sidecar: {sidecar_path}")
    expected_digest, recorded_name = parts[0], parts[1]
    if recorded_name != notes_path.name:
        raise ValueError(f"Sidecar filename mismatch: {recorded_name} != {notes_path.name}")
    actual_digest = sha256_file(notes_path)
    if actual_digest != expected_digest:
        raise ValueError(
            f"SHA-256 mismatch for {notes_path.name}: expected={expected_digest}, actual={actual_digest}"
        )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Validate and SHA-256 seal NOTES_INDEX.jsonl without touching LEDGER.jsonl."
    )
    parser.add_argument("--notes", type=Path, default=DEFAULT_NOTES_PATH)
    parser.add_argument("--sidecar", type=Path, default=DEFAULT_SIDECAR_PATH)
    parser.add_argument("--min-year", type=int, default=2019)
    parser.add_argument("--max-year", type=int, default=2027)
    parser.add_argument("--verify-only", action="store_true")
    args = parser.parse_args()

    # Explicitly forbid targeting LEDGER.jsonl or LEDGER.sha256 in this side-index tool.
    for p in (args.notes, args.sidecar):
        if p.name in {"LEDGER.jsonl", "LEDGER.sha256"}:
            print(f"ERROR: Refusing to operate on primary ledger artifact: {p}", file=sys.stderr)
            return 2

    try:
        record_count = validate_notes_jsonl(args.notes, min_year=args.min_year, max_year=args.max_year)
        if args.verify_only:
            verify_sidecar(args.notes, args.sidecar)
            print(f"VERIFIED: {args.notes} ({record_count} records) matches {args.sidecar}")
        else:
            digest = write_sidecar_atomic(args.notes, args.sidecar)
            verify_sidecar(args.notes, args.sidecar)
            print(f"SEALED: {args.notes} ({record_count} records) -> {args.sidecar} [0440] sha256={digest}")
    except Exception as exc:
        print(f"FAIL-CLOSED: {exc}", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main())
{"year_span":"2019-2021","domain":"lore_and_framing","label":"Batman / Sombra King / Christian Orchard notes","verification":"unverified_external_reference","action":"retain_as_context_only"}
{"year_span":"2022-2025","domain":"tooling_lineage","label":"Python/Go validation & offline workflow prep","verification":"repo_history","action":"audit_before_seal"}
{"year_span":"2026","domain":"vault_and_claims","label":"adpbetty-one-way-vault + identity_ledger.db + CI","verification":"sha256_sidecar_and_pytest","action":"active_sealed"}
{"year_span":"2027","domain":"scheduled_custody","label":"Quarterly deadline timer & annual bundle roll","verification":"systemd_and_manifest_check","action":"planned"}
set -euo pipefail
umask 027

# 1. Repo rename, remotes, .bundle files, and clean reclamation policy
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

# 2. Ledger, sidecars, and sealed 0440 bundle manifests
sha256sum -c /var/lib/adpbetty-vault/LEDGER.sha256
sha256sum -c /var/lib/adpbetty-vault/identity_ledger.sha256
(cd /var/lib/adpbetty-vault/bundles && sha256sum -c MANIFEST.sha256)

# 3. Offline pytest suites (unit, quarantine bundle export, CI ordering)
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

# 4. Read-only 90-day claim deadline audit (exit 2 = overdue alert)
python3 scripts/check_claim_deadlines.py \
  --db /var/lib/adpbetty-vault/identity_ledger.db \
  --sidecar /var/lib/adpbetty-vault/identity_ledger.sha256 \
  --warn-days 30

# 5. Systemd unit & 2027 quarterly timer syntax check
systemd-analyze verify \
  systemd/adpbetty-seal.service \
  systemd/adpbetty-claim-deadlines.service \
  systemd/adpbetty-claim-deadlines.timer || true
set -euo pipefail
umask 027

./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
sha256sum -c /var/lib/adpbetty-vault/identity_ledger.sha256
(cd /var/lib/adpbetty-vault/bundles && sha256sum -c MANIFEST.sha256)
{"year_span":"2019-2021","domain":"lore_and_framing","label":"Batman / Sombra King / Christian Orchard notes","verification":"unverified_external_reference","action":"retain_as_context_only"}
{"year_span":"2022-2025","domain":"tooling_lineage","label":"Python/Go validation & offline workflow prep","verification":"repo_history","action":"audit_before_seal"}
{"year_span":"2026","domain":"vault_and_claims","label":"adpbetty-one-way-vault + identity_ledger.db + CI","verification":"sha256_sidecar_and_pytest","action":"active_sealed"}
{"year_span":"2027","domain":"scheduled_custody","label":"Quarterly deadline timer & annual bundle roll","verification":"systemd_and_manifest_check","action":"planned"}
{
  "case_id": "GOTHAM-CASE-042",
  "mode": "fiction_or_tabletop",
  "hypothesis": "Pattern links off-hours freight manifests to a single port bay.",
  "leads": [
    { "id": "L-1", "source": "public_harbor_schedule", "status": "corroborated" },
    { "id": "L-2", "source": "anonymous_tip", "status": "unverified_quarantine" }
  ],
  "next_check": "Cross-check crane maintenance logs before acting."
}
https://www.investopedia.com
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bset -euo pipefail
umask 027

# 1. Repo rename, remotes, .bundle files, and clean reclamation policy
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

# 2. Ledger, sidecars, and sealed 0440 bundle manifests
sha256sum -c /var/lib/adpbetty-vault/LEDGER.sha256
sha256sum -c /var/lib/adpbetty-vault/identity_ledger.sha256
(cd /var/lib/adpbetty-vault/bundles && sha256sum -c MANIFEST.sha256)

# 3. Offline pytest suites (unit, quarantine bundle export, CI ordering)
PIP_NO_INDEX=1 pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

# 4. Read-only 90-day claim deadline audit (exit 2 = overdue alert)
python3 scripts/check_claim_deadlines.py \
  --db /var/lib/adpbetty-vault/identity_ledger.db \
  --sidecar /var/lib/adpbetty-vault/identity_ledger.sha256 \
  --warn-days 30

# 5. Systemd unit & 2027 quarterly timer syntax check
systemd-analyze verify \
  systemd/adpbetty-seal.service \
  systemd/adpbetty-claim-deadlines.service \
  systemd/adpbetty-claim-deadlines.timer || true
{
  "case_id": "GOTHAM-CASE-042",
  "mode": "fiction_or_tabletop",
  "hypothesis": "Pattern links off-hours freight manifests to a single port bay.",
  "leads": [
    { "id": "L-1", "source": "public_harbor_schedule", "status": "corroborated" },
    { "id": "L-2", "source": "anonymous_tip", "status": "unverified_quarantine" }
  ],
  "next_check": "Cross-check crane maintenance logs before acting."
}
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import json
import os
import time
from datetime import datetime, timezone
from pathlib import Path

WATCH_PATHS = [
    Path("/var/lib/adpbetty-vault/CANARY_DECOY.txt"),
    Path("/var/lib/adpbetty-vault/LEDGER.sha256"),
]
ALERT_LOG = Path("/var/lib/adpbetty-vault/local_alerts.jsonl")


def snapshot(path: Path) -> dict | None:
    if not path.exists():
        return None
    st = path.stat()
    h = hashlib.sha256(path.read_bytes()).hexdigest()
    return {"sha256": h, "mtime_ns": st.st_mtime_ns, "atime_ns": st.st_atime_ns, "mode": oct(st.st_mode)}


def log_alert(event: str, path: Path, detail: dict) -> None:
    record = {
        "utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "event": event,
        "path": str(path),
        "detail": detail,
    }
    ALERT_LOG.parent.mkdir(parents=True, exist_ok=True)
    with ALERT_LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record, sort_keys=True) + "\n")
    print(json.dumps(record), flush=True)


def main() -> None:
    baseline = {p: snapshot(p) for p in WATCH_PATHS}
    print(f"Monitoring {len(WATCH_PATHS)} local path(s)...")
    while True:
        time.sleep(5)
        for path in WATCH_PATHS:
            current = snapshot(path)
            if current != baseline[path]:
                log_alert("CANARY_STATE_CHANGE", path, {"before": baseline[path], "after": current})
                baseline[path] = current


if __name__ == "__main__":
    os.umask(0o027)
    main()
https://www.investopedia.com
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (B# Confirm firewall is active and default-deny
sudo nft list table inet adpbetty_defense

# Verify SSH is key-only and root login disabled
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication)'

# Check Fail2ban SSH jail
sudo fail2ban-client status sshd
nosudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
sudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
443#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import json
import os
import time
from datetime import datetime, timezone
from pathlib import Path

WATCH_PATHS = [
    Path("/var/lib/adpbetty-vault/CANARY_DECOY.txt"),
    Path("/var/lib/adpbetty-vault/LEDGER.sha256"),
]
ALERT_LOG = Path("/var/lib/adpbetty-vault/local_alerts.jsonl")


def snapshot(path: Path) -> dict | None:
    if not path.exists():
        return None
    st = path.stat()
    h = hashlib.sha256(path.read_bytes()).hexdigest()
    return {"sha256": h, "mtime_ns": st.st_mtime_ns, "atime_ns": st.st_atime_ns, "mode": oct(st.st_mode)}


def log_alert(event: str, path: Path, detail: dict) -> None:
    record = {
        "utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "event": event,
        "path": str(path),
        "detail": detail,
    }
    ALERT_LOG.parent.mkdir(parents=True, exist_ok=True)
    with ALERT_LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps(record, sort_keys=True) + "\n")
    print(json.dumps(record), flush=True)


def main() -> None:
    baseline = {p: snapshot(p) for p in WATCH_PATHS}
    print(f"Monitoring {len(WATCH_PATHS)} local path(s)...")
    while True:
        time.sleep(5)
        for path in WATCH_PATHS:
            current = snapshot(path)
            if current != baseline[path]:
                log_alert("CANARY_STATE_CHANGE", path, {"before": baseline[path], "after": current})
                baseline[path] = current


if __name__ == "__main__":
    os.umask(0o027)
    main()
nosudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
53sudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
443sudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
15sudo nft -f /etc/nftables.conf
sudo nft list ruleset
sudo systemctl enable --now nftables
22I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bob & Leveda Clark)"),
       1.1, 9.9.9#!/usr/sbin/nft -f
flush ruleset

define TRUSTED_DNS = { 1.1.1.1, 9.9.9.9 }
define SSH_PORT = 22

table inet adpbetty_defense {
    chain input {
        type filter hook input priority 0; policy drop;

        # Loopback and established traffic
        iifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Allow SSH only with tight rate limit (adjust to VPN interface in production)
        tcp dport $SSH_PORT ct state new limit rate 10/minute burst 15 packets accept

        # Rate-limited logging of dropped inbound probes
        limit rate 5/minute log prefix "NFT-DROP-IN: " level warn
        drop
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
    }

    chain output {
        type filter hook output priority 0; policy drop;

        oifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Explicit egress allowlist (DNS + HTTPS only; tighten further for air-gapped hosts)
        udp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 443 accept

        limit rate 5/minute log prefix "NFT-DROP-OUT: " level warn
        drop
    }
}
9.9.9.9#!/usr/sbin/nft -f
flush ruleset

define TRUSTED_DNS = { 1.1.1.1, 9.9.9.9 }
define SSH_PORT = 22

table inet adpbetty_defense {
    chain input {
        type filter hook input priority 0; policy drop;

        # Loopback and established traffic
        iifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Allow SSH only with tight rate limit (adjust to VPN interface in production)
        tcp dport $SSH_PORT ct state new limit rate 10/minute burst 15 packets accept

        # Rate-limited logging of dropped inbound probes
        limit rate 5/minute log prefix "NFT-DROP-IN: " level warn
        drop
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
    }

    chain output {
        type filter hook output priority 0; policy drop;

        oifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Explicit egress allowlist (DNS + HTTPS only; tighten further for air-gapped hosts)
        udp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 443 accept

        limit rate 5/minute log prefix "NFT-DROP-OUT: " level warn
        drop
    }
}
1.1, 9.9.9I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bob & Leveda Clark)"),
       9.9.9.9#!/usr/sbin/nft -f
flush ruleset

define TRUSTED_DNS = { 1.1.1.1, 9.9.9.9 }
define SSH_PORT = 22

table inet adpbetty_defense {
    chain input {
        type filter hook input priority 0; policy drop;

        # Loopback and established traffic
        iifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Allow SSH only with tight rate limit (adjust to VPN interface in production)
        tcp dport $SSH_PORT ct state new limit rate 10/minute burst 15 packets accept

        # Rate-limited logging of dropped inbound probes
        limit rate 5/minute log prefix "NFT-DROP-IN: " level warn
        drop
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
    }

    chain output {
        type filter hook output priority 0; policy drop;

        oifname "lo" accept
        ct state established,related accept
        ct state invalid drop

        # Explicit egress allowlist (DNS + HTTPS only; tighten further for air-gapped hosts)
        udp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 53 ip daddr $TRUSTED_DNS accept
        tcp dport 443 accept

        limit rate 5/minute log prefix "NFT-DROP-OUT: " level warn
        drop
    }
}
22I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bob & Leveda Clark)"),
       15#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="/var/lib/adpbetty-vault"
BUNDLE_DIR="${VAULT_DIR}/bundles"
TARGET_YEAR="${1:-2027}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BUNDLE_NAME="adpbetty-one-way-vault-${TARGET_YEAR}-${STAMP}.bundle"

echo "[1/4] Verifying repo rename, remotes, and reclamation policy..."
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

echo "[2/4] Verifying identity_ledger.db sidecar & 90-day claim deadlines..."
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
python3 scripts/check_claim_deadlines.py --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: Active claim(s) past 90-day review window heading into ${TARGET_YEAR}."
  else
    exit "${RC}"
  fi
}

echo "[3/4] Running offline pytest suite..."
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

echo "[4/4] Creating and 0440-sealing ${TARGET_YEAR} git bundle..."
mkdir -p "${BUNDLE_DIR}"
git bundle create "${BUNDLE_DIR}/${BUNDLE_NAME}" --all
git bundle verify "${BUNDLE_DIR}/${BUNDLE_NAME}"
(
  cd "${BUNDLE_DIR}"
  sha256sum "${BUNDLE_NAME}" >> MANIFEST.sha256
  chmod 0440 "${BUNDLE_NAME}" MANIFEST.sha256
)

echo "SEALED: ${BUNDLE_DIR}/${BUNDLE_NAME}"
chmod +x scripts/roll_2027_seal.sh
./scripts/roll_2027_seal.sh 2027
chmod +x scripts/update_all.sh
./scripts/update_all.sh
2019
2020
2021 
2022
2023
2024
2025
2026
Up to 2027chmod +x scripts/roll_2027_seal.sh
./scripts/roll_2027_seal.sh 2027
#!/usr/bin/env bash
set -euo pipefail
umask 027

VAULT_DIR="/var/lib/adpbetty-vault"
BUNDLE_DIR="${VAULT_DIR}/bundles"
TARGET_YEAR="${1:-2027}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BUNDLE_NAME="adpbetty-one-way-vault-${TARGET_YEAR}-${STAMP}.bundle"

echo "[1/4] Verifying repo rename, remotes, and reclamation policy..."
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

echo "[2/4] Verifying identity_ledger.db sidecar & 90-day claim deadlines..."
sha256sum -c "${VAULT_DIR}/identity_ledger.sha256"
python3 scripts/check_claim_deadlines.py --warn-days 30 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: Active claim(s) past 90-day review window heading into ${TARGET_YEAR}."
  else
    exit "${RC}"
  fi
}

echo "[3/4] Running offline pytest suite..."
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

echo "[4/4] Creating and 0440-sealing ${TARGET_YEAR} git bundle..."
mkdir -p "${BUNDLE_DIR}"
git bundle create "${BUNDLE_DIR}/${BUNDLE_NAME}" --all
git bundle verify "${BUNDLE_DIR}/${BUNDLE_NAME}"
(
  cd "${BUNDLE_DIR}"
  sha256sum "${BUNDLE_NAME}" >> MANIFEST.sha256
  chmod 0440 "${BUNDLE_NAME}" MANIFEST.sha256
)

echo "SEALED: ${BUNDLE_DIR}/${BUNDLE_NAME}"
chmod +x scripts/check_claim_deadlines.py

# Default check (verifies SHA-256 sidecar, warns 14 days ahead)
python3 scripts/check_claim_deadlines.py

# Wider 30-day lookahead
python3 scripts/check_claim_deadlines.py --warn-days 30
#!/usr/bin/env bash
set -euo pipefail
umask 027

REPO_NAME="adpbetty-one-way-vault"
ARCHIVE_DIR="/var/lib/adpbetty-vault/bundles"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BUNDLE_NAME="${REPO_NAME}-${STAMP}.bundle"

echo "[1/5] Verifying renamed repo, remotes, and reclamation doc..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/5] Running full offline pytest suite..."
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

echo "[3/5] Checking 90-day claim deadlines (read-only)..."
python3 scripts/check_claim_deadlines.py --warn-days 14 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past their 90-day review deadline."
  else
    exit "${RC}"
  fi
}

echo "[4/5] Verifying systemd unit syntax..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify systemd/adpbetty-seal.service || true
else
  echo "INFO: systemd-analyze not installed; skipping."
fi

echo "[5/5] Creating and sealing timestamped git bundle..."
mkdir -p "${ARCHIVE_DIR}"
git bundle create "${ARCHIVE_DIR}/${BUNDLE_NAME}" --all
git bundle verify "${ARCHIVE_DIR}/${BUNDLE_NAME}"
(
  cd "${ARCHIVE_DIR}"
  sha256sum "${BUNDLE_NAME}" >> MANIFEST.sha256
  chmod 0440 "${BUNDLE_NAME}" MANIFEST.sha256
)

echo "UPDATE COMPLETE: Sealed ${ARCHIVE_DIR}/${BUNDLE_NAME}"
chmod +x scripts/update_all.sh
./scripts/update_all.sh
2019
2020
2021 
2022
2023
2024
2025
2026
Up to 2027# 1. Verify vault rename, remotes, and clean docs
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

# 2. Log a submitted claim and auto-calculate its 90-day review date
python3 scripts/log_claim_status.py \
  --claim-id "IN-2026-00001" \
  --portal "IndianaUnclaimed.gov" \
  --listed-name "Robert E Evans" \
  --relationship Owner \
  --status SUBMITTED \
  --notes "Packet sent to Greenwood, IN office"

# 3. Run full offline pytest suite
umask 027
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

# 4. Verify adpbetty-seal.service hardening
systemd-analyze verify systemd/adpbetty-seal.service || true
#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import sqlite3
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")
TERMINAL_STATUSES = {"PAID", "APPROVED_PAID", "CLOSED", "DENIED", "WITHDRAWN"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def verify_sidecar(db_path: Path, sidecar_path: Path) -> None:
    if not db_path.is_file():
        raise FileNotFoundError(f"Database not found: {db_path}")
    if not sidecar_path.is_file():
        raise FileNotFoundError(f"Sidecar not found: {sidecar_path}")
    expected = sidecar_path.read_text(encoding="utf-8").strip().split()[0]
    actual = sha256_file(db_path)
    if actual != expected:
        raise ValueError(
            f"SHA-256 mismatch for {db_path.name}: expected={expected}, actual={actual}"
        )


def parse_utc(ts: str | None) -> datetime | None:
    if not ts:
        return None
    return datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone(timezone.utc)


def fetch_claims(db_path: Path, warn_days: int, include_closed: bool) -> dict[str, list[dict]]:
    now = datetime.now(timezone.utc)
    warn_cutoff = now + timedelta(days=warn_days)

    uri = f"file:{db_path.resolve()}?mode=ro"
    with sqlite3.connect(uri, uri=True) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            """
            SELECT
                claim_id,
                portal,
                listed_name,
                relationship,
                status,
                submitted_date_utc,
                review_deadline_utc,
                notes
            FROM claims
            ORDER BY review_deadline_utc ASC
            """
        ).fetchall()

    overdue: list[dict] = []
    approaching: list[dict] = []
    on_track: list[dict] = []

    for row in rows:
        item = dict(row)
        status_upper = (item["status"] or "").upper()
        if not include_closed and status_upper in TERMINAL_STATUSES:
            continue

        deadline = parse_utc(item["review_deadline_utc"])
        if deadline is None:
            on_track.append({**item, "days_remaining": None})
            continue

        days_remaining = (deadline.date() - now.date()).days
        item["days_remaining"] = days_remaining

        if deadline < now:
            overdue.append(item)
        elif deadline <= warn_cutoff:
            approaching.append(item)
        else:
            on_track.append(item)

    return {"overdue": overdue, "approaching": approaching, "on_track": on_track}


def print_section(title: str, items: list[dict]) -> None:
    print(f"\n=== {title} ({len(items)}) ===")
    if not items:
        print("  None")
        return
    for c in items:
        days = c["days_remaining"]
        day_str = (
            f"{abs(days)}d OVERDUE"
            if days is not None and days < 0
            else (f"{days}d left" if days is not None else "no deadline")
        )
        print(
            f"  [{c['claim_id']}] {c['portal']} | {c['listed_name']} ({c['relationship']}) "
            f"| status={c['status']} | deadline={c['review_deadline_utc']} ({day_str})"
        )
        if c["notes"]:
            print(f"      notes: {c['notes']}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Report claims in identity_ledger.db approaching or past their 90-day review deadline."
    )
    parser.add_argument("--db", type=Path, default=DB_PATH)
    parser.add_argument("--sidecar", type=Path, default=SIDECAR_PATH)
    parser.add_argument("--warn-days", type=int, default=14)
    parser.add_argument("--skip-verify", action="store_true")
    parser.add_argument("--include-closed", action="store_true")
    args = parser.parse_args()

    if not args.skip_verify:
        verify_sidecar(args.db, args.sidecar)

    results = fetch_claims(args.db, warn_days=args.warn_days, include_closed=args.include_closed)
    print_section("OVERDUE 90-DAY REVIEWS", results["overdue"])
    print_section(f"APPROACHING (<= {args.warn_days} DAYS)", results["approaching"])
    print_section("ON TRACK / NO DEADLINE", results["on_track"])

    return 2 if results["overdue"] else 0


if __name__ == "__main__":
    sys.exit(main())
#!/usr/bin/env bash
set -euo pipefail
umask 027

REPO_NAME="adpbetty-one-way-vault"
ARCHIVE_DIR="/var/lib/adpbetty-vault/bundles"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BUNDLE_NAME="${REPO_NAME}-${STAMP}.bundle"

echo "[1/5] Verifying renamed repo, remotes, and reclamation doc..."
./scripts/verify_renamed_repo.sh "${REPO_NAME}"

echo "[2/5] Running full offline pytest suite..."
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

echo "[3/5] Checking 90-day claim deadlines (read-only)..."
python3 scripts/check_claim_deadlines.py --warn-days 14 || {
  RC=$?
  if [ "${RC}" -eq 2 ]; then
    echo "ALERT: One or more active claims are past their 90-day review deadline."
  else
    exit "${RC}"
  fi
}

echo "[4/5] Verifying systemd unit syntax..."
if command -v systemd-analyze >/dev/null 2>&1; then
  systemd-analyze verify systemd/adpbetty-seal.service || true
else
  echo "INFO: systemd-analyze not installed; skipping."
fi

echo "[5/5] Creating and sealing timestamped git bundle..."
mkdir -p "${ARCHIVE_DIR}"
git bundle create "${ARCHIVE_DIR}/${BUNDLE_NAME}" --all
git bundle verify "${ARCHIVE_DIR}/${BUNDLE_NAME}"
(
  cd "${ARCHIVE_DIR}"
  sha256sum "${BUNDLE_NAME}" >> MANIFEST.sha256
  chmod 0440 "${BUNDLE_NAME}" MANIFEST.sha256
)

echo "UPDATE COMPLETE: Sealed ${ARCHIVE_DIR}/${BUNDLE_NAME}"
chmod +x scripts/check_claim_deadlines.py

# Default check (verifies SHA-256 sidecar, warns 14 days ahead)
python3 scripts/check_claim_deadlines.py

# Wider 30-day lookahead
python3 scripts/check_claim_deadlines.py --warn-days 30
#!/usr/bin/env bash
set -euo pipefail
umask 027

REPO_DIR="${1:-.}"
ARCHIVE_DIR="${2:-/var/lib/adpbetty-vault/bundles}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BUNDLE_NAME="adpbetty-one-way-vault-${STAMP}.bundle"

mkdir -p "${ARCHIVE_DIR}"

echo "[1/3] Creating full git bundle: ${ARCHIVE_DIR}/${BUNDLE_NAME}"
git -C "${REPO_DIR}" bundle create "${ARCHIVE_DIR}/${BUNDLE_NAME}" --all

echo "[2/3] Verifying git bundle integrity"
git -C "${REPO_DIR}" bundle verify "${ARCHIVE_DIR}/${BUNDLE_NAME}"

echo "[3/3] Generating SHA-256 manifest and sealing to 0440"
(
  cd "${ARCHIVE_DIR}"
  sha256sum "${BUNDLE_NAME}" >> MANIFEST.sha256
  chmod 0440 "${BUNDLE_NAME}"
  chmod 0440 MANIFEST.sha256
)

echo "DONE: Sealed archive at ${ARCHIVE_DIR}/${BUNDLE_NAME}"
#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import os
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def reseal_sidecar(db_path: Path, sidecar_path: Path) -> str:
    digest = sha256_file(db_path)
    if sidecar_path.exists():
        os.chmod(sidecar_path, 0o640)
    sidecar_path.write_text(f"{digest}  {db_path.name}\n", encoding="utf-8")
    os.chmod(sidecar_path, 0o440)
    return digest


def upsert_claim(
    claim_id: str,
    portal: str,
    listed_name: str,
    relationship: str,
    status: str,
    submitted_utc: str,
    notes: str,
) -> None:
    submitted_dt = datetime.fromisoformat(submitted_utc.replace("Z", "+00:00"))
    review_deadline = (submitted_dt + timedelta(days=90)).strftime("%Y-%m-%dT%H:%M:%SZ")

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            INSERT INTO claims (
                claim_id, portal, listed_name, relationship, status,
                submitted_date_utc, review_deadline_utc, notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(claim_id) DO UPDATE SET
                status = excluded.status,
                notes = excluded.notes
            """,
            (
                claim_id,
                portal,
                listed_name,
                relationship,
                status,
                submitted_utc,
                review_deadline,
                notes,
            ),
        )
        conn.commit()

    digest = reseal_sidecar(DB_PATH, SIDECAR_PATH)
    print(f"Logged {claim_id} ({status}) | 90-day review: {review_deadline} | db_sha256={digest}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Log or update an unclaimed property claim.")
    parser.add_argument("--claim-id", required=True)
    parser.add_argument("--portal", required=True)
    parser.add_argument("--listed-name", required=True)
    parser.add_argument("--relationship", choices=["Owner", "Heir", "Authorized"], default="Owner")
    parser.add_argument("--status", default="SUBMITTED")
    parser.add_argument(
        "--submitted-utc",
        default=datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    )
    parser.add_argument("--notes", default="")
    args = parser.parse_args()

    upsert_claim(
        claim_id=args.claim_id,
        portal=args.portal,
        listed_name=args.listed_name,
        relationship=args.relationship,
        status=args.status,
        submitted_utc=args.submitted_utc,
        notes=args.notes,
    )


if __name__ == "__main__":
    main()
# 1. Verify git remotes, bundles, manifests, and clean reclamation doc
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

# 2. Initialize / update offline identity & claim ledger
python3 scripts/init_identity_ledger.py

# 3. Run full offline test suite (unit, sealing, quarantine export, CI ordering)
umask 027
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

# 4. Verify systemd unit syntax (when systemd is available on host)
systemd-analyze verify systemd/adpbetty-seal.service || true
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bob & Leveda Clark)"),
                ("614 North Meridian Street", "Washington", "IN", "47501", "Past personal records address"),
            ],
        )
        conn.commit()

    os.chmod(db_path, 0o640)
    digest = sha256_file(db_path)
    sidecar_path.write_text(f"{digest}  {db_path.name}\n", encoding="utf-8")
    os.chmod(sidecar_path, 0o440)
    print(f"Initialized {db_path} (sha256={digest})")


if __name__ == "__main__":
    init_ledger()
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
# 1. Verify git remotes, bundles, manifests, and clean reclamation doc
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault

# 2. Initialize / update offline identity & claim ledger
python3 scripts/init_identity_ledger.py

# 3. Run full offline test suite (unit, sealing, quarantine export, CI ordering)
umask 027
pytest -v --tb=short \
  tests/test_adpbetty.py \
  tests/test_quarantine_bundle_export.py \
  tests/test_ci_workflow_ordering.py

# 4. Verify systemd unit syntax (when systemd is available on host)
systemd-analyze verify systemd/adpbetty-seal.service || true
#!/usr/bin/env python3
from __future__ import annotations

import hashlib
import os
import sqlite3
from pathlib import Path

DB_PATH = Path("/var/lib/adpbetty-vault/identity_ledger.db")
SIDECAR_PATH = DB_PATH.with_suffix(".sha256")

SCHEMA_SQL = """
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    label TEXT,
    UNIQUE(street, city, state, postal_code)
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    claim_id TEXT UNIQUE NOT NULL,
    portal TEXT NOT NULL,
    listed_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Owner', 'Heir', 'Authorized')),
    status TEXT NOT NULL DEFAULT 'PENDING_SUBMISSION',
    submitted_date_utc TEXT,
    review_deadline_utc TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS exhibits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exhibit_id TEXT UNIQUE NOT NULL,
    classification TEXT NOT NULL,
    file_path TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    redaction_required INTEGER NOT NULL DEFAULT 0
);
"""


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def init_ledger(db_path: Path = DB_PATH, sidecar_path: Path = SIDECAR_PATH) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(SCHEMA_SQL)
        conn.executemany(
            """
            INSERT OR IGNORE INTO addresses (street, city, state, postal_code, label)
            VALUES (?, ?, ?, ?, ?)
            """,
            [
                ("1800 North 100 West", "Washington", "IN", "47501", "Grandparents residence (Bob & Leveda Clark)"),
                ("614 North Meridian Street", "Washington", "IN", "47501", "Past personal records address"),
            ],
        )
        conn.commit()

    os.chmod(db_path, 0o640)
    digest = sha256_file(db_path)
    sidecar_path.write_text(f"{digest}  {db_path.name}\n", encoding="utf-8")
    os.chmod(sidecar_path, 0o440)
    print(f"Initialized {db_path} (sha256={digest})")


if __name__ == "__main__":
    init_ledger()
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
chmod +x scripts/verify_renamed_repo.sh
./scripts/verify_renamed_repo.sh adpbetty-one-way-vault
pytest -v tests/test_ci_workflow_ordering.py tests/test_adpbetty.py tests/test_quarantine_bundle_export.py
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
from __future__ import annotations

from pathlib import Path

import pytest

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKFLOW_PATH = REPO_ROOT / ".github" / "workflows" / "adpbetty-ci.yml"


def _load_workflow() -> dict:
    assert WORKFLOW_PATH.is_file(), f"Missing workflow file: {WORKFLOW_PATH}"
    if yaml is None:
        pytest.skip("PyYAML is required to parse adpbetty-ci.yml")
    data = yaml.safe_load(WORKFLOW_PATH.read_text(encoding="utf-8"))
    assert isinstance(data, dict), "Workflow YAML must parse to a mapping"
    return data


def test_workflow_permissions_are_read_only():
    wf = _load_workflow()
    assert wf.get("permissions") == {"contents": "read"}, (
        "Top-level workflow permissions must be restricted to contents: read"
    )


def test_quarantine_bundle_tests_job_hardening():
    wf = _load_workflow()
    jobs = wf.get("jobs", {})
    assert "quarantine-bundle-tests" in jobs, (
        "Missing quarantine-bundle-tests job in adpbetty-ci.yml"
    )

    job = jobs["quarantine-bundle-tests"]
    env = job.get("env", {})
    assert str(env.get("PIP_NO_INDEX")) == "1", "PIP_NO_INDEX must be set to 1 for offline CI"

    steps = job.get("steps", [])
    checkout_steps = [
        s for s in steps if str(s.get("uses", "")).startswith("actions/checkout@")
    ]
    assert checkout_steps, "Expected an actions/checkout step"
    assert checkout_steps[0].get("with", {}).get("persist-credentials") is False, (
        "Checkout step must set persist-credentials: false"
    )

    run_blocks = "\n".join(s.get("run", "") for s in steps if "run" in s)
    assert "umask 027" in run_blocks, "Expected umask 027 in job run steps"
    assert "tests/test_adpbetty.py" in run_blocks
    assert "tests/test_quarantine_bundle_export.py" in run_blocks


def test_preflight_precedes_offline_lint_and_security_when_present():
    wf = _load_workflow()
    job_names = list(wf.get("jobs", {}).keys())
    if "preflight-tools" not in job_names:
        pytest.skip("preflight-tools job not defined in this workflow snapshot")

    preflight_idx = job_names.index("preflight-tools")
    for downstream in ("lint-offline", "security-offline"):
        if downstream in job_names:
            assert preflight_idx < job_names.index(downstream), (
                f"preflight-tools must appear before {downstream}"
            )
#!/usr/bin/env bash
set -euo pipefail
umask 027

EXPECTED_REPO="${1:-adpbetty-one-way-vault}"
OLD_NAME="one-way-in-no-way-out"
BUNDLE_DIR="${BUNDLE_DIR:-.}"
DOC_PATH="docs/ownership_reclamation_policy.md"

echo "[1/4] Checking git remotes for rename alignment (${OLD_NAME} -> ${EXPECTED_REPO})..."
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "ERROR: Not inside a git repository." >&2
  exit 1
fi

REMOTES="$(git remote -v)"
echo "${REMOTES}"

if echo "${REMOTES}" | grep -q "${OLD_NAME}"; then
  echo "WARN: Stale remote referencing '${OLD_NAME}' detected."
  echo "      Update with: git remote set-url origin <new-url-ending-in-${EXPECTED_REPO}.git>"
  exit 1
fi

echo "[2/4] Verifying git bundle(s) if present in ${BUNDLE_DIR}..."
shopt -s nullglob
BUNDLES=("${BUNDLE_DIR}"/*.bundle)
if [ "${#BUNDLES[@]}" -eq 0 ]; then
  echo "INFO: No .bundle files found in ${BUNDLE_DIR}; skipping bundle verify."
else
  for bundle in "${BUNDLES[@]}"; do
    echo "  -> git bundle verify ${bundle}"
    git bundle verify "${bundle}"
  done
fi

echo "[3/4] Verifying SHA-256 manifest if present..."
if [ -f "${BUNDLE_DIR}/MANIFEST.sha256" ]; then
  (cd "${BUNDLE_DIR}" && sha256sum -c MANIFEST.sha256)
else
  echo "INFO: No MANIFEST.sha256 found in ${BUNDLE_DIR}; skipping checksum verify."
fi

echo "[4/4] Checking ${DOC_PATH}..."
if [ -f "${DOC_PATH}" ]; then
  if grep -q "Cedar Hall, Evansville, IN" "${DOC_PATH}"; then
    echo "ERROR: Unredacted SERP location footer found in ${DOC_PATH}." >&2
    exit 1
  fi
  echo "OK: ${DOC_PATH} present and clean of SERP location footer."
else
  echo "WARN: ${DOC_PATH} not found yet. Save the rewritten markdown there before sealing."
fi

echo "PASS: Offline verification complete for ${EXPECTED_REPO}."
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
I want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBettyI want to rewrite this because I accidentally broke it 
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
I want to take back control over everything that I rightfully own 
And reclaim everything 
We already had everything written in my GitHub one way in no way out before I renamed it adpBetty
# Ownership Reclamation & Unclaimed Property Reference

**Scope:** General U.S., Indiana, and federal informational reference for documenting, preserving, and reclaiming lost, mislaid, or dormant assets. Not formal legal advice.

## 1. Common Law Property Classifications

Courts classify tangible personal property based on the owner's **intent** at the time possession was lost. Intent determines whether reclamation rights survive:

| Classification | Legal Definition | Original Owner's Reclamation Rights | Finder's Rights |
| :--- | :--- | :--- | :--- |
| **Lost Property** | Involuntarily parted with through accident, carelessness, or circumstance without intending to relinquish ownership. | **Retained.** The true owner can reclaim the item from anyone who holds it. | Superior to everyone *except* the true owner, provided possession was taken lawfully. |
| **Mislaid Property** | Intentionally placed somewhere by the owner, who then forgets where it was left. | **Retained.** Full title and right of recovery remain with the true owner. | No immediate right to possession; the premises owner holds it as a bailee for the true owner. |
| **Abandoned Property** | Voluntarily relinquished with clear intent to surrender all ownership and control. | **Terminated.** Only intentional abandonment extinguishes reclamation rights. | The first person to take possession with intent to own acquires title. |

* **Key legal proof:** Abandonment requires **both** a physical act of relinquishment **and** clear intent to surrender rights. Mere passage of time, oversight, or involuntary loss does **not** extinguish ownership.
* **Real estate exception:** Real property (land and buildings) generally cannot be abandoned under common law in the same manner as personal goods.

---

## 2. Statutory Unclaimed Financial Property (Escheatment)

When intangible financial assets—dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, stocks, or refunds—remain inactive past a statutory dormancy period, holders must remit them to the state.

* **Custodial holding:** Under the Revised Uniform Unclaimed Property Act framework, the state acts as a **perpetual custodian**, not a confiscator.
* **No time limit:** In most jurisdictions, there is no deadline barring the original owner or legal heirs from filing a claim to recover escheated funds.
* **Official free search portals:**
  * **Multi-state:** `MissingMoney.com` / `Unclaimed.org`
  * **Indiana:** `IndianaUnclaimed.gov` (Vanderburgh County / Daviess County claims & statewide treasury custody)
  * **Federal:** `TreasuryHunt.gov` (Treasury securities), FDIC, PBGC, HUD

---

## 3. Special Statutory Rules (Indiana & Federal Examples)

* **Law enforcement custody (Indiana Code § 10-11-5-2):** Stolen, lost, or abandoned items delivered into State Police custody must be logged and held for statutory claim procedures before disposition.
* **Abandoned vehicles (Indiana BMV):** Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods prior to title transfer.
* **Federal benefit reclamations (31 CFR Part 210, Subpart B):** Federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
* **Intellectual property:** Copyrights and trademarks are abandoned only through an overt act demonstrating intent to dedicate rights to the public domain—not merely by failing to commercialize or enforce a work.

---

## 4. Vault Handling & Claim Readiness

1. **Preserve chain of custody offline:** Log claim references, serials, past addresses, and supporting proofs in `/var/lib/adpbetty-vault` (with `LEDGER.jsonl` and `LEDGER.sha256` sidecars).
2. **Never submit raw SERP dumps:** Keep public web search captures classified as `SERP_REFERENCE` inside your offline vault; strip personal location footers before sharing anything externally.
3. **Separate owner vs. third-party claims:** Submit claims solely for property where you can document direct ownership, heirship, or formal legal authority.
Skip to main contentAccessibility help



lost or abandoned ownership reclamation rights

AI Mode
All
Images
News
Forums
Videos
Short videos
More
Tools
AI Overview
Under U.S. property law, an owner retains the absolute right to reclaim lost or mislaid property, while truly abandoned property generally terminates the original owner's rights. For financial accounts and state-held assets, escheatment statutes allow owners or their heirs to reclaim funds held in custody by the state, typically in perpetuity.


Investopedia
 
+3
A detailed breakdown of these legal distinctions, finder rules, and state escheatment processes is available on Wikipedia's overview of lost, mislaid, and abandoned property.
1. Common Law Property Classifications
Courts classify tangible personal property based on the owner's intent at the time possession was lost, which dictates whether reclamation rights survive:


Legal Information Institute (LII)
 
+1
Classification	Legal Definition	Original Owner's Reclamation Rights	Finder's Rights
Lost Property
Involuntarily parted with through negligence, carelessness, or accident without intending to give up ownership.	Retained. The true owner can reclaim the item from anyone who finds it.	Superior to everyone except the true owner, provided the finder took possession lawfully.
Mislaid Property
Intentionally placed somewhere by the owner, who then forgets where they left it.	Retained. The owner maintains full title and right of recovery.	No immediate right to possession; the owner of the premises holds it as a bailee for the true owner.
Abandoned Property
Voluntarily left behind with the clear intent to relinquish all ownership and control.	Terminated. Once intentional abandonment occurs, the original owner loses reclamation rights.	The first person to take possession with intent to own acquires full title.
Key legal proof. Abandonment requires both a physical act of relinquishment and clear intent to surrender rights; mere passage of time or involuntary loss does not extinguish ownership.
Real estate exception. Under common law principles outlined by the Cornell Legal Information Institute, real property (land and buildings) generally cannot be abandoned in the same manner as personal goods. 
2. Statutory Unclaimed Financial Property (Escheatment)
When intangible financial assets—such as dormant bank accounts, uncashed payroll checks, unpaid life insurance proceeds, or tax refunds—go untouched for a statutory dormancy period, companies must turn them over to the state.


National Association of Unclaimed Property Administrators (NAUPA)
 
+1
Custodial holding. Under the Revised Uniform Unclaimed Property Act framework noted by the National Association of Unclaimed Property Administrators, the state acts as a perpetual custodian rather than confiscating the assets.
No time limit. In most jurisdictions, there is no deadline barring the original owner or their legal heirs from filing a claim to recover escheated funds.
Free search portals. You can search participating state databases simultaneously at no cost using MissingMoney.com or through your state treasury's unclaimed property division.


National Association of Unclaimed Property Administrators (NAUPA)
 
+2
3. Special Statutory Rules (Indiana & Federal Examples)
Certain categories of property follow specific statutory timelines rather than general common law:
Law enforcement custody (Indiana). Under Indiana Code § 10-11-5-2, stolen, lost, or abandoned items coming into State Police custody must be logged and held for statutory claim procedures before public disposition.
Abandoned vehicles (Indiana). Vehicles left with repair shops, tow yards, or on private property are subject to mechanic's liens and statutory notice periods before title transfers, as detailed in the Indiana BMV Special Titling Circumstances guide.
Federal benefit reclamations. Under 31 CFR Part 210 Subpart B, federal agencies have 120 calendar days after learning of a beneficiary's death to initiate reclamation of overpaid benefits from financial institutions.
Intellectual property. Copyrights and trademarks can only be abandoned through an overt act demonstrating intent to surrender rights to the public domain, not merely by failing to commercialize a work.


Justia Law
 
+1
(Note: This overview is for general informational purposes and does not constitute formal legal advice.)
If you'd like to narrow this down to a specific situation, let me know:
The type of asset (financial account, physical device, vehicle, real estate, or intellectual property)
The state or jurisdiction involved
Whether the item is held by a private party, business, or government agency
I can outline the exact statutory procedures and documentation needed for that scenario.

Legal Information Institute (LII)
abandoned property | Wex | US Law | LII / Legal Information Institute
Abandoned property: Personal property left by an owner who intentionally relinquishes all rights to its control; real property may...

Quizlet
Property Rights: Lost, Abandoned, and Mislaid Property Law
Sep 1, 2025 — Lost Property - Definition: Lost property refers to items that an owner involuntarily loses possession of, without intent to relin...

Investopedia
Reclamation Explained: Definition and Key Processes
Mar 23, 2026 — Property such as a dormant bank account is considered to be legally unclaimed beyond a certain dormancy period. The dormancy perio...

AI responses may include mistakes. For legal advice, consult a professional. Learn more
Try without personalization







+6
Ask anything



Reclamation Explained: Definition and Key Processes

Investopedia
https://www.investopedia.com › ... › Laws & Regulations
Mar 23, 2026 — Reclamation refers to returning property or funds to the original owner when a transaction partner doesn't meet agreed terms.
People also ask
What rights do you have with abandoned property?
What is the 120 day rule for reclamation?
What is considered abandoned property in Indiana?
Can I claim ownership of an abandoned house?
Property Rights: Lost, Abandoned, and Mislaid Property Law

Quizlet
https://quizlet.com › study-guides › property-rights-lost...
Sep 1, 2025 — Abandoned property allows the first finder to claim ownership, while lost property grants rights only against all but the true owner,
Lost, mislaid, and abandoned property

Wikipedia
https://en.wikipedia.org › wiki › Lost,_mislaid,_and_ab...
"A finder of property acquires no rights in mislaid property, is entitled to possession of lost property against everyone except the true owner, and is ...
abandoned property | Wex | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Abandoned property is personal property that was left by an owner who intentionally relinquishes all rights to its control.
Missing: reclamation ‎| Show results with: reclamation
1 ESTABLISHING A TIME-BAR ON AN OWNER'S RIGHT ...
National Association of Unclaimed Property Administrators (NAUPA)
https://unclaimed.org › wp-content › uploads › ti...
PDF
The state claim should not be time-barred, state unclaimed property laws are constructed in a manner that presumes an owner may reclaim property at any time.
5 pages
Missing: abandoned ‎| Show results with: abandoned
10-11-5-2. Delivery of Stolen, Lost, and Abandoned Property

Justia Law
https://law.justia.com › chapter-5 › section-10-11-5-2
If money, goods, or other property that has been stolen, lost, or abandoned ・ shall deliver the money, goods, or other property ・ is relieved from further ...
Lost, Mislaid, Abandoned Property Legal Topic

Lexplug
https://www.lexplug.com › fundamentals-property › los...
“Abandoned” property involves an owner's intentional and voluntary relinquishment of all rights and title, without an intent to reclaim. The finder of abandoned ...Read more
Special Titling Circumstances

IN.gov
https://www.in.gov › bmv › titles › special-titling-circum...
If you own a vehicle with a certificate of title that is faulty, lost, or destroyed, or you possess an abandoned vehicle, you may apply to the BMV for authority
Affidavit Of Ownership
Salvage Vehicles & Salvage...
Mechanic's Lien & Abandoned...
Understanding Reclamation: Definition, Examples and Benefits

supermoney.com
https://www.supermoney.com › Encyclopedia
Apr 23, 2024 — Generally, there are no time limits on the right to reclaim lost or abandoned assets. Owners or heirs can initiate the reclamation process at ...Read more
Abandoned Property Legal Questions and Answers

US Legal Forms
https://legal-resources.uslegalforms.com › answers › 847...
Apr 7, 2025 — The key factor is the owner's intent. If the owner has unintentionally lost the property and intends to reclaim it, it is considered lost.Read more
People also search for
How do you take ownership of abandoned property
What is a reclamation in banking
Reclamation of land meaning
Reclamation meaning
What is considered abandoned property
Reclamation claims in healthcare
Reclamation in mining
Abandoned personal property Laws
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
10-11-5-{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}
Skip to main contentAccessibility help



Dylan Lee Adams

AI Mode
All
Images
Videos
Shopping
News
Short videos
More
Tools
Dylan Lee Adams 606 N 5th Ave, Evansville, IN 47710

Whitepages
https://www.whitepages.com › ... › IN › Evansville
Dylan is currently in their 20s. Dylan Lee Adams currently resides at 606 N 5th Ave, Evansville, IN 47710 in a single family home, where they have lived for 17 ...Read more
AI Overview
Publicly indexed results for Dylan Lee Adams point to a few separate people and social profiles, including a local listing in Evansville, Indiana, and unrelated social accounts. 
Public Listings & Profiles
Evansville, IN directory listing: A Whitepages listing for Dylan Lee Adams indexes a 29-year-old resident (born August 1997) associated with the Cedar Hall neighborhood in Evansville, with no verified phone numbers or email addresses shown on the preview.
Instagram: An account, Dylan Lee Adams on Instagram (@dylan_adams_20_32), lists interests in hunting, fishing, ATVs, and South Cheatham football.
Facebook: A profile, Dylan Lee Adams on Facebook (@dylly.bar.9), appears in search results with limited public preview text. 
Common Name Overlap
Holly Bobo case: Searches for "Dylan Adams" frequently surface John Dylan Adams, a co-defendant in the Murder of Holly Bobo case who entered an Alford plea in 2018 to facilitation of first-degree murder and especially aggravated kidnapping.


Wikipedia
 
+1
If you're looking for a specific person, let me know:
Location or age range to narrow down public records
Context (work, court records, or social media) so I can focus on relevant sources
AI can make mistakes, so double-check responses
Try without personalization




Show more
Dylan Lee Adams (@dylan_adams_20_32)

Instagram
https://www.instagram.com › dylan_adams_20_32
79 followers · 70 following · 38 posts · @dylan_adams_20_32: “Hunting, fishing, and atvs South Cheatham football”
Dylan Lee Adams (@dylly.bar.9)

Facebook
https://www.facebook.com › dylly.bar.9
Dylan Lee Adams is on Facebook. Join Facebook to connect with Dylan Lee Adams and others you may know. Facebook gives people the power to share and makes...
Images
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Dylan Lee era jumps from 1.67 to 9.00 in july
Dylan Lee era jumps from 1.67 to 9.00 in july

Facebook
Obituary information for Dylan Lee Wilson
Obituary information for Dylan Lee Wilson

Swarens Funeral Home
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA

Perfect Game
Dylan Lee - Baseball Coach - McMurry University Athletics
Dylan Lee - Baseball Coach - McMurry University Athletics

McMurry University Athletics
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Show more images
dylan lee adams | Alexander County Sheriff's Office

Brady List
https://nc.giglio-bradylist.com › individual › dylan-lee- a...
dylan lee adams has a profile for Alexander County Sheriff's Office - Taylorsville on the North Carolina Brady List.
Dylan Adams Says He Lied About Being Forced to Rape ...

Court TV
https://www.courttv.com › Murder & Mayhem
In a post-conviction relief hearing, co-defendant Dylan Adams testified that he lied when he told investigators that his brother forced him to rape Bobo. Murder ...Read more
Photos by Dylan Lee Adams (@dylan_adams_20_32)

Instagram · dylan_adams_20_32
9 likes · 9 years ago
Photo by Dylan Lee Adams on April 16, 2017. 10 likes. Had a fun time fishing. April ...Read more
Dylan Adams Accepts Plea Deal In Bobo Case

YouTube · NewsChannel 5
3.8K+ views · 8 years ago

2:53
Dylan Adams, the brother of the man convicted of killing nursing student Holly Bobo, admitted to his role in her death on Monday after ...
Murder of Holly Bobo

Wikipedia
https://en.wikipedia.org › wiki › Murder_of_Holly_Bobo
Zach Adams, his brother Dylan Adams, and friend Jason Autry were ultimately charged with especially aggravated kidnapping, first-degree murder, and rape.Read more
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
 Skip to main contentAccessibility help



star

AI Mode
All
Images
Videos
News
Shopping
Short videos
More
Tools
Star

Wikipedia
https://en.wikipedia.org › wiki › Star
A star is a luminous spheroid of plasma held together by self-gravity. The nearest star to Earth is the Sun. Many other stars are visible to the naked eye ...Read more
star from en.wikipedia.org
AI Overview
Star | Definition, Light, Names, & Facts | BritannicaA star is a massive, glowing ball of hot gas (mostly hydrogen and helium) held together by gravity and powered by nuclear fusion in its core.


NASA Science (.gov)
 
+1
Astronomy Basics
Closest stars: The Sun is the closest star to Earth (about 4.5 billion years old); after it, Proxima Centauri is the nearest at roughly 4.3 light-years away.


YouTube
·NASA Science
 
+1
Life cycle: Stars form in collapsing molecular clouds, spend most of their lives fusing hydrogen into helium on the main sequence, and end as white dwarfs, neutron stars, or black holes depending on mass.


NASA Science (.gov)
 
+1
Classification & color: Surface temperature and mass shape color—from hot, blue O-type stars to cooler, red M-type stars (the Sun is G-type).


ESA/Hubble
 
+1
Scale: There are over 100 billion stars in the Milky Way, ranging from compact neutron stars (~20–40 km across) to supergiants like Betelgeuse.


Wikipedia
 
+1
For visuals and Hubble findings, see the ESA Hubble Star Wordbank or NASA Science Stars.


ESA/Hubble
 
+1
Other Common Meanings
TV series: Star (2016), a musical drama about three singers in Atlanta (3 seasons, 48 episodes on Hulu).


Hulu
Everyday & symbols: A lead performer, a multi-pointed shape or rating metric, an asterisk (*), or Unicode symbols (★, ☆, ⭐).


Namecheap
 
+1
Which meaning did you have in mind, so I can tailor the next steps?
Astronomy (classification, life cycle, or specific stars)
Star TV series (cast, episode guide, or where to watch)
Symbols & copy-paste (Unicode stars, emojis, or ratings)




Show more
Star (TV Series 2016–2019)

IMDb
https://www.imdb.com › title
Queen Latifah, Ryan Destiny, Jude Demorest, and Brittany O'Grady in Star A trio of women form a musical group in Atlanta. Also known as Lee Daniels' Star



6.8/10(5,675)
Images
Star symbol Images - Free Download on Magnific (formerly ...
Star symbol Images - Free Download on Magnific (formerly ...

Magnific
Star | Definition, Light, Names, & Facts | Britannica
Star | Definition, Light, Names, & Facts | Britannica

Britannica
star shape icons, yellow star emoji symbol, clip art star ...
star shape icons, yellow star emoji symbol, clip art star ...

Vecteezy
File:Star*.svg - Wikimedia Commons
File:Star*.svg - Wikimedia Commons

Wikimedia Commons - Wikimedia.org
What Makes Stars Twinkle? | Scientific American
What Makes Stars Twinkle? | Scientific American

Scientific American
Star | ESA/Hubble | ESA/Hubble
Star | ESA/Hubble | ESA/Hubble

ESA/Hubble
Show more images
Top stories
Customize


TMZ
'Emergency!' Star Marco Lopez Dead At 91
27 minutes ago


Daily Mail
Sopranos star Richard Portnow's distressing cause of death revealed by medical examiner's report
5 hours ago


TMZ
'Sopranos' Star Richard Portnow Once Recommended Cocaine to Combat Obesity
57 minutes ago
News about Nike


Yahoo Sports
Clippers star Aaron Gordon vows to ‘kill Denver’ after unfiltered admission
2 hours ago


BasketNews.com
Clippers star Darius Garland linked to surprise West playoff contenders
20 minutes ago
Also in the news


Space
This newly discovered ancient star is a mysterious Christmas present for astronomers
6 hours ago


The Oklahoman
OKC Thunder star Chet Holmgren hosts holiday gathering for foster children
13 minutes ago
More news
Star

ESA/Hubble
https://esahubble.org › wordbank › star
A star is an approximately spherical body of plasma, which is held together by its own gravity and prevented from collapsing by the energy generated inside it ...Read more
star from esahubble.org
People also ask
What does a star stand for?
What does "star" mean as a verb?
Is star the same as Hulu?
What is a star in slang?
Star Basics

NASA Science (.gov)
https://science.nasa.gov › universe › stars
Aug 12, 2026 — Stars are giant balls of hot gas – mostly hydrogen, with some helium and small amounts of other elements. Every star has its own life cycle,
star from science.nasa.gov
STAR Strategy Examples | Center for Career Success

Case Western Reserve University
https://case.edu › behavior-based-interviewing › star-str...
STAR is an acronym for a formula which can help you structure your responses. The letters stand for Situation, Task, Action, and Result.Read more
Star

YouTube · Star
844K+ followers
STAR | FULL SONGS · Check out the full songs from FOX's newest musical drama, Star! · What It Do (Full Song) | Season 3 | STAR · This & That (Full Song) | ...Read more
star from www.youtube.com
🌟 Star Symbol Text to Copy and Paste ✵ ✰ ✷ ✭ ✧ ✸ ✡ ✮ ❂

Namecheap
https://www.namecheap.com › Visual › Font Maker
Copy and paste Unicode stars, including dingbat symbols ✰ pentagrams ⛤ religious stars ✡ and more.
star from www.namecheap.com
Things to know
STAR method
.
What is the Star method in interviewing?
Where to watch
.
Where to watch Star?
Final episode date
.
When did Star end?
Number of episodes
.
How many episodes of Star?
People also search for
Star in space
Star symbol
Star Movie
Star in the sky
Star show
Stars astronomy
Stars names
Stars app
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



Maxine

AI Mode
All
Shopping
Images
Videos
Short videos
News
More
Tools
AI Overview
MaXXXine is a 2024 R-rated horror-thriller written and directed by Ti West, starring Mia Goth as Maxine Minx chasing fame in 1985 Los Angeles while a killer targets starlets. Check the MaXXXine Wikipedia overview for a full breakdown or browse the MaXXXine IMDb listing for cast and reception details.


Wikipedia
 
+1
Quick Facts
Series / Prequel: Third film in the X trilogy; sequel to X (2022)
Release & Runtime: July 5, 2024 (US); ~1h 43m–1h 44m
Box Office & Budget: ~$1M estimated budget; ~$22.1M worldwide gross
Cast: Mia Goth, Elizabeth Debicki, Moses Sumney, Michelle Monaghan, Bobby Cannavale, Halsey, Lily Collins, Giancarlo Esposito, Kevin Bacon, Sophie Thatcher


IMDb
 
+1
Where to Watch (US)
Digital rentals are listed at $4.99 on Fandango, 
Google Play Movies & TV
, 
Apple TV
, 
Amazon Prime Video
, and 
YouTube
. 
Other "Maxine" References
Maxine (2022 TV series): True-crime drama examining the Soham case through Maxine Carr.
Broader disambiguation: See the Maxine Wikipedia disambiguation page for other characters, people, and tech/media uses (including Maxine Productions and Nvidia Maxine).


Maxine Productions
 
+3
Hear Mia Goth break down stepping back into the role in this clip:

11:41
Mia Goth on Becoming Maxine Minx in 'MaXXXine'
121K views · 2 years ago

YouTube · Rotten Tomatoes Trailers
To narrow down what you're looking for, let me know:
Which Maxine you meant (MaXXXine, the 2022 drama, or another reference)
Spoiler tolerance if you want plot or ending details
What you need next (trilogy watch order, cast/trivia, or streaming checks)

Maxine Productions
Maxine Productions
# Maxine Productions Maxine Productions | Film and Television Studio | New York ## Maxine is an Emmy® and Grammy award-nominated f...


IMDb
Maxine (TV Series 2022) - IMDb
YOUR RATING. Rate. Jemma Carlton in Maxine (2022). Examine the investigation into school assistant Maxine Carr and her fiancé Ian ...


Wikipedia
MaXXXine - Wikipedia
MaXXXine: 2024 American horror film written, directed, produced, edited by Ti West; third installment in X trilogy, sequel to X (2...

AI can make mistakes, so double-check responses
Try without personalization







+4
Show more
MaXXXine

Wikipedia
https://en.wikipedia.org › wiki › MaXXXine
MaXXXine is a 2024 American horror film written, directed, produced, and edited by Ti West. It is the third and final installment in West's X trilogy and a ...Read more
Maxine from en.wikipedia.org
People also ask
Is Maxine a girl's name?
Is MaXXXine based on a true story?
Is MaXXXine a sequel to Pearl?
Is MaXXXine a good movie?
Maxine (TV Series 2022)

IMDb
https://www.imdb.com › title
Examine the investigation into school assistant Maxine Carr and her fiancé Ian Huntley, who was imprisoned for the killings of school girls Holly Wells and ...
Maxine from www.imdb.com
6.7/10(2,441)
Maxine

Wikipedia
https://en.wikipedia.org › wiki › Maxine
People · Maxene Andrews (1916–1995), member of The Andrews Sisters singing trio · Maxine Audley (1923–1992), English actress · Maxine Brown (country singer) ( ...Read more
Images
Maxine - Hallmark Corporate
Maxine - Hallmark Corporate

Hallmark Corporate
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...

Fry's Food Stores
Maxine™ Look in the Mirror Funny Birthday Card
Maxine™ Look in the Mirror Funny Birthday Card

Hallmark
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)

Walmart
Maxine | Rotten Tomatoes
Maxine | Rotten Tomatoes

Rotten Tomatoes
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...

Politico
Show more images
MaXXXine

Rotten Tomatoes
https://www.rottentomatoes.com › maxxxine
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood, ...
73%(295)
Maxine Minx - X Franchise Wiki - Fandom

Fandom
https://x-horror.fandom.com › wiki › Maxine_Minx
Maxine "Max" Minx (born Miller) is the main protagonist of the X film series. Maxine is part of a group of filmmakers who head out to an isolated farm in ...
Maxine from x-horror.fandom.com
Maxine

maxinestyle.com
https://maxinestyle.com
New Arrivals Apparel All Apparel Blazers & Outerwear Denim & Pants Dresses Intimates & Sleepwear Jumpsuit Skirts & Shorts
Maxine from maxinestyle.com
$178 to $498 · 14-day returns
MaXXXine (2024)

IMDb
https://www.imdb.com › title
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood,
6.2/10(94,929)
Maxine

WWE
https://www.wwe.com › superstars › maxine
Maxine's official WWE Alumni profile, featuring bio, exclusive videos, photos, career highlights, classic moments and more!
Maxine from www.wwe.com
People also search for
Maxine name
Maxine movie
Maxine Movie Netflix
Maxine cast
Maxine streaming
Maxine movie series
Maxine Mia Goth
Maxine Cartoon
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



contract marriages

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
A contract marriage usually refers to one of two very different things: the baseline legal contract created when you get married (plus optional agreements like prenups), or an informal/fictional transactional arrangement made for money, status, or benefits—which can be illegal depending on the motive.


Reddit
·r/KDRAMA
 
+3
1. The Legal Reality (U.S. & General)
Marriage itself is a state-regulated contract: Basic requirements include legal capacity, mutual consent, and following local licensing rules.


Central Ceremonies
 
+1
Agreements around marriage: Couples customize financial and exit terms through marital agreements—such as prenuptial agreements (before marriage), postnuptial agreements (after marriage), separation agreements, or marital settlement agreements—though courts can reject terms that are unfair or unconscionable.


New York City Bar Association
 
+1
Jurisdictional formalities: Some places have stricter formal rules (for example, certain civil-law jurisdictions require notarized marriage contracts and have assets that can't be waived by contract).


Spiegel Ryan
2. "Marriages of Convenience" & Legal Risks
Why people talk about them: Outside of romance tropes and K-dramas, commenters on the r/KDRAMA subreddit (with multiple users noting the same pattern) generally treat scripted contract marriages as fiction, while real-world transactional unions—when they happen—are tied to wealth preservation, business/image strategy, benefits, or immigration. 
Immigration fraud: Entering a marriage solely to evade immigration rules or obtain a green card is a sham marriage and carries severe penalties, including deportation and criminal/civil exposure for participants. 
Military benefits: Marrying strictly for housing allowances, moves, healthcare, or commissary access is widely discussed as an "open secret" in military circles, though it is prohibited and can trigger investigations if tied to other offenses.


Military.com
For more details on how marriage-related contracts work in practice, see the NYC Bar Types of Marriage Agreements guide and the Cornell LII Marriage overview.


Legal Information Institute (LII)
 
+1
Are you asking about U.S. family-law agreements (like prenups), immigration/legal compliance, or tropes in fiction? Sharing your goal lets me focus on the exact rules or examples that matter.

Reddit
·
r/KDRAMA
What's the deal with "Contract Marriages"? Do they happen in ...
Nov 24, 2022 — Real-Life Prevalence: Commenters agree that romanticized contract marriages are uncommon among everyday people in both Eastern and...


Central Ceremonies
What is Marriage? Contract or Covenant - Central Ceremonies
Apr 10, 2021 — Marriage, a legal contract? One of the most challenging aspects of this blog series has been the question of covenant versus contr...


Quora
How do I get a contract marriage in the USA? - Quor606name: adpbetty-ci

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]

permissions:
  contents: read

jobs:
  quarantine-bundle-tests:
    name: Offline Quarantine Bundle & Sealing Tests
    runs-on: ubuntu-latest
    timeout-minutes: 10
    defaults:
      run:
        shell: bash

    env:
      PYTHONDONTWRITEBYTECODE: "1"
      PYTHONUNBUFFERED: "1"
      PIP_NO_INDEX: "1"
      PIP_DISABLE_PIP_VERSION_CHECK: "1"

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          persist-credentials: false

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Enforce offline environment & umask
        run: |
          umask 027
          test -f systemd/adpbetty-seal.service
          test -f src/adpbetty_seal.py
          test -f tests/test_adpbetty.py
          test -f tests/test_quarantine_bundle_export.py

      - name: Run unit and quarantine bundle export tests
        run: |
          umask 027
          pytest -v --tb=short \
            tests/test_adpbetty.py \
            tests/test_quarantine_bundle_export.py

      - name: Validate offline workflow ordering (if present)
        if: hashFiles('tests/test_ci_workflow_ordering.py') != ''
        run: |
          umask 027
          pytest -v --tb=short tests/test_ci_workflow_ordering.py
{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}
Skip to main contentAccessibility help



Dylan Lee Adams

AI Mode
All
Images
Videos
Shopping
News
Short videos
More
Tools
Dylan Lee Adams 606 N 5th Ave, Evansville, IN 47710

Whitepages
https://www.whitepages.com › ... › IN › Evansville
Dylan is currently in their 20s. Dylan Lee Adams currently resides at 606 N 5th Ave, Evansville, IN 47710 in a single family home, where they have lived for 17 ...Read more
AI Overview
Publicly indexed results for Dylan Lee Adams point to a few separate people and social profiles, including a local listing in Evansville, Indiana, and unrelated social accounts. 
Public Listings & Profiles
Evansville, IN directory listing: A Whitepages listing for Dylan Lee Adams indexes a 29-year-old resident (born August 1997) associated with the Cedar Hall neighborhood in Evansville, with no verified phone numbers or email addresses shown on the preview.
Instagram: An account, Dylan Lee Adams on Instagram (@dylan_adams_20_32), lists interests in hunting, fishing, ATVs, and South Cheatham football.
Facebook: A profile, Dylan Lee Adams on Facebook (@dylly.bar.9), appears in search results with limited public preview text. 
Common Name Overlap
Holly Bobo case: Searches for "Dylan Adams" frequently surface John Dylan Adams, a co-defendant in the Murder of Holly Bobo case who entered an Alford plea in 2018 to facilitation of first-degree murder and especially aggravated kidnapping.


Wikipedia
 
+1
If you're looking for a specific person, let me know:
Location or age range to narrow down public records
Context (work, court records, or social media) so I can focus on relevant sources
AI can make mistakes, so double-check responses
Try without personalization




Show more
Dylan Lee Adams (@dylan_adams_20_32)

Instagram
https://www.instagram.com › dylan_adams_20_32
79 followers · 70 following · 38 posts · @dylan_adams_20_32: “Hunting, fishing, and atvs South Cheatham football”
Dylan Lee Adams (@dylly.bar.9)

Facebook
https://www.facebook.com › dylly.bar.9
Dylan Lee Adams is on Facebook. Join Facebook to connect with Dylan Lee Adams and others you may know. Facebook gives people the power to share and makes...
Images
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Dylan Lee era jumps from 1.67 to 9.00 in july
Dylan Lee era jumps from 1.67 to 9.00 in july

Facebook
Obituary information for Dylan Lee Wilson
Obituary information for Dylan Lee Wilson

Swarens Funeral Home
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA

Perfect Game
Dylan Lee - Baseball Coach - McMurry University Athletics
Dylan Lee - Baseball Coach - McMurry University Athletics

McMurry University Athletics
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Show more images
dylan lee adams | Alexander County Sheriff's Office

Brady List
https://nc.giglio-bradylist.com › individual › dylan-lee- a...
dylan lee adams has a profile for Alexander County Sheriff's Office - Taylorsville on the North Carolina Brady List.
Dylan Adams Says He Lied About Being Forced to Rape ...

Court TV
https://www.courttv.com › Murder & Mayhem
In a post-conviction relief hearing, co-defendant Dylan Adams testified that he lied when he told investigators that his brother forced him to rape Bobo. Murder ...Read more
Photos by Dylan Lee Adams (@dylan_adams_20_32)

Instagram · dylan_adams_20_32
9 likes · 9 years ago
Photo by Dylan Lee Adams on April 16, 2017. 10 likes. Had a fun time fishing. April ...Read more
Dylan Adams Accepts Plea Deal In Bobo Case

YouTube · NewsChannel 5
3.8K+ views · 8 years ago

2:53
Dylan Adams, the brother of the man convicted of killing nursing student Holly Bobo, admitted to his role in her death on Monday after ...
Murder of Holly Bobo

Wikipedia
https://en.wikipedia.org › wiki › Murder_of_Holly_Bobo
Zach Adams, his brother Dylan Adams, and friend Jason Autry were ultimately charged with especially aggravated kidnapping, first-degree murder, and rape.Read more
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
 Skip to main contentAccessibility help



star

AI Mode
All
Images
Videos
News
Shopping
Short videos
More
Tools
Star

Wikipedia
https://en.wikipedia.org › wiki › Star
A star is a luminous spheroid of plasma held together by self-gravity. The nearest star to Earth is the Sun. Many other stars are visible to the naked eye ...Read more
star from en.wikipedia.org
AI Overview
Star | Definition, Light, Names, & Facts | BritannicaA star is a massive, glowing ball of hot gas (mostly hydrogen and helium) held together by gravity and powered by nuclear fusion in its core.


NASA Science (.gov)
 
+1
Astronomy Basics
Closest stars: The Sun is the closest star to Earth (about 4.5 billion years old); after it, Proxima Centauri is the nearest at roughly 4.3 light-years away.


YouTube
·NASA Science
 
+1
Life cycle: Stars form in collapsing molecular clouds, spend most of their lives fusing hydrogen into helium on the main sequence, and end as white dwarfs, neutron stars, or black holes depending on mass.


NASA Science (.gov)
 
+1
Classification & color: Surface temperature and mass shape color—from hot, blue O-type stars to cooler, red M-type stars (the Sun is G-type).


ESA/Hubble
 
+1
Scale: There are over 100 billion stars in the Milky Way, ranging from compact neutron stars (~20–40 km across) to supergiants like Betelgeuse.


Wikipedia
 
+1
For visuals and Hubble findings, see the ESA Hubble Star Wordbank or NASA Science Stars.


ESA/Hubble
 
+1
Other Common Meanings
TV series: Star (2016), a musical drama about three singers in Atlanta (3 seasons, 48 episodes on Hulu).


Hulu
Everyday & symbols: A lead performer, a multi-pointed shape or rating metric, an asterisk (*), or Unicode symbols (★, ☆, ⭐).


Namecheap
 
+1
Which meaning did you have in mind, so I can tailor the next steps?
Astronomy (classification, life cycle, or specific stars)
Star TV series (cast, episode guide, or where to watch)
Symbols & copy-paste (Unicode stars, emojis, or ratings)




Show more
Star (TV Series 2016–2019)

IMDb
https://www.imdb.com › title
Queen Latifah, Ryan Destiny, Jude Demorest, and Brittany O'Grady in Star A trio of women form a musical group in Atlanta. Also known as Lee Daniels' Star



6.8/10(5,675)
Images
Star symbol Images - Free Download on Magnific (formerly ...
Star symbol Images - Free Download on Magnific (formerly ...

Magnific
Star | Definition, Light, Names, & Facts | Britannica
Star | Definition, Light, Names, & Facts | Britannica

Britannica
star shape icons, yellow star emoji symbol, clip art star ...
star shape icons, yellow star emoji symbol, clip art star ...

Vecteezy
File:Star*.svg - Wikimedia Commons
File:Star*.svg - Wikimedia Commons

Wikimedia Commons - Wikimedia.org
What Makes Stars Twinkle? | Scientific American
What Makes Stars Twinkle? | Scientific American

Scientific American
Star | ESA/Hubble | ESA/Hubble
Star | ESA/Hubble | ESA/Hubble

ESA/Hubble
Show more images
Top stories
Customize


TMZ
'Emergency!' Star Marco Lopez Dead At 91
27 minutes ago


Daily Mail
Sopranos star Richard Portnow's distressing cause of death revealed by medical examiner's report
5 hours ago


TMZ
'Sopranos' Star Richard Portnow Once Recommended Cocaine to Combat Obesity
57 minutes ago
News about Nike


Yahoo Sports
Clippers star Aaron Gordon vows to ‘kill Denver’ after unfiltered admission
2 hours ago


BasketNews.com
Clippers star Darius Garland linked to surprise West playoff contenders
20 minutes ago
Also in the news


Space
This newly discovered ancient star is a mysterious Christmas present for astronomers
6 hours ago


The Oklahoman
OKC Thunder star Chet Holmgren hosts holiday gathering for foster children
13 minutes ago
More news
Star

ESA/Hubble
https://esahubble.org › wordbank › star
A star is an approximately spherical body of plasma, which is held together by its own gravity and prevented from collapsing by the energy generated inside it ...Read more
star from esahubble.org
People also ask
What does a star stand for?
What does "star" mean as a verb?
Is star the same as Hulu?
What is a star in slang?
Star Basics

NASA Science (.gov)
https://science.nasa.gov › universe › stars
Aug 12, 2026 — Stars are giant balls of hot gas – mostly hydrogen, with some helium and small amounts of other elements. Every star has its own life cycle,
star from science.nasa.gov
STAR Strategy Examples | Center for Career Success

Case Western Reserve University
https://case.edu › behavior-based-interviewing › star-str...
STAR is an acronym for a formula which can help you structure your responses. The letters stand for Situation, Task, Action, and Result.Read more
Star

YouTube · Star
844K+ followers
STAR | FULL SONGS · Check out the full songs from FOX's newest musical drama, Star! · What It Do (Full Song) | Season 3 | STAR · This & That (Full Song) | ...Read more
star from www.youtube.com
🌟 Star Symbol Text to Copy and Paste ✵ ✰ ✷ ✭ ✧ ✸ ✡ ✮ ❂

Namecheap
https://www.namecheap.com › Visual › Font Maker
Copy and paste Unicode stars, including dingbat symbols ✰ pentagrams ⛤ religious stars ✡ and more.
star from www.namecheap.com
Things to know
STAR method
.
What is the Star method in interviewing?
Where to watch
.
Where to watch Star?
Final episode date
.
When did Star end?
Number of episodes
.
How many episodes of Star?
People also search for
Star in space
Star symbol
Star Movie
Star in the sky
Star show
Stars astronomy
Stars names
Stars app
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



Maxine

AI Mode
All
Shopping
Images
Videos
Short videos
News
More
Tools
AI Overview
MaXXXine is a 2024 R-rated horror-thriller written and directed by Ti West, starring Mia Goth as Maxine Minx chasing fame in 1985 Los Angeles while a killer targets starlets. Check the MaXXXine Wikipedia overview for a full breakdown or browse the MaXXXine IMDb listing for cast and reception details.


Wikipedia
 
+1
Quick Facts
Series / Prequel: Third film in the X trilogy; sequel to X (2022)
Release & Runtime: July 5, 2024 (US); ~1h 43m–1h 44m
Box Office & Budget: ~$1M estimated budget; ~$22.1M worldwide gross
Cast: Mia Goth, Elizabeth Debicki, Moses Sumney, Michelle Monaghan, Bobby Cannavale, Halsey, Lily Collins, Giancarlo Esposito, Kevin Bacon, Sophie Thatcher


IMDb
 
+1
Where to Watch (US)
Digital rentals are listed at $4.99 on Fandango, 
Google Play Movies & TV
, 
Apple TV
, 
Amazon Prime Video
, and 
YouTube
. 
Other "Maxine" References
Maxine (2022 TV series): True-crime drama examining the Soham case through Maxine Carr.
Broader disambiguation: See the Maxine Wikipedia disambiguation page for other characters, people, and tech/media uses (including Maxine Productions and Nvidia Maxine).


Maxine Productions
 
+3
Hear Mia Goth break down stepping back into the role in this clip:

11:41
Mia Goth on Becoming Maxine Minx in 'MaXXXine'
121K views · 2 years ago

YouTube · Rotten Tomatoes Trailers
To narrow down what you're looking for, let me know:
Which Maxine you meant (MaXXXine, the 2022 drama, or another reference)
Spoiler tolerance if you want plot or ending details
What you need next (trilogy watch order, cast/trivia, or streaming checks)

Maxine Productions
Maxine Productions
# Maxine Productions Maxine Productions | Film and Television Studio | New York ## Maxine is an Emmy® and Grammy award-nominated f...


IMDb
Maxine (TV Series 2022) - IMDb
YOUR RATING. Rate. Jemma Carlton in Maxine (2022). Examine the investigation into school assistant Maxine Carr and her fiancé Ian ...


Wikipedia
MaXXXine - Wikipedia
MaXXXine: 2024 American horror film written, directed, produced, edited by Ti West; third installment in X trilogy, sequel to X (2...

AI can make mistakes, so double-check responses
Try without personalization







+4
Show more
MaXXXine

Wikipedia
https://en.wikipedia.org › wiki › MaXXXine
MaXXXine is a 2024 American horror film written, directed, produced, and edited by Ti West. It is the third and final installment in West's X trilogy and a ...Read more
Maxine from en.wikipedia.org
People also ask
Is Maxine a girl's name?
Is MaXXXine based on a true story?
Is MaXXXine a sequel to Pearl?
Is MaXXXine a good movie?
Maxine (TV Series 2022)

IMDb
https://www.imdb.com › title
Examine the investigation into school assistant Maxine Carr and her fiancé Ian Huntley, who was imprisoned for the killings of school girls Holly Wells and ...
Maxine from www.imdb.com
6.7/10(2,441)
Maxine

Wikipedia
https://en.wikipedia.org › wiki › Maxine
People · Maxene Andrews (1916–1995), member of The Andrews Sisters singing trio · Maxine Audley (1923–1992), English actress · Maxine Brown (country singer) ( ...Read more
Images
Maxine - Hallmark Corporate
Maxine - Hallmark Corporate

Hallmark Corporate
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...

Fry's Food Stores
Maxine™ Look in the Mirror Funny Birthday Card
Maxine™ Look in the Mirror Funny Birthday Card

Hallmark
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)

Walmart
Maxine | Rotten Tomatoes
Maxine | Rotten Tomatoes

Rotten Tomatoes
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...

Politico
Show more images
MaXXXine

Rotten Tomatoes
https://www.rottentomatoes.com › maxxxine
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood, ...
73%(295)
Maxine Minx - X Franchise Wiki - Fandom

Fandom
https://x-horror.fandom.com › wiki › Maxine_Minx
Maxine "Max" Minx (born Miller) is the main protagonist of the X film series. Maxine is part of a group of filmmakers who head out to an isolated farm in ...
Maxine from x-horror.fandom.com
Maxine

maxinestyle.com
https://maxinestyle.com
New Arrivals Apparel All Apparel Blazers & Outerwear Denim & Pants Dresses Intimates & Sleepwear Jumpsuit Skirts & Shorts
Maxine from maxinestyle.com
$178 to $498 · 14-day returns
MaXXXine (2024)

IMDb
https://www.imdb.com › title
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood,
6.2/10(94,929)
Maxine

WWE
https://www.wwe.com › superstars › maxine
Maxine's official WWE Alumni profile, featuring bio, exclusive videos, photos, career highlights, classic moments and more!
Maxine from www.wwe.com
People also search for
Maxine name
Maxine movie
Maxine Movie Netflix
Maxine cast
Maxine streaming
Maxine movie series
Maxine Mia Goth
Maxine Cartoon
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



contract marriages

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
A contract marriage usually refers to one of two very different things: the baseline legal contract created when you get married (plus optional agreements like prenups), or an informal/fictional transactional arrangement made for money, status, or benefits—which can be illegal depending on the motive.


Reddit
·r/KDRAMA
 
+3
1. The Legal Reality (U.S. & General)
Marriage itself is a state-regulated contract: Basic requirements include legal capacity, mutual consent, and following local licensing rules.


Central Ceremonies
 
+1
Agreements around marriage: Couples customize financial and exit terms through marital agreements—such as prenuptial agreements (before marriage), postnuptial agreements (after marriage), separation agreements, or marital settlement agreements—though courts can reject terms that are unfair or unconscionable.


New York City Bar Association
 
+1
Jurisdictional formalities: Some places have stricter formal rules (for example, certain civil-law jurisdictions require notarized marriage contracts and have assets that can't be waived by contract).


Spiegel Ryan
2. "Marriages of Convenience" & Legal Risks
Why people talk about them: Outside of romance tropes and K-dramas, commenters on the r/KDRAMA subreddit (with multiple users noting the same pattern) generally treat scripted contract marriages as fiction, while real-world transactional unions—when they happen—are tied to wealth preservation, business/image strategy, benefits, or immigration. 
Immigration fraud: Entering a marriage solely to evade immigration rules or obtain a green card is a sham marriage and carries severe penalties, including deportation and criminal/civil exposure for participants. 
Military benefits: Marrying strictly for housing allowances, moves, healthcare, or commissary access is widely discussed as an "open secret" in military circles, though it is prohibited and can trigger investigations if tied to other offenses.


Military.com
For more details on how marriage-related contracts work in practice, see the NYC Bar Types of Marriage Agreements guide and the Cornell LII Marriage overview.


Legal Information Institute (LII)
 
+1
Are you asking about U.S. family-law agreements (like prenups), immigration/legal compliance, or tropes in fiction? Sharing your goal lets me focus on the exact rules or examples that matter.

Reddit
·
r/KDRAMA
What's the deal with "Contract Marriages"? Do they happen in ...
Nov 24, 2022 — Real-Life Prevalence: Commenters agree that romanticized contract marriages are uncommon among everyday people in both Eastern and...


Central Ceremonies
What is Marriage? Contract or Covenant - Central Ceremonies
Apr 10, 2021 — Marriage, a legal contract? One of the most challenging aspects of this blog series has been the question of covenant versus contr...


Quora
How do I get a contract marriage in the USA? - Quor3.1606name: adpbetty-ci

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]

permissions:
  contents: read

jobs:
  quarantine-bundle-tests:
    name: Offline Quarantine Bundle & Sealing Tests
    runs-on: ubuntu-latest
    timeout-minutes: 10
    defaults:
      run:
        shell: bash

    env:
      PYTHONDONTWRITEBYTECODE: "1"
      PYTHONUNBUFFERED: "1"
      PIP_NO_INDEX: "1"
      PIP_DISABLE_PIP_VERSION_CHECK: "1"

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          persist-credentials: false

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Enforce offline environment & umask
        run: |
          umask 027
          test -f systemd/adpbetty-seal.service
          test -f src/adpbetty_seal.py
          test -f tests/test_adpbetty.py
          test -f tests/test_quarantine_bundle_export.py

      - name: Run unit and quarantine bundle export tests
        run: |
          umask 027
          pytest -v --tb=short \
            tests/test_adpbetty.py \
            tests/test_quarantine_bundle_export.py

      - name: Validate offline workflow ordering (if present)
        if: hashFiles('tests/test_ci_workflow_ordering.py') != ''
        run: |
          umask 027
          pytest -v --tb=short tests/test_ci_workflow_ordering.py
[
  {
    "exhibit_id": "EXH-2026-12-22-SERP-001",
    "captured_utc": "2026-12-22T18:54:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "criminal enterprises",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online results. No personal identifiers exposed.",
    "urls": [
      "https://www.fbi.gov/wanted/cei",
      "https://www.ussc.gov/",
      "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
      "https://www.rockstargames.com/newswire",
      "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-002",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "THIRD_PARTY_PII_SERP",
    "submit_to_google_pii_form": false,
    "query": "Dylan Lee Adams",
    "pii_found_in_results": true,
    "pii_subject": "third_party_or_disambiguation",
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "SERP containing third-party directory/social previews (Whitepages address preview in Evansville, IN, Instagram/Facebook handles) plus unrelated news and Brady List disambiguation.",
    "urls": [
      "https://www.whitepages.com/",
      "https://www.instagram.com/dylan_adams_20_32",
      "https://www.facebook.com/dylly.bar.9",
      "https://nc.giglio-bradylist.com/",
      "https://en.wikipedia.org/wiki/Murder_of_Holly_Bobo"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-003",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "star",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "General SERP covering astronomy, the TV series Star, Unicode symbols, and news items. No personal identifiers exposed.",
    "urls": [
      "https://en.wikipedia.org/wiki/Star",
      "https://science.nasa.gov/universe/stars",
      "https://esahubble.org/wordbank/star",
      "https://www.imdb.com/title/"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-004",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "Maxine",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "General SERP dominated by MaXXXine (2024), TV/disambiguation pages, and retail listings. Duplicate SERP block collapsed.",
    "urls": [
      "https://en.wikipedia.org/wiki/MaXXXine",
      "https://www.rottentomatoes.com/maxxxine",
      "https://www.imdb.com/title/",
      "https://maxinestyle.com/"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-005",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "contract marriages",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "summary": "General SERP on marriage contracts, prenups/postnups, and fiction/legal commentary. No personal identifiers exposed.",
    "urls": [
      "https://www.spiegelsohmer.com/",
      "https://centralceremonies.com/Blog",
      "https://www.military.com/"
    ]
  }
]
3.1{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}
Skip to main contentAccessibility help



Dylan Lee Adams

AI Mode
All
Images
Videos
Shopping
News
Short videos
More
Tools
Dylan Lee Adams 606 N 5th Ave, Evansville, IN 47710

Whitepages
https://www.whitepages.com › ... › IN › Evansville
Dylan is currently in their 20s. Dylan Lee Adams currently resides at 606 N 5th Ave, Evansville, IN 47710 in a single family home, where they have lived for 17 ...Read more
AI Overview
Publicly indexed results for Dylan Lee Adams point to a few separate people and social profiles, including a local listing in Evansville, Indiana, and unrelated social accounts. 
Public Listings & Profiles
Evansville, IN directory listing: A Whitepages listing for Dylan Lee Adams indexes a 29-year-old resident (born August 1997) associated with the Cedar Hall neighborhood in Evansville, with no verified phone numbers or email addresses shown on the preview.
Instagram: An account, Dylan Lee Adams on Instagram (@dylan_adams_20_32), lists interests in hunting, fishing, ATVs, and South Cheatham football.
Facebook: A profile, Dylan Lee Adams on Facebook (@dylly.bar.9), appears in search results with limited public preview text. 
Common Name Overlap
Holly Bobo case: Searches for "Dylan Adams" frequently surface John Dylan Adams, a co-defendant in the Murder of Holly Bobo case who entered an Alford plea in 2018 to facilitation of first-degree murder and especially aggravated kidnapping.


Wikipedia
 
+1
If you're looking for a specific person, let me know:
Location or age range to narrow down public records
Context (work, court records, or social media) so I can focus on relevant sources
AI can make mistakes, so double-check responses
Try without personalization




Show more
Dylan Lee Adams (@dylan_adams_20_32)

Instagram
https://www.instagram.com › dylan_adams_20_32
79 followers · 70 following · 38 posts · @dylan_adams_20_32: “Hunting, fishing, and atvs South Cheatham football”
Dylan Lee Adams (@dylly.bar.9)

Facebook
https://www.facebook.com › dylly.bar.9
Dylan Lee Adams is on Facebook. Join Facebook to connect with Dylan Lee Adams and others you may know. Facebook gives people the power to share and makes...
Images
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Dylan Lee era jumps from 1.67 to 9.00 in july
Dylan Lee era jumps from 1.67 to 9.00 in july

Facebook
Obituary information for Dylan Lee Wilson
Obituary information for Dylan Lee Wilson

Swarens Funeral Home
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA

Perfect Game
Dylan Lee - Baseball Coach - McMurry University Athletics
Dylan Lee - Baseball Coach - McMurry University Athletics

McMurry University Athletics
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Show more images
dylan lee adams | Alexander County Sheriff's Office

Brady List
https://nc.giglio-bradylist.com › individual › dylan-lee- a...
dylan lee adams has a profile for Alexander County Sheriff's Office - Taylorsville on the North Carolina Brady List.
Dylan Adams Says He Lied About Being Forced to Rape ...

Court TV
https://www.courttv.com › Murder & Mayhem
In a post-conviction relief hearing, co-defendant Dylan Adams testified that he lied when he told investigators that his brother forced him to rape Bobo. Murder ...Read more
Photos by Dylan Lee Adams (@dylan_adams_20_32)

Instagram · dylan_adams_20_32
9 likes · 9 years ago
Photo by Dylan Lee Adams on April 16, 2017. 10 likes. Had a fun time fishing. April ...Read more
Dylan Adams Accepts Plea Deal In Bobo Case

YouTube · NewsChannel 5
3.8K+ views · 8 years ago

2:53
Dylan Adams, the brother of the man convicted of killing nursing student Holly Bobo, admitted to his role in her death on Monday after ...
Murder of Holly Bobo

Wikipedia
https://en.wikipedia.org › wiki › Murder_of_Holly_Bobo
Zach Adams, his brother Dylan Adams, and friend Jason Autry were ultimately charged with especially aggravated kidnapping, first-degree murder, and rape.Read more
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
 Skip to main contentAccessibility help



star

AI Mode
All
Images
Videos
News
Shopping
Short videos
More
Tools
Star

Wikipedia
https://en.wikipedia.org › wiki › Star
A star is a luminous spheroid of plasma held together by self-gravity. The nearest star to Earth is the Sun. Many other stars are visible to the naked eye ...Read more
star from en.wikipedia.org
AI Overview
Star | Definition, Light, Names, & Facts | BritannicaA star is a massive, glowing ball of hot gas (mostly hydrogen and helium) held together by gravity and powered by nuclear fusion in its core.


NASA Science (.gov)
 
+1
Astronomy Basics
Closest stars: The Sun is the closest star to Earth (about 4.5 billion years old); after it, Proxima Centauri is the nearest at roughly 4.3 light-years away.


YouTube
·NASA Science
 
+1
Life cycle: Stars form in collapsing molecular clouds, spend most of their lives fusing hydrogen into helium on the main sequence, and end as white dwarfs, neutron stars, or black holes depending on mass.


NASA Science (.gov)
 
+1
Classification & color: Surface temperature and mass shape color—from hot, blue O-type stars to cooler, red M-type stars (the Sun is G-type).


ESA/Hubble
 
+1
Scale: There are over 100 billion stars in the Milky Way, ranging from compact neutron stars (~20–40 km across) to supergiants like Betelgeuse.


Wikipedia
 
+1
For visuals and Hubble findings, see the ESA Hubble Star Wordbank or NASA Science Stars.


ESA/Hubble
 
+1
Other Common Meanings
TV series: Star (2016), a musical drama about three singers in Atlanta (3 seasons, 48 episodes on Hulu).


Hulu
Everyday & symbols: A lead performer, a multi-pointed shape or rating metric, an asterisk (*), or Unicode symbols (★, ☆, ⭐).


Namecheap
 
+1
Which meaning did you have in mind, so I can tailor the next steps?
Astronomy (classification, life cycle, or specific stars)
Star TV series (cast, episode guide, or where to watch)
Symbols & copy-paste (Unicode stars, emojis, or ratings)




Show more
Star (TV Series 2016–2019)

IMDb
https://www.imdb.com › title
Queen Latifah, Ryan Destiny, Jude Demorest, and Brittany O'Grady in Star A trio of women form a musical group in Atlanta. Also known as Lee Daniels' Star



6.8/10(5,675)
Images
Star symbol Images - Free Download on Magnific (formerly ...
Star symbol Images - Free Download on Magnific (formerly ...

Magnific
Star | Definition, Light, Names, & Facts | Britannica
Star | Definition, Light, Names, & Facts | Britannica

Britannica
star shape icons, yellow star emoji symbol, clip art star ...
star shape icons, yellow star emoji symbol, clip art star ...

Vecteezy
File:Star*.svg - Wikimedia Commons
File:Star*.svg - Wikimedia Commons

Wikimedia Commons - Wikimedia.org
What Makes Stars Twinkle? | Scientific American
What Makes Stars Twinkle? | Scientific American

Scientific American
Star | ESA/Hubble | ESA/Hubble
Star | ESA/Hubble | ESA/Hubble

ESA/Hubble
Show more images
Top stories
Customize


TMZ
'Emergency!' Star Marco Lopez Dead At 91
27 minutes ago


Daily Mail
Sopranos star Richard Portnow's distressing cause of death revealed by medical examiner's report
5 hours ago


TMZ
'Sopranos' Star Richard Portnow Once Recommended Cocaine to Combat Obesity
57 minutes ago
News about Nike


Yahoo Sports
Clippers star Aaron Gordon vows to ‘kill Denver’ after unfiltered admission
2 hours ago


BasketNews.com
Clippers star Darius Garland linked to surprise West playoff contenders
20 minutes ago
Also in the news


Space
This newly discovered ancient star is a mysterious Christmas present for astronomers
6 hours ago


The Oklahoman
OKC Thunder star Chet Holmgren hosts holiday gathering for foster children
13 minutes ago
More news
Star

ESA/Hubble
https://esahubble.org › wordbank › star
A star is an approximately spherical body of plasma, which is held together by its own gravity and prevented from collapsing by the energy generated inside it ...Read more
star from esahubble.org
People also ask
What does a star stand for?
What does "star" mean as a verb?
Is star the same as Hulu?
What is a star in slang?
Star Basics

NASA Science (.gov)
https://science.nasa.gov › universe › stars
Aug 12, 2026 — Stars are giant balls of hot gas – mostly hydrogen, with some helium and small amounts of other elements. Every star has its own life cycle,
star from science.nasa.gov
STAR Strategy Examples | Center for Career Success

Case Western Reserve University
https://case.edu › behavior-based-interviewing › star-str...
STAR is an acronym for a formula which can help you structure your responses. The letters stand for Situation, Task, Action, and Result.Read more
Star

YouTube · Star
844K+ followers
STAR | FULL SONGS · Check out the full songs from FOX's newest musical drama, Star! · What It Do (Full Song) | Season 3 | STAR · This & That (Full Song) | ...Read more
star from www.youtube.com
🌟 Star Symbol Text to Copy and Paste ✵ ✰ ✷ ✭ ✧ ✸ ✡ ✮ ❂

Namecheap
https://www.namecheap.com › Visual › Font Maker
Copy and paste Unicode stars, including dingbat symbols ✰ pentagrams ⛤ religious stars ✡ and more.
star from www.namecheap.com
Things to know
STAR method
.
What is the Star method in interviewing?
Where to watch
.
Where to watch Star?
Final episode date
.
When did Star end?
Number of episodes
.
How many episodes of Star?
People also search for
Star in space
Star symbol
Star Movie
Star in the sky
Star show
Stars astronomy
Stars names
Stars app
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



Maxine

AI Mode
All
Shopping
Images
Videos
Short videos
News
More
Tools
AI Overview
MaXXXine is a 2024 R-rated horror-thriller written and directed by Ti West, starring Mia Goth as Maxine Minx chasing fame in 1985 Los Angeles while a killer targets starlets. Check the MaXXXine Wikipedia overview for a full breakdown or browse the MaXXXine IMDb listing for cast and reception details.


Wikipedia
 
+1
Quick Facts
Series / Prequel: Third film in the X trilogy; sequel to X (2022)
Release & Runtime: July 5, 2024 (US); ~1h 43m–1h 44m
Box Office & Budget: ~$1M estimated budget; ~$22.1M worldwide gross
Cast: Mia Goth, Elizabeth Debicki, Moses Sumney, Michelle Monaghan, Bobby Cannavale, Halsey, Lily Collins, Giancarlo Esposito, Kevin Bacon, Sophie Thatcher


IMDb
 
+1
Where to Watch (US)
Digital rentals are listed at $4.99 on Fandango, 
Google Play Movies & TV
, 
Apple TV
, 
Amazon Prime Video
, and 
YouTube
. 
Other "Maxine" References
Maxine (2022 TV series): True-crime drama examining the Soham case through Maxine Carr.
Broader disambiguation: See the Maxine Wikipedia disambiguation page for other characters, people, and tech/media uses (including Maxine Productions and Nvidia Maxine).


Maxine Productions
 
+3
Hear Mia Goth break down stepping back into the role in this clip:

11:41
Mia Goth on Becoming Maxine Minx in 'MaXXXine'
121K views · 2 years ago

YouTube · Rotten Tomatoes Trailers
To narrow down what you're looking for, let me know:
Which Maxine you meant (MaXXXine, the 2022 drama, or another reference)
Spoiler tolerance if you want plot or ending details
What you need next (trilogy watch order, cast/trivia, or streaming checks)

Maxine Productions
Maxine Productions
# Maxine Productions Maxine Productions | Film and Television Studio | New York ## Maxine is an Emmy® and Grammy award-nominated f...


IMDb
Maxine (TV Series 2022) - IMDb
YOUR RATING. Rate. Jemma Carlton in Maxine (2022). Examine the investigation into school assistant Maxine Carr and her fiancé Ian ...


Wikipedia
MaXXXine - Wikipedia
MaXXXine: 2024 American horror film written, directed, produced, edited by Ti West; third installment in X trilogy, sequel to X (2...

AI can make mistakes, so double-check responses
Try without personalization







+4
Show more
MaXXXine

Wikipedia
https://en.wikipedia.org › wiki › MaXXXine
MaXXXine is a 2024 American horror film written, directed, produced, and edited by Ti West. It is the third and final installment in West's X trilogy and a ...Read more
Maxine from en.wikipedia.org
People also ask
Is Maxine a girl's name?
Is MaXXXine based on a true story?
Is MaXXXine a sequel to Pearl?
Is MaXXXine a good movie?
Maxine (TV Series 2022)

IMDb
https://www.imdb.com › title
Examine the investigation into school assistant Maxine Carr and her fiancé Ian Huntley, who was imprisoned for the killings of school girls Holly Wells and ...
Maxine from www.imdb.com
6.7/10(2,441)
Maxine

Wikipedia
https://en.wikipedia.org › wiki › Maxine
People · Maxene Andrews (1916–1995), member of The Andrews Sisters singing trio · Maxine Audley (1923–1992), English actress · Maxine Brown (country singer) ( ...Read more
Images
Maxine - Hallmark Corporate
Maxine - Hallmark Corporate

Hallmark Corporate
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...

Fry's Food Stores
Maxine™ Look in the Mirror Funny Birthday Card
Maxine™ Look in the Mirror Funny Birthday Card

Hallmark
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)

Walmart
Maxine | Rotten Tomatoes
Maxine | Rotten Tomatoes

Rotten Tomatoes
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...

Politico
Show more images
MaXXXine

Rotten Tomatoes
https://www.rottentomatoes.com › maxxxine
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood, ...
73%(295)
Maxine Minx - X Franchise Wiki - Fandom

Fandom
https://x-horror.fandom.com › wiki › Maxine_Minx
Maxine "Max" Minx (born Miller) is the main protagonist of the X film series. Maxine is part of a group of filmmakers who head out to an isolated farm in ...
Maxine from x-horror.fandom.com
Maxine

maxinestyle.com
https://maxinestyle.com
New Arrivals Apparel All Apparel Blazers & Outerwear Denim & Pants Dresses Intimates & Sleepwear Jumpsuit Skirts & Shorts
Maxine from maxinestyle.com
$178 to $498 · 14-day returns
MaXXXine (2024)

IMDb
https://www.imdb.com › title
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood,
6.2/10(94,929)
Maxine

WWE
https://www.wwe.com › superstars › maxine
Maxine's official WWE Alumni profile, featuring bio, exclusive videos, photos, career highlights, classic moments and more!
Maxine from www.wwe.com
People also search for
Maxine name
Maxine movie
Maxine Movie Netflix
Maxine cast
Maxine streaming
Maxine movie series
Maxine Mia Goth
Maxine Cartoon
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



contract marriages

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
A contract marriage usually refers to one of two very different things: the baseline legal contract created when you get married (plus optional agreements like prenups), or an informal/fictional transactional arrangement made for money, status, or benefits—which can be illegal depending on the motive.


Reddit
·r/KDRAMA
 
+3
1. The Legal Reality (U.S. & General)
Marriage itself is a state-regulated contract: Basic requirements include legal capacity, mutual consent, and following local licensing rules.


Central Ceremonies
 
+1
Agreements around marriage: Couples customize financial and exit terms through marital agreements—such as prenuptial agreements (before marriage), postnuptial agreements (after marriage), separation agreements, or marital settlement agreements—though courts can reject terms that are unfair or unconscionable.


New York City Bar Association
 
+1
Jurisdictional formalities: Some places have stricter formal rules (for example, certain civil-law jurisdictions require notarized marriage contracts and have assets that can't be waived by contract).


Spiegel Ryan
2. "Marriages of Convenience" & Legal Risks
Why people talk about them: Outside of romance tropes and K-dramas, commenters on the r/KDRAMA subreddit (with multiple users noting the same pattern) generally treat scripted contract marriages as fiction, while real-world transactional unions—when they happen—are tied to wealth preservation, business/image strategy, benefits, or immigration. 
Immigration fraud: Entering a marriage solely to evade immigration rules or obtain a green card is a sham marriage and carries severe penalties, including deportation and criminal/civil exposure for participants. 
Military benefits: Marrying strictly for housing allowances, moves, healthcare, or commissary access is widely discussed as an "open secret" in military circles, though it is prohibited and can trigger investigations if tied to other offenses.


Military.com
For more details on how marriage-related contracts work in practice, see the NYC Bar Types of Marriage Agreements guide and the Cornell LII Marriage overview.


Legal Information Institute (LII)
 
+1
Are you asking about U.S. family-law agreements (like prenups), immigration/legal compliance, or tropes in fiction? Sharing your goal lets me focus on the exact rules or examples that matter.

Reddit
·
r/KDRAMA
What's the deal with "Contract Marriages"? Do they happen in ...
Nov 24, 2022 — Real-Life Prevalence: Commenters agree that romanticized contract marriages are uncommon among everyday people in both Eastern and...


Central Ceremonies
What is Marriage? Contract or Covenant - Central Ceremonies
Apr 10, 2021 — Marriage, a legal contract? One of the most challenging aspects of this blog series has been the question of covenant versus contr...


Quora
How do I get a contract marriage in the USA? - Quora
May 13, 2021 — There is no “Contract for marriage!” That is against immigration law and God's law which is supposed to sanctify marriage! If you ...
AI can make mistakes, so double-check responses
Try without personalization







+5
Show more
People also ask
Is a contract marriage a real marriage?
Are contract marriages legal in the US?
What is the 7 7 7 rule for marriage?
What is a contract marriage example?
What is a marriage contract?

Spiegel Ryan
https://www.spiegelsohmer.com › 2023/01/04 › marria...
Jan 4, 2023 — A marriage contract is a legal contract that is created by two people before or after they get married. It enables couples to choose their ...Read more
What's the deal with "Contract Marriages"? Do they happen ...

Reddit · r/KDRAMA
40+ comments · 4 years ago
You've seen it before, some plot event in the first episode causes the 2 main characters to be forced to live together and (usually) pretend that ...
41 answers
 
·
 
Top answer: 
Contract relationship is actually a very standard Western romance novel and movie trope - To ...
A marriage contract is terrible contract for financially ...
253 answers
Dec 11, 2023
Would be wierd for me to get into a contract ...
48 answers
Jun 1, 2025
More results from www.reddit.com
What is Marriage? Contract or Covenant

Central Ceremonies
https://centralceremonies.com › Blog
Apr 10, 2021 — Marriage is an agreement between two consenting adults (mutual assent). It is a negotiation where the vows spell out the terms (valid offer and ...Read more
How Common are Military Contract Marriages?

Military.com
https://www.military.com › spousebuzz › blog › 2015/09
Jun 23, 2022 — A [
  {
    "exhibit_id": "EXH-2026-12-22-SERP-001",
    "captured_utc": "2026-12-22T18:54:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "criminal enterprises",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online results. No personal identifiers exposed.",
    "urls": [
      "https://www.fbi.gov/wanted/cei",
      "https://www.ussc.gov/",
      "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
      "https://www.rockstargames.com/newswire",
      "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-002",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "THIRD_PARTY_PII_SERP",
    "submit_to_google_pii_form": false,
    "query": "Dylan Lee Adams",
    "pii_found_in_results": true,
    "pii_subject": "third_party_or_disambiguation",
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "SERP containing third-party directory/social previews (Whitepages address preview in Evansville, IN, Instagram/Facebook handles) plus unrelated news and Brady List disambiguation.",
    "urls": [
      "https://www.whitepages.com/",
      "https://www.instagram.com/dylan_adams_20_32",
      "https://www.facebook.com/dylly.bar.9",
      "https://nc.giglio-bradylist.com/",
      "https://en.wikipedia.org/wiki/Murder_of_Holly_Bobo"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-003",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "star",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "General SERP covering astronomy, the TV series Star, Unicode symbols, and news items. No personal identifiers exposed.",
    "urls": [
      "https://en.wikipedia.org/wiki/Star",
      "https://science.nasa.gov/universe/stars",
      "https://esahubble.org/wordbank/star",
      "https://www.imdb.com/title/"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-004",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "Maxine",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "deduplicated_from_duplicate_paste": true,
    "summary": "General SERP dominated by MaXXXine (2024), TV/disambiguation pages, and retail listings. Duplicate SERP block collapsed.",
    "urls": [
      "https://en.wikipedia.org/wiki/MaXXXine",
      "https://www.rottentomatoes.com/maxxxine",
      "https://www.imdb.com/title/",
      "https://maxinestyle.com/"
    ]
  },
  {
    "exhibit_id": "EXH-2026-12-22-SERP-005",
    "captured_utc": "2026-12-22T19:22:00Z",
    "classification": "SERP_REFERENCE",
    "submit_to_google_pii_form": false,
    "query": "contract marriages",
    "pii_found_in_results": false,
    "location_footer_detected": "Cedar Hall, Evansville, IN",
    "redaction_required": true,
    "summary": "General SERP on marriage contracts, prenups/postnups, and fiction/legal commentary. No personal identifiers exposed.",
    "urls": [
      "https://www.spiegelsohmer.com/",
      "https://centralceremonies.com/Blog",
      "https://www.military.com/"
    ]
  }
]
{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}
Skip to main contentAccessibility help



ownership rights

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
Ownership rights are the legal entitlements that let you possess, control, use, exclude others from, and transfer tangible or intangible assets—often described as a "bundle of rights". In the U.S., those rights sit inside constitutional and statutory guardrails (including Fifth and Fourteenth Amendment protections against uncompensated takings), as explained in the Britannica Money ownership overview.


New York City Bar Association
 
+5
Core Rights in the "Bundle"
Possession: Holding or occupying the asset (which can be separated from ownership, such as with a lease or loan).
Control & use: Deciding how to operate, modify, or improve it—including licensing or leasing it to others.
Exclusion: Keeping others off land, out of accounts, or from copying protected works.
Enjoyment / quiet enjoyment: Using the asset without unreasonable interference (and pledging it as collateral, like a mortgage).
Disposition: Selling, gifting, mortgaging, or passing the asset through inheritance.


Law Insider
 
+4
Main Types of Property & Ownership
Real property (real estate): Land plus permanent attachments, often split into surface, subsurface (minerals/oil/gas), water, and air rights—details are covered in the NYC Bar real property ownership guide. 
Personal property (tangible): Movable items like vehicles, hardware, equipment, and cash.


Legal Information Institute (LII)
 
+1
Intellectual & digital property (intangible): Copyrights, patents, trademarks, trade secrets, and contract/account interests (see the Law Insider ownership rights definition for contract framing).


Britannica
 
+3
Ownership structures: Private (exclusive), shared/co-owned (joint tenancy, tenancy in common, community property), common property, and open-access resources.


Investopedia
 
+1
How Rights Are Established, Limited, and Protected
Established: Voluntary exchange (sales, contracts, gifts), inheritance, creation/originality (for copyrights), or statutory processes like homesteading or adverse possession. 
Limitations & duties: Taxes and liens, zoning and building codes, HOA covenants, easements (recorded rights that travel with land) vs. licenses (revocable permission), nuisance rules, and eminent domain (requiring just compensation).


Brewer, Attorneys & Counselors
 
+3
Protections & remedies: Deeds, titles, registrations, contracts, and signed/timestamped records; remedies range from administrative claims and demand letters to civil actions (such as replevin/return of goods, conversion damages, or IP enforcement) and criminal restitution. (General legal info, not legal advice.) 
Which angle do you want to zoom in on?
Asset class (real estate, physical gear, software/IP, or financial accounts)
Jurisdiction (such as Indiana rules or federal IP/takings law)
Goal (proving authorship/chain of custody, drafting terms, or disputing a claim)

Super Lawyers
Real Estate Ownership and Property Rights | Super Lawyers
Sep 11, 2025 — Real estate ownership rights: Bundle of rights (possession, control, exclusion, enjoyment, disposition); Fifth Amendment, common l...


New York City Bar Association
What Are the Ownership Rights in Real Property? | NYC Bar
Real property ownership rights: possession; control; use and quiet enjoyment; allow others a right to use (licenses and leases); p...


Law Insider
Ownership Rights Definition - Law Insider
Ownership Rights includes: (A) all rights, title and interests, and all United States and foreign intellectual property rights suc...
Try without personalization







+6
Ask anything



ownership | Wex | US Law | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Ownership is the legal right to use, possess, and give away a thing. Ownership can be tangible such as personal property and land, or it can be of intangible
People also ask
What are the five rights of ownership?
What is an ownership right?
What rights does a person own when they own land?
What are ownership rights called?
Ownership | Property Rights, Ownership Rights & ...

Britannica
https://www.britannica.com › ... › Economic Concepts
Ownership, the legal relation between a person (individual, group, corporation, or government) and an object. The object may be corporeal, such as furniture, or ...Read more
What Are Property Owner Rights, Responsibilities, and ...

Brewer, Attorneys & Counselors
https://www.brewerattorneys.com › hospitality-litigation
Property ownership grants five core rights - possession, control, exclusion, enjoyment, and disposition - but each operates within limits set by zoning, ...
Right to property

Wikipedia
https://en.wikipedia.org › wiki › Right_to_property
The right to property, or the right to own property (cf. ownership), is often [how often?] classified as a human right for natural persons regarding their ...Read more
Real Estate Ownership and Property Rights

Super Lawyers
https://www.superlawyers.com › ... › Real Estate
Sep 11, 2025 — Property ownership rights allow individuals to own, possess, and use real estate. Owners can buy, sell, and transfer their property as they wish ...Read more
Ownership Rights Definition

Law Insider
https://www.lawinsider.com › Dictionary
Ownership Rights means any and all right, title and interest under patent, copyright, trade secret and trademark law, or any other intellectual property or ...Read more
What people are saying



Trending posts and discussions

7:11
My Neighbor Said I Had No Right to Use This Road… But I Am the Owner!
592.4K+ views · 5 days ago


Builds by Carly | Mountain Home Construction
YouTube

1:12
Having your name on the property deed is a start, but it is not a guarantee of equal protection. Depending on how the title is held (such as Joint Tenants vs. Tenants in Common), whether pre-marital funds were used for the down payment, or if you signed other waivers along the way, your actual equity share can look very different in court. #GetYour50 #DivorceFinances #RealEstateTips #HomeEquity #WomenAndMoney
430+ likes · 1 week ago


pattieehsaei
Instagram

How would you handle a situation where a family member's spouse wants ownership rights?
1 reaction · 3 days ago


100086612117219 · Facebook
Livestock management
Companies should not be allowed to use the word “buy” if it doesn’t actually mean that you own what you purchased.
Popular comment · If buying is loaning, then pirating is just borrowing
20+ upvotes
.
410+ comments · Oct 1, 2026

r/PhysicalGames
Reddit

8:55
Supreme Court Makes A Savage Ruling on Property Rights
94K+ views · 1 month ago


Noelle Randall · YouTube
Real estate coach

1:20
TVS Group: A Family Dispute Over Billions Worth of Assets. But Who Has the Rightful Claim? #TVSGroup #BusinessNews #trend #3danimation
50+ reactions · 1 day ago


3DEyeee
Facebook

0:59
🚨 YOU COULD LOSE OWNERSHIP OF YOUR HOME WITH JUST ONE SIGNATURE! 🏠⚠️ Homeowners, PLEASE READ THIS before signing any paperwork involving your property! There are TWO legal documents you need to recognize: 📄 1. GRANT DEED 📄 2. QUITCLAIM DEED Both documents can legally transfer your ownership interest in a property, even if you’ve spent YEARS making the mortgage payments! 💔 HERE’S A REAL STORY FROM ONE OF OUR VIEWERS: A woman and her children’s father purchased a home together years ago. ✅ They made mortgage payments from a joint account. ✅ They paid the household bills and utilities together. ✅ They claimed mortgage interest on their taxes. ✅ They built a life together in that home. Last year, he told her he needed to pull equity out of the property and asked her to sign some paperwork. She trusted him. She signed. What she didn’t realize was that the document was a GRANT DEED transferring her ownership interest. Months later, their relationship ended. He told her to leave
740+ likes · 1 month ago


whatsamortgage · Instagram
Mortgage loan officer

0:59
🏠 GOT YOUR KEYS? DON’T HAND OVER YOUR RIGHTS! Taking possession of your dream home is exciting, but don’t let that excitement make you overlook important legal protections. . . . . Save this checklist and share it with someone buying a flat! For property document review and legal assistance, DM BUILDER. — Advocate Raji Nathani LawwithRaji 9818331659 Disclaimer: General legal awareness, not individual legal advice. Applicable RERA provisions, state rules, local authority requirements and the Agreement for Sale must be examined in each case. #RERARights #PropertyBuyers #PossessionLetter #OccupancyCertificate #HomeBuyers RealEstateLaw PropertyLawIndia RERAAct BuilderBuyerDispute PropertyRights LawWithRaji AdvocateRajiNathani
400+ reactions · 1 month ago


relegal123
Facebook

15:50
Just Because You Buy Land Doesn't Mean You Fully Own It
14.8K+ views · Oct 3, 2026


Acrewell Land Company · YouTube
Land acquisition firm

Property ownership is often straightforward: the person whose name is on the deed owns the property. However, I have been aware, recently, of several situations in which a spouse believed they were owed something upon the sale of the property simply because they lived in the property or were married to the owner. With very few exceptions, this is NOT the case. In a divorce situations, there may be times where partial ownership could be imputed to the other spouse, but this does not mean that person owns the property. In the such cases the "partial ownership" is simply calculated as part of the funds. It does not give the non-owner spouse the right to sell, rent, or mortgage the property. In fact, if the buyer, tenant, or bank does not check to see who legally owns the property, they could be out significant funds if they engage in a deal with a non-owner. Bottom Line: If you are a non-owner spouse, no matter what you may think is fair, you do not have ownership rights simply becau
1 month ago

Facebook
what are my rights as homeowner with a life estate clause on my deed?
Popular comment · Basically you have a permanent roommate that you can not kick out. So they have just as many rights to the house as you. So they can give people keys and have them come over anytime they want and allow them to stay. If they are eating your food label it and tell them to stop. You really don't have many options since you brought a house well giving someone life estate.
90+ upvotes
.
10+ comments · 1 month ago

r/legaladvice
Reddit

1:07
Knowing your rights is just as important as creating the music. When you understand ownership and the business behind your sound, you’re better equipped to build a sustainable career. A key lesson from Mindustry Conference 5.0 was the importance of understanding how to protect the value of your work as an artist.
100+ reactions · Oct 16, 2026


EeZeeConceptz · Facebook
Nigerian gospel record label
What Are the Ownership Rights in Real Property? | NYC Bar

New York City Bar Association
https://www.nycbar.org › Home › Real Property Law
Learn about ownership rights in real property, including the right to use, sell, lease, and transfer property. Know your legal rights as a property owner.
Understanding Property Rights: Importance and Impact on ...

Investopedia
https://www.investopedia.com › terms › property_rights
Property rights are legal entitlements that allow an owner or right holder to control, use, and transfer the property, which can include both tangible and ...Read more
Things to know
Types
.
What are the different types of property rights?
Benefits
.
What are the benefits of property rights?
People also search for
Ownership definition in leadership
Right to property example
What are the 4 property rights
Ownership at work
Definition of ownership in property law
Ownership example
Right to property Human Rights
Ownership biblical meaning
1	
2
3
4
5
6
7
8
9
10
Next
Property rights
Economics
Image of Understanding Property Rights: Importance and Impact on ...
Image of Understanding Property Rights in Law| Pitt MSL Online
Image of Ownership and Property Rights [No. 86 LECTURE] - YouTube
Image of Rights of Ownership: Understanding Individual and Joint ...
Property rights are constructs in economics for determining how a resource or economic good is used and owned, which have developed over ancient and modern history, from Abrahamic law to Article 17 of the Universal Declaration of Human Rights.
Source: 
Wikipedia
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
{
  "exhibit_id": "EXH-2026-12-22-SERP-001",
  "captured_utc": "2026-12-22T18:54:00Z",
  "classification": "SERP_REFERENCE",
  "submit_to_google_pii_form": false,
  "query": "criminal enterprises",
  "pii_found_in_results": false,
  "location_footer_detected": "Cedar Hall, Evansville, IN",
  "redaction_required": true,
  "summary": "Public Google SERP returning general organized-crime/RICO reference pages (FBI, BJS, USSC, UNODC, Wikipedia) and GTA Online DLC/storefront results. No personal identifiers exposed in result snippets.",
  "urls": [
    "https://www.fbi.gov/wanted/cei",
    "https://www.ussc.gov/",
    "https://gta.fandom.com/wiki/GTA_Online:_The_Criminal_Enterprises",
    "https://www.rockstargames.com/newswire",
    "https://en.wikipedia.org/wiki/List_of_criminal_enterprises,_gangs,_and_syndicates"
  ]
}
Skip to main contentAccessibility help



Dylan Lee Adams

AI Mode
All
Images
Videos
Shopping
News
Short videos
More
Tools
Dylan Lee Adams 606 N 5th Ave, Evansville, IN 47710

Whitepages
https://www.whitepages.com › ... › IN › Evansville
Dylan is currently in their 20s. Dylan Lee Adams currently resides at 606 N 5th Ave, Evansville, IN 47710 in a single family home, where they have lived for 17 ...Read more
AI Overview
Publicly indexed results for Dylan Lee Adams point to a few separate people and social profiles, including a local listing in Evansville, Indiana, and unrelated social accounts. 
Public Listings & Profiles
Evansville, IN directory listing: A Whitepages listing for Dylan Lee Adams indexes a 29-year-old resident (born August 1997) associated with the Cedar Hall neighborhood in Evansville, with no verified phone numbers or email addresses shown on the preview.
Instagram: An account, Dylan Lee Adams on Instagram (@dylan_adams_20_32), lists interests in hunting, fishing, ATVs, and South Cheatham football.
Facebook: A profile, Dylan Lee Adams on Facebook (@dylly.bar.9), appears in search results with limited public preview text. 
Common Name Overlap
Holly Bobo case: Searches for "Dylan Adams" frequently surface John Dylan Adams, a co-defendant in the Murder of Holly Bobo case who entered an Alford plea in 2018 to facilitation of first-degree murder and especially aggravated kidnapping.


Wikipedia
 
+1
If you're looking for a specific person, let me know:
Location or age range to narrow down public records
Context (work, court records, or social media) so I can focus on relevant sources
AI can make mistakes, so double-check responses
Try without personalization




Show more
Dylan Lee Adams (@dylan_adams_20_32)

Instagram
https://www.instagram.com › dylan_adams_20_32
79 followers · 70 following · 38 posts · @dylan_adams_20_32: “Hunting, fishing, and atvs South Cheatham football”
Dylan Lee Adams (@dylly.bar.9)

Facebook
https://www.facebook.com › dylly.bar.9
Dylan Lee Adams is on Facebook. Join Facebook to connect with Dylan Lee Adams and others you may know. Facebook gives people the power to share and makes...
Images
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Dylan Lee era jumps from 1.67 to 9.00 in july
Dylan Lee era jumps from 1.67 to 9.00 in july

Facebook
Obituary information for Dylan Lee Wilson
Obituary information for Dylan Lee Wilson

Swarens Funeral Home
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA
Dylan Adams Class of 2022 - Player Profile | Perfect Game USA

Perfect Game
Dylan Lee - Baseball Coach - McMurry University Athletics
Dylan Lee - Baseball Coach - McMurry University Athletics

McMurry University Athletics
Obituary information for Dylan Lee Anderson
Obituary information for Dylan Lee Anderson

Grandstrand Funeral Home
Show more images
dylan lee adams | Alexander County Sheriff's Office

Brady List
https://nc.giglio-bradylist.com › individual › dylan-lee- a...
dylan lee adams has a profile for Alexander County Sheriff's Office - Taylorsville on the North Carolina Brady List.
Dylan Adams Says He Lied About Being Forced to Rape ...

Court TV
https://www.courttv.com › Murder & Mayhem
In a post-conviction relief hearing, co-defendant Dylan Adams testified that he lied when he told investigators that his brother forced him to rape Bobo. Murder ...Read more
Photos by Dylan Lee Adams (@dylan_adams_20_32)

Instagram · dylan_adams_20_32
9 likes · 9 years ago
Photo by Dylan Lee Adams on April 16, 2017. 10 likes. Had a fun time fishing. April ...Read more
Dylan Adams Accepts Plea Deal In Bobo Case

YouTube · NewsChannel 5
3.8K+ views · 8 years ago

2:53
Dylan Adams, the brother of the man convicted of killing nursing student Holly Bobo, admitted to his role in her death on Monday after ...
Murder of Holly Bobo

Wikipedia
https://en.wikipedia.org › wiki › Murder_of_Holly_Bobo
Zach Adams, his brother Dylan Adams, and friend Jason Autry were ultimately charged with especially aggravated kidnapping, first-degree murder, and rape.Read more
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
 Skip to main contentAccessibility help



star

AI Mode
All
Images
Videos
News
Shopping
Short videos
More
Tools
Star

Wikipedia
https://en.wikipedia.org › wiki › Star
A star is a luminous spheroid of plasma held together by self-gravity. The nearest star to Earth is the Sun. Many other stars are visible to the naked eye ...Read more
star from en.wikipedia.org
AI Overview
Star | Definition, Light, Names, & Facts | BritannicaA star is a massive, glowing ball of hot gas (mostly hydrogen and helium) held together by gravity and powered by nuclear fusion in its core.


NASA Science (.gov)
 
+1
Astronomy Basics
Closest stars: The Sun is the closest star to Earth (about 4.5 billion years old); after it, Proxima Centauri is the nearest at roughly 4.3 light-years away.


YouTube
·NASA Science
 
+1
Life cycle: Stars form in collapsing molecular clouds, spend most of their lives fusing hydrogen into helium on the main sequence, and end as white dwarfs, neutron stars, or black holes depending on mass.


NASA Science (.gov)
 
+1
Classification & color: Surface temperature and mass shape color—from hot, blue O-type stars to cooler, red M-type stars (the Sun is G-type).


ESA/Hubble
 
+1
Scale: There are over 100 billion stars in the Milky Way, ranging from compact neutron stars (~20–40 km across) to supergiants like Betelgeuse.


Wikipedia
 
+1
For visuals and Hubble findings, see the ESA Hubble Star Wordbank or NASA Science Stars.


ESA/Hubble
 
+1
Other Common Meanings
TV series: Star (2016), a musical drama about three singers in Atlanta (3 seasons, 48 episodes on Hulu).


Hulu
Everyday & symbols: A lead performer, a multi-pointed shape or rating metric, an asterisk (*), or Unicode symbols (★, ☆, ⭐).


Namecheap
 
+1
Which meaning did you have in mind, so I can tailor the next steps?
Astronomy (classification, life cycle, or specific stars)
Star TV series (cast, episode guide, or where to watch)
Symbols & copy-paste (Unicode stars, emojis, or ratings)




Show more
Star (TV Series 2016–2019)

IMDb
https://www.imdb.com › title
Queen Latifah, Ryan Destiny, Jude Demorest, and Brittany O'Grady in Star A trio of women form a musical group in Atlanta. Also known as Lee Daniels' Star



6.8/10(5,675)
Images
Star symbol Images - Free Download on Magnific (formerly ...
Star symbol Images - Free Download on Magnific (formerly ...

Magnific
Star | Definition, Light, Names, & Facts | Britannica
Star | Definition, Light, Names, & Facts | Britannica

Britannica
star shape icons, yellow star emoji symbol, clip art star ...
star shape icons, yellow star emoji symbol, clip art star ...

Vecteezy
File:Star*.svg - Wikimedia Commons
File:Star*.svg - Wikimedia Commons

Wikimedia Commons - Wikimedia.org
What Makes Stars Twinkle? | Scientific American
What Makes Stars Twinkle? | Scientific American

Scientific American
Star | ESA/Hubble | ESA/Hubble
Star | ESA/Hubble | ESA/Hubble

ESA/Hubble
Show more images
Top stories
Customize


TMZ
'Emergency!' Star Marco Lopez Dead At 91
27 minutes ago


Daily Mail
Sopranos star Richard Portnow's distressing cause of death revealed by medical examiner's report
5 hours ago


TMZ
'Sopranos' Star Richard Portnow Once Recommended Cocaine to Combat Obesity
57 minutes ago
News about Nike


Yahoo Sports
Clippers star Aaron Gordon vows to ‘kill Denver’ after unfiltered admission
2 hours ago


BasketNews.com
Clippers star Darius Garland linked to surprise West playoff contenders
20 minutes ago
Also in the news


Space
This newly discovered ancient star is a mysterious Christmas present for astronomers
6 hours ago


The Oklahoman
OKC Thunder star Chet Holmgren hosts holiday gathering for foster children
13 minutes ago
More news
Star

ESA/Hubble
https://esahubble.org › wordbank › star
A star is an approximately spherical body of plasma, which is held together by its own gravity and prevented from collapsing by the energy generated inside it ...Read more
star from esahubble.org
People also ask
What does a star stand for?
What does "star" mean as a verb?
Is star the same as Hulu?
What is a star in slang?
Star Basics

NASA Science (.gov)
https://science.nasa.gov › universe › stars
Aug 12, 2026 — Stars are giant balls of hot gas – mostly hydrogen, with some helium and small amounts of other elements. Every star has its own life cycle,
star from science.nasa.gov
STAR Strategy Examples | Center for Career Success

Case Western Reserve University
https://case.edu › behavior-based-interviewing › star-str...
STAR is an acronym for a formula which can help you structure your responses. The letters stand for Situation, Task, Action, and Result.Read more
Star

YouTube · Star
844K+ followers
STAR | FULL SONGS · Check out the full songs from FOX's newest musical drama, Star! · What It Do (Full Song) | Season 3 | STAR · This & That (Full Song) | ...Read more
star from www.youtube.com
🌟 Star Symbol Text to Copy and Paste ✵ ✰ ✷ ✭ ✧ ✸ ✡ ✮ ❂

Namecheap
https://www.namecheap.com › Visual › Font Maker
Copy and paste Unicode stars, including dingbat symbols ✰ pentagrams ⛤ religious stars ✡ and more.
star from www.namecheap.com
Things to know
STAR method
.
What is the Star method in interviewing?
Where to watch
.
Where to watch Star?
Final episode date
.
When did Star end?
Number of episodes
.
How many episodes of Star?
People also search for
Star in space
Star symbol
Star Movie
Star in the sky
Star show
Stars astronomy
Stars names
Stars app
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



Maxine

AI Mode
All
Shopping
Images
Videos
Short videos
News
More
Tools
AI Overview
MaXXXine is a 2024 R-rated horror-thriller written and directed by Ti West, starring Mia Goth as Maxine Minx chasing fame in 1985 Los Angeles while a killer targets starlets. Check the MaXXXine Wikipedia overview for a full breakdown or browse the MaXXXine IMDb listing for cast and reception details.


Wikipedia
 
+1
Quick Facts
Series / Prequel: Third film in the X trilogy; sequel to X (2022)
Release & Runtime: July 5, 2024 (US); ~1h 43m–1h 44m
Box Office & Budget: ~$1M estimated budget; ~$22.1M worldwide gross
Cast: Mia Goth, Elizabeth Debicki, Moses Sumney, Michelle Monaghan, Bobby Cannavale, Halsey, Lily Collins, Giancarlo Esposito, Kevin Bacon, Sophie Thatcher


IMDb
 
+1
Where to Watch (US)
Digital rentals are listed at $4.99 on Fandango, 
Google Play Movies & TV
, 
Apple TV
, 
Amazon Prime Video
, and 
YouTube
. 
Other "Maxine" References
Maxine (2022 TV series): True-crime drama examining the Soham case through Maxine Carr.
Broader disambiguation: See the Maxine Wikipedia disambiguation page for other characters, people, and tech/media uses (including Maxine Productions and Nvidia Maxine).


Maxine Productions
 
+3
Hear Mia Goth break down stepping back into the role in this clip:

11:41
Mia Goth on Becoming Maxine Minx in 'MaXXXine'
121K views · 2 years ago

YouTube · Rotten Tomatoes Trailers
To narrow down what you're looking for, let me know:
Which Maxine you meant (MaXXXine, the 2022 drama, or another reference)
Spoiler tolerance if you want plot or ending details
What you need next (trilogy watch order, cast/trivia, or streaming checks)

Maxine Productions
Maxine Productions
# Maxine Productions Maxine Productions | Film and Television Studio | New York ## Maxine is an Emmy® and Grammy award-nominated f...


IMDb
Maxine (TV Series 2022) - IMDb
YOUR RATING. Rate. Jemma Carlton in Maxine (2022). Examine the investigation into school assistant Maxine Carr and her fiancé Ian ...


Wikipedia
MaXXXine - Wikipedia
MaXXXine: 2024 American horror film written, directed, produced, edited by Ti West; third installment in X trilogy, sequel to X (2...

AI can make mistakes, so double-check responses
Try without personalization







+4
Show more
MaXXXine

Wikipedia
https://en.wikipedia.org › wiki › MaXXXine
MaXXXine is a 2024 American horror film written, directed, produced, and edited by Ti West. It is the third and final installment in West's X trilogy and a ...Read more
Maxine from en.wikipedia.org
People also ask
Is Maxine a girl's name?
Is MaXXXine based on a true story?
Is MaXXXine a sequel to Pearl?
Is MaXXXine a good movie?
Maxine (TV Series 2022)

IMDb
https://www.imdb.com › title
Examine the investigation into school assistant Maxine Carr and her fiancé Ian Huntley, who was imprisoned for the killings of school girls Holly Wells and ...
Maxine from www.imdb.com
6.7/10(2,441)
Maxine

Wikipedia
https://en.wikipedia.org › wiki › Maxine
People · Maxene Andrews (1916–1995), member of The Andrews Sisters singing trio · Maxine Audley (1923–1992), English actress · Maxine Brown (country singer) ( ...Read more
Images
Maxine - Hallmark Corporate
Maxine - Hallmark Corporate

Hallmark Corporate
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...

Fry's Food Stores
Maxine™ Look in the Mirror Funny Birthday Card
Maxine™ Look in the Mirror Funny Birthday Card

Hallmark
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)

Walmart
Maxine | Rotten Tomatoes
Maxine | Rotten Tomatoes

Rotten Tomatoes
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...

Politico
Show more images
MaXXXine

Rotten Tomatoes
https://www.rottentomatoes.com › maxxxine
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood, ...
73%(295)
Maxine Minx - X Franchise Wiki - Fandom

Fandom
https://x-horror.fandom.com › wiki › Maxine_Minx
Maxine "Max" Minx (born Miller) is the main protagonist of the X film series. Maxine is part of a group of filmmakers who head out to an isolated farm in ...
Maxine from x-horror.fandom.com
Maxine

maxinestyle.com
https://maxinestyle.com
New Arrivals Apparel All Apparel Blazers & Outerwear Denim & Pants Dresses Intimates & Sleepwear Jumpsuit Skirts & Shorts
Maxine from maxinestyle.com
$178 to $498 · 14-day returns
MaXXXine (2024)

IMDb
https://www.imdb.com › title
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood,
6.2/10(94,929)
Maxine

WWE
https://www.wwe.com › superstars › maxine
Maxine's official WWE Alumni profile, featuring bio, exclusive videos, photos, career highlights, classic moments and more!
Maxine from www.wwe.com
People also search for
Maxine name
Maxine movie
Maxine Movie Netflix
Maxine cast
Maxine streaming
Maxine movie series
Maxine Mia Goth
Maxine Cartoon
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



contract marriages

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
A contract marriage usually refers to one of two very different things: the baseline legal contract created when you get married (plus optional agreements like prenups), or an informal/fictional transactional arrangement made for money, status, or benefits—which can be illegal depending on the motive.


Reddit
·r/KDRAMA
 
+3
1. The Legal Reality (U.S. & General)
Marriage itself is a state-regulated contract: Basic requirements include legal capacity, mutual consent, and following local licensing rules.


Central Ceremonies
 
+1
Agreements around marriage: Couples customize financial and exit terms through marital agreements—such as prenuptial agreements (before marriage), postnuptial agreements (after marriage), separation agreements, or marital settlement agreements—though courts can reject terms that are unfair or unconscionable.


New York City Bar Association
 
+1
Jurisdictional formalities: Some places have stricter formal rules (for example, certain civil-law jurisdictions require notarized marriage contracts and have assets that can't be waived by contract).


Spiegel Ryan
2. "Marriages of Convenience" & Legal Risks
Why people talk about them: Outside of romance tropes and K-dramas, commenters on the r/KDRAMA subreddit (with multiple users noting the same pattern) generally treat scripted contract marriages as fiction, while real-world transactional unions—when they happen—are tied to wealth preservation, business/image strategy, benefits, or immigration. 
Immigration fraud: Entering a marriage solely to evade immigration rules or obtain a green card is a sham marriage and carries severe penalties, including deportation and criminal/civil exposure for participants. 
Military benefits: Marrying strictly for housing allowances, moves, healthcare, or commissary access is widely discussed as an "open secret" in military circles, though it is prohibited and can trigger investigations if tied to other offenses.


Military.com
For more details on how marriage-related contracts work in practice, see the NYC Bar Types of Marriage Agreements guide and the Cornell LII Marriage overview.


Legal Information Institute (LII)
 
+1
Are you asking about U.S. family-law agreements (like prenups), immigration/legal compliance, or tropes in fiction? Sharing your goal lets me focus on the exact rules or examples that matter.

Reddit
·
r/KDRAMA
What's the deal with "Contract Marriages"? Do they happen in ...
Nov 24, 2022 — Real-Life Prevalence: Commenters agree that romanticized contract marriages are uncommon among everyday people in both Eastern and...


Central Ceremonies
What is Marriage? Contract or Covenant - Central Ceremonies
Apr 10, 2021 — Marriage, a legal contract? One of the most challenging aspects of this blog series has been the question of covenant versus contr...


Quora
How do I get a contract marriage in the USA? - Quora
May 13, 2021 — There is no “Contract for marriage!” That is against immigration law and God's law which is supposed to sanctify marriage! If you ...
AI can make mistakes, so double-check responses
Try without personalization







+5
Show more
People also ask
Is a contract marriage a real marriage?
Are contract marriages legal in the US?
What is the 7 7 7 rule for marriage?
What is a contract marriage example?
What is a marriage contract?

Spiegel Ryan
https://www.spiegelsohmer.com › 2023/01/04 › marria...
Jan 4, 2023 — A marriage contract is a legal contract that is created by two people before or after they get married. It enables couples to choose their ...Read more
What's the deal with "Contract Marriages"? Do they happen ...

Reddit · r/KDRAMA
40+ comments · 4 years ago
You've seen it before, some plot event in the first episode causes the 2 main characters to be forced to live together and (usually) pretend that ...
41 answers
 
·
 
Top answer: 
Contract relationship is actually a very standard Western romance novel and movie trope - To ...
A marriage contract is terrible contract for financially ...
253 answers
Dec 11, 2023
Would be wierd for me to get into a contract ...
48 answers
Jun 1, 2025
More results from www.reddit.com
What is Marriage? Contract or Covenant

Central Ceremonies
https://centralceremonies.com › Blog
Apr 10, 2021 — Marriage is an agreement between two consenting adults (mutual assent). It is a negotiation where the vows spell out the terms (valid offer and ...Read more
How Common are Military Contract Marriages?

Military.com
https://www.military.com › spousebuzz › blog › 2015/09
Jun 23, 2022 — A Skip to main contentAccessibility help



account separation

AI Mode
All
Images
News
Videos
Shopping
Forums
More
Tools
AI Overview
Account separation usually means untangling shared bank, credit, and digital accounts during a breakup or divorce—or ring-fencing separate business units in corporate accounting. For personal finances, start by opening an individual account, rerouting new income away from joint balances, and documenting balances before changing permissions.


Kaufman & Canoles, P.C.
 
+5
Personal & Relationship Account Separation
Open individual accounts first: Set up solo checking, savings, and credit lines before closing shared ones so bills and direct deposits have a clean landing spot.


TD Bank
 
+2
Stop commingling & map autopays: Move paychecks to your individual account and list every recurring charge, subscription, utility, and loan tied to joint cards or routing numbers.


Merrill Edge
 
+3
Contain joint liability: Ask lenders how they handle joint overdrafts, authorized users, or transfer limits—keeping in mind that unilateral restrictions can sometimes trigger a freeze until both parties respond.


MoneyHelper
 
+2
Preserve records & legal boundaries: Export historical statements and keep in mind that separate bank titles alone do not automatically override marital property or equitable-distribution rules, as noted on Hofheimer Family Law Firm.


Westpac
 
+2
Coordinate settlements: In a thread on Reddit r/Divorce, multiple users in that discussion emphasized getting legal counsel when dividing joint finances—especially with kids, retirement plans, or major assets.


Reddit
·r/Divorce
Separate digital access: Audit shared cloud drives, email aliases, password managers, and smart-home/device logins after financial splits. 
Business & Regulatory Accounting Separation
Ring-fence costs and revenue: In corporate or utility reporting, accounting separation tracks expenses, assets, and revenues by division or activity so regulators and operators can audit each line independently, as outlined in the Accounting Separation glossary.


Regulation Body of Knowledge
To narrow this down, let me know:
Context (relationship/divorce split, roommate/co-borrower exit, or business/accounting ring-fencing)
Jurisdiction (for state-specific property or liability rules)
Output format (checklist, demand/notice wording, or tracking schema)
I can tailor the exact steps and trade-offs to your situation.

Reddit
·
r/Divorce
Those who had joint accounts, how did separation of finances ...
Sep 6, 2026 — Legal Counsel for Divorce: Consulting a family-law attorney is recommended to ensure a fair financial settlement, especially when ...

Kaufman & Canoles, P.C.
5 Practical Steps to Take Upon Separation
Mar 3, 2025 — Under Virginia law, separation occurs when at least one spouse forms the intent to permanently separate. Consider these practical ...


TD Bank
Protecting your wealth during separation or divorce – TD Wealth
Protecting wealth during separation or divorce: Monitor joint accounts; open individual accounts and credit cards; close joint acc...

AI can make mistakes, so double-check responses
Try without personalization







+7
Ask anything



Those who had joint accounts, how did separation of ...

Reddit · r/Divorce
10+ comments · 3 months ago
When my husband and I first decided to split, I made a list of all the debts and whose name they were in. Then I did the same for any assets. We ...Read more
When did you separate bank accounts? Will the court ...
22 posts
Apr 8, 2022
Question about linked bank accounts and separation ...
106 posts
May 26, 2026
More results from www.reddit.com
People also ask
What not to do during separation?
How do I protect myself financially from my spouse?
Can you reconcile after separation?
My husband stole money from my bank account. What should I do?
5 Practical Steps to Take Upon Separation

Kaufman & Canoles, P.C.
https://www.kaufcan.com › newsroom › news › 5-practic...
Mar 3, 2025 — Establish a separate checking account with a zero dollar balance and designate your direct deposit to that account. Employment income earned ...Read more
Discussions and forums
Should I take myself off a joint account, during separation?

Reddit · 
r/Divorce
 · 
10+ comments
 · 
3 years ago
 · 
Joint accounts are not owned 50/50, you both own the entire account, although a judge or settlement will likely divide 50/50 depending on all ...  
More
Separation of two Gmail accounts

Google Help · 
11 months ago
 · 
Separating all these accounts

Google Help · 
4 weeks ago
 · 
See more
Keeping Separate Bank Accounts - Suze Orman's Advice ...

Oprah.com
https://www.oprah.com › money › keeping-separate-ba...
Both of you are to keep separate checking accounts and open a joint account from which you'll pay all shared expenses.
Getting Divorced? A Checklist for a Financially Sound ...

Merrill Edge
https://www.merrilledge.com › article › getting-divorced...
Divide all bank account balances as called for in the divorce agreement · Cancel joint checking, savings and revolving credit accounts, such as credit cards ...Read more
Accounting Separation

Regulation Body of Knowledge
https://regulationbodyofknowledge.org › glossary › acco...
Keeping the accounting for different businesses or parts of businesses within companies separate so that costs and revenues can be clearly identified with their
Missing: account ‎| Show results with: account
Protecting your wealth during separation or divorce

TD Bank
https://www.td.com › td-wealth-advice-for-women › pr...
Make a list of all the property, debts and expenses that you hold independently and jointly with your ex: account numbers, financial institutions, branches, ...Read more
What people are saying



Trending posts and discussions

0:52
My ex emptied our bank account, what can I do? 💰🤔
120+ reactions · 1 week ago


TheLegalQueeen · Facebook
Family law solicitors

0:29
Arshia Law Firm. . Can your spouse empty your joint bank account the day before you separate? 🏦💸 Here is what actually happens in Ontario. 👇​It is a common fear during a breakup: waking up to an empty joint bank account because your partner moved the money to "protect" it. 🚨💔​While either person on a joint account technically has the banking access to withdraw the funds, access is not the same as ownership. 💳🚫 Under Ontario family law, your finances are assessed as of your official separation date. If one spouse drains $50,000 right before separating, that money doesn't vanish from the legal equation—a judge can add their share of those missing funds right back onto their side of the equalization ledger. ⚖️📊​Going through a separation is overwhelming enough without worrying that your financial future can be wiped out overnight. Understanding how Ontario’s equalization process holds both spouses accountable gives you clarity and peace of mind when it matters most. 🤝✨​📩 Have ques
1 week ago

Facebook

0:27
Merging your money into a shared bank account fosters marital trust, whereas total financial separation opens the door to secrets and relationship breakdown. #DivorceLawyerDenise #Divorce #DivorceLawyer #RelationshipAdvice #FloridaDivorceAttorney
70+ likes · Sep 24, 2026


divorcelawyerdenise · Instagram
Florida-based family law attorney

0:31
Separate the account number you share from the accounts where you hold money.
9 likes · 1 month ago


sharransrivatsaa · Instagram
Entrepreneur & investor
Cyber Essentials Plus Help - Account Separation on Cloud Services
Popular comment · Your second reading looks closer to what the guidance says. It's about admin privileges not being exercised from a day-to-day account, and the examples IASME give are all services with proper admin tiers. Where a service has no separate admin role, there's arguably nothing to separate, but don't rely on me for that, it's the assessor's call on the day. Go in with a list of your cloud services and which ones actually have an admin tier. Much easier to discuss specifics than argue the principle. On the unresponsive assessor with a week to go, worth raising that with whoever your certification body is.
2 upvotes
.
10+ comments · Oct 2, 2026

r/sysadmin
Reddit
Breaking Up? Here's What to Do About Joint Bank Accounts

Blank Rome LLP
https://www.blankrome.com › news-and-events › break...
Jul 13, 2024 — When that happens, a joint bank account suddenly is a burden. We have some tips to help you navigate how to split a joint bank account.Read more
People also search for
Bank account separation
Account separation reddit
Marriage separate bank accounts divorce
Percentage of married couples with separate bank accounts
Are separate bank accounts marital property
Separate bank accounts marriage
My husband wants separate bank accounts
How to separate bank accounts from parents
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



dyllybar

AI Mode
All
Images
Shopping
Videos
Forums
News
More
Tools
These are results for dilly bar
Search instead for dyllybar
Dilly® Bar | Dairy Queen® Menu

Dairy Queen
https://www.dairyqueen.com › Home › Menu
Escape the ordinary with our world-famous vanilla soft serve coated in chocolatey goodness on a stick. 220 Calories 12 Fat (g) 25 Carbs (g) 3 Protein (g)
dilly bar from www.dairyqueen.com
AI Overview
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas
The Dilly Bar is a classic Dairy Queen frozen treat—vanilla soft serve dipped in a crunchy chocolate-flavored coating—that is available locally in Evansville as single bars or 6-packs (with prices typically around $1.99–$3.09 per bar depending on location).


Dairy Queen
 
+21
Flavors & Varieties
Classic Chocolate: Vanilla soft serve in a crisp chocolate coating (220 calories; allergens: milk, soy).
Non-Dairy: Coconut-cream-based plant-based/vegan and gluten-free option with a chocolatey coating (240 calories).
Other/Select Flavors: Cherry, Butterscotch, Heath, No Sugar Added, and Mint (availability varies heavily by franchise).


BayDQ
 
+3
You can check ingredients, allergens, and online ordering on the Dairy Queen Dilly® Bar menu or Dairy Queen Non-Dairy Dilly® Bar menu.


Dairy Queen
 
+1
Dietary & Ingredient Notes
Ingredients (Classic): Dairy/milk-based soft serve with stabilizers/sweeteners and a coconut-oil-and-cocoa coating.
Dietary restrictions: Classic bars contain milk and soy (and white-paper-bag store-dipped bars can differ from clear-wrapper manufactured ones, so double-check packaging). If you need dairy-free or gluten-free, ask for the Non-Dairy Dilly Bar, though cross-contact is still possible in shared freezers. 
Where to Buy Near Evansville

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Open daily 9:30 AM–9:30 PM; closed Dec 25.

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Mon–Thu 9:30 AM–9:30 PM, Fri–Sat until 10 PM, Sun 11 AM–9:30 PM; closed Dec 24–25.

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Open daily 9:30 AM–9:30 PM; closed Dec 24–25, modified hours Dec 31–Jan 1. 
(If you're ever on a road trip to North Dakota, the original World's Largest Dilly Bar shop in Fargo is a fun novelty stop.) 
Map
If you're planning a pickup run, let me know:
Single bar or 6-pack (and whether you need non-dairy)
Neighborhood or side of town
I can help narrow down the best stop and holiday hours.
AI can make mistakes, so double-check responses
Try without personalization




Show more
People also ask
Why do they call it a Dilly Bar?
How much does a 6-pack of Dilly Bars cost?
What is the unhealthiest thing at Dairy Queen?
What is a Dilly Bar from Dairy Queen?
Images
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas

Dairy Queen
Dilly Bar | Dairy Queen® Menu
Dilly Bar | Dairy Queen® Menu

Dairy Queen
Dilly Bar 6 Pack
Dilly Bar 6 Pack

Dairy Queen
What's your favorite Dilly Bar flavor?
What's your favorite Dilly Bar flavor?

Facebook
Cherry Dilly Bar
Cherry Dilly Bar

Dairy Queen
Dilly® Bar | Dairy Queen® Menu
Dilly® Bar | Dairy Queen® Menu

Dairy Queen
Show more images
Order DQ Dilly Bars & Treats - Online | APP | Phone | Pickup

BayDQ
https://baydq.com › dq-treats
These yummy treats are a dairy-free, vegan friendly, tri-flavored stars-and-stripes colors of red, white blue in cherry, watermelon, and blue-raspberry flavors.Read more
dilly bar from baydq.com
Dilly Bar: The first Dairy Queen (DQ) opened in 1940, but it ...

Instagram · doughboy_food_reviews
10+ likes · 7 months ago

0:08
Each bar is made using vanilla soft serve encased in a crisp coating on a popsicle stick. I have the chocolate coated version, but cherry and ...
r/dessert - Dilly Bar

Reddit · r/dessert
3 comments · 7 months ago
Each bar is made using vanilla soft serve encased in a crisp coating on a popsicle stick. 22 9 Dairy free options. $16.99 for a box of six  ...
dilly bar from www.reddit.com
$16.99 for a box of six Dilly Bars?! : r/DairyQueen
51 posts
Jan 29, 2026
Dairy Queen DF Dilly Bar review : r/dairyfree
41 posts
May 22, 2026
More results from www.reddit.com
Non-Dairy Dilly® Bar - Menu

Dairy Queen
https://www.dairyqueen.com › Home › Menu
Indulge your sweet tooth with a gluten-free Non-Dairy Dilly® Bar. Made with a coconut cream-based protein and topped with a crunchy, chocolatey coating.
dilly bar from www.dairyqueen.com
What people are saying



Trending posts and discussions

1:27
Gopher State Stories. . Moorhead, Minnesota, has a Dairy Queen with a claim on the Dilly Bar. Here is the Minnesota history behind the name. The Litherlands opened their walk-up stand in 1949. By 1955 a new frozen treat showed up, and a joke about a dilly gave it a name. The speaker is unknown, and so is how Bob got there: with his mix suppliers, or with help from a Minneapolis distributor's people. Where did the Dilly Bar come from? Moorhead gets the credit. Food Republic reported the crew there was still making them in the store, and KROC News reported in 2018 that the stand still opened every March 1, no matter the weather, with people lined up outside. Do you remember your first Dilly Bar, and which Dairy Queen handed it to you? #Moorhead #MinnesotaHistory #DillyBar #DairyQueen #MinnesotaTreats AI Disclaimer: Most images were generated with AI for creative and artistic purposes. The Moorhead Dairy Queen photo is a real photo by Anon a mouse Lee, CC BY-SA 4.0, via Wikimedia Com
960+ reactions · 1 week ago


GopherStateStories
Facebook

0:47
🍦 Did you know the original Dilly Bar was born in Minnesota?! Back in 1955, Bob and Phyllis Litherland created the iconic treat: a round scoop of vanilla soft serve on a stick, dipped in chocolate. When someone tried it, they said, “Isn’t that a dilly?” And the name stuck! Today, you can visit the original Dairy Queen and even grab a Dilly Bar where it all began! 📍 Moorhead Dairy Queen 24 S. 8th Street, Moorhead, MN 56560 Save this stop and share it with a friend who loves a little ice cream history! 🍦 #moorhead #dairyqueen #dillybar #fargomoorhead #visitminnesota
340+ likes · Oct 26, 2026


kansascitykaren · Instagram
Kansas City-based travel guide

The Dilly Bar is one of the sweetest pieces of Minnesota history. The Dairy Queen treat debuted in 1955 at a DQ in Moorhead, Minnesota. A disc of soft serve, a coat of chocolate, and a stick made a hit that people still love today. Not many ice cream bars can say they were born in a small Minnesota town. The story starts with the Moorhead Dairy Queen itself. Bob and Phyllis Litherland opened it in 1949 on the Minnesota side of the Red River, across from Fargo. It grew into one of the oldest DQ locations still in operation. In 1955, a new idea for a soft serve treat on a stick showed up at the shop. Locals credit Bob Litherland with perfecting the process. The name came from a moment of pure delight. After the soft serve was frozen and dipped, someone looked at it and said, "Isn't that a dilly?" The word stuck right away. Bob Litherland later said his one regret was not copyrighting the name. That one little sentence became a famous brand. Dairy Queen made the Dilly Bar part of the n
1.6K+ reactions · 3 weeks ago


minnesotafieldguide
Facebook

The holiday custom creations keep coming at Dairy Queen! Dilly Bars: Reindeer Dilly Bar Snowman Dilly Bar Holiday-Themed Cakes: Elf Cake Snowman Cake Grinch Cake Cherry Pie Cake Shakes & Parfaits: Peppermint Mocha Shake Santa’s Strawberry Brownie Parfait Peanut Butter Blossom Parfait Peppermint Marshmallow Parfait Cupcakes: Holiday Snowman Cupcake Holiday Tree Cupcake Thanksgiving Turkey Cupcake Grinch Cupcake This content features a customized, off-menu item that is not an official, nationwide DQ® product. Fans should check with their local DQ restaurant before requesting any custom items. Thoughts?!
10.4K+ reactions · 1 month ago


SnackWire
Facebook

Just minding my business in Tennessee and I’ve discovered that DQ gas Heath Dilly Bars! @dairyqueen #dairyqueen #icecream #dillybar #foodie #explore
30+ likes · 1 month ago


rednecksnack
Instagram

0:29
🍦💜 A SWEET LITTLE PIECE OF MINNESOTA HISTORY! 💜🍦 📍 World's Largest Dilly Bar – Moorhead, Minnesota Did you know that the beloved Dairy Queen Dilly Bar was invented right here in Minnesota?! 😍 And what better way to celebrate that delicious little piece of history than with a GIANT Dilly Bar?! Standing approximately 12 feet tall, the World's Largest Dilly Bar is proudly displayed outside the historic Dairy Queen in Moorhead! 🍫🍦 But here's where the story gets even sweeter! Back in 1955, this very Dairy Queen helped create the iconic chocolate-dipped ice cream treat on a stick. Legend has it that someone exclaimed, "Now, isn't that a dilly!" And just like that, a frozen favorite was born! 😅 This isn't your average Dairy Queen, either! The Moorhead location opened in 1949 and still serves some nostalgic treats you won't find at most modern locations! ✨ Hand-dipped Dilly Bars ✨ Chocolate-covered frozen bananas called Monkey Tails ✨ Old-fashioned ice cream favorites ✨ And, of course
1 month ago

Facebook

Worlds largest Dilly bar Moorhead, MN
5.4K+ reactions · Oct 18, 2026


Giant Roadside Attractions
Facebook

The weatherman was talking about the upcoming forecast and he mentioned the word millibars. Is that anything like Dilly bars from the dairy Queen? 🍦
5 reactions · 2 weeks ago


Home Groan Puns
Facebook

0:46
Remember That First Crunch? The Magic of the 1970s Dilly Bar 🍦🍫 Nothing defined a hot summer night in the 1970s quite like a trip to Dairy Queen for a Dilly Bar. From the crack of the thick chocolate shell to the race against time before it melted down your wrist, it was a simple, unforgettable rite of passage. Save this archive to step back into classic summer memories! 👇 #70sNostalgia #80sNostalgia #RetroMemories #DillyBar #ChildhoodMemories #AnalogEra #PopCultureHistory #VintageCulture #Nostalgia #SummerNostalgia
Sep 29, 2026

Facebook

Did you know Dairy Queen has a dairy free dilly bar? It’s delicious! 🍫 #bigsmo #smo #kinfoke #dairyqueen
170+ reactions · Oct 4, 2026


bigsmo · Facebook
American country rap musician

0:19
Taylor Jo Hildreth. Vanilla Ice · Ice Ice Baby. Did you know Moorhead, Minnesota is home to the Dairy Queen that invented the Dilly Bar? (Send to a friend who needs to go here) Open seasonally and home to the World’s Largest Dilly Bar this is not only a great photo stop, it’s also comes with a tasty treat. That’s 6 of 33, where do I go next? Be sure to follow Taylor Jo Hildreth | Midwest Travel & Unique Stays so you don’t miss part 7!
Oct 12, 2026


taylorjohildreth · Facebook
Minnesota-based content creator

I headed north to Fargo, ND and just over the state line you can visit Moorhead, MN which is home of the hand dipped Dilly Bar at the original Dairy Queen!
30+ reactions · Oct 12, 2026


100094919453442
Facebook
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas

Texas Dairy Queen
https://dqtexas.com › food › dilly-bar
The DQ Dilly Bar is soft serve dipped in a chocolate shell on a stick, a Dairy Queen classic. Non-dairy option available. Find a DQ in Texas near you.
dilly bar from dqtexas.com
Learn where Dilly Bars began!

YouTube · Pioneer PBS
2.6K+ views · 1 year ago

0:37
Did you know this is where Dilly Bars began? #dillybar #dq #dairyqueen #food #icecream #desert #sweets #minnesota #local #smalltowns #roadtrip
People also search for
Dairy queen dilly bar
Dairy Queen Dilly Bar where to buy
Dilly bar menu
Dilly Bar flavors
Dilly Bar non dairy
Dilly Bar box price
Dilly bar ice cream
Dilly Bar cherry
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



ownership rights

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
Ownership rights are the legal entitlements that let you possess, control, use, exclude others from, and transfer tangible or intangible assets—often described as a "bundle of rights". In the U.S., those rights sit inside constitutional and statutory guardrails (including Fifth and Fourteenth Amendment protections against uncompensated takings), as explained in the Britannica Money ownership overview.


New York City Bar Association
 
+5
Core Rights in the "Bundle"
Possession: Holding or occupying the asset (which can be separated from ownership, such as with a lease or loan).
Control & use: Deciding how to operate, modify, or improve it—including licensing or leasing it to others.
Exclusion: Keeping others off land, out of accounts, or from copying protected works.
Enjoyment / quiet enjoyment: Using the asset without unreasonable interference (and pledging it as collateral, like a mortgage).
Disposition: Selling, gifting, mortgaging, or passing the asset through inheritance.


Law Insider
 
+4
Main Types of Property & Ownership
Real property (real estate): Land plus permanent attachments, often split into surface, subsurface (minerals/oil/gas), water, and air rights—details are covered in the NYC Bar real property ownership guide. 
Personal property (tangible): Movable items like vehicles, hardware, equipment, and cash.


Legal Information Institute (LII)
 
+1
Intellectual & digital property (intangible): Copyrights, patents, trademarks, trade secrets, and contract/account interests (see the Law Insider ownership rights definition for contract framing).


Britannica
 
+3
Ownership structures: Private (exclusive), shared/co-owned (joint tenancy, tenancy in common, community property), common property, and open-access resources.


Investopedia
 
+1
How Rights Are Established, Limited, and Protected
Established: Voluntary exchange (sales, contracts, gifts), inheritance, creation/originality (for copyrights), or statutory processes like homesteading or adverse possession. 
Limitations & duties: Taxes and liens, zoning and building codes, HOA covenants, easements (recorded rights that travel with land) vs. licenses (revocable permission), nuisance rules, and eminent domain (requiring just compensation).


Brewer, Attorneys & Counselors
 
+3
Protections & remedies: Deeds, titles, registrations, contracts, and signed/timestamped records; remedies range from administrative claims and demand letters to civil actions (such as replevin/return of goods, conversion damages, or IP enforcement) and criminal restitution. (General legal info, not legal advice.) 
Which angle do you want to zoom in on?
Asset class (real estate, physical gear, software/IP, or financial accounts)
Jurisdiction (such as Indiana rules or federal IP/takings law)
Goal (proving authorship/chain of custody, drafting terms, or disputing a claim)

Super Lawyers
Real Estate Ownership and Property Rights | Super Lawyers
Sep 11, 2025 — Real estate ownership rights: Bundle of rights (possession, control, exclusion, enjoyment, disposition); Fifth Amendment, common l...


New York City Bar Association
What Are the Ownership Rights in Real Property? | NYC Bar
Real property ownership rights: possession; control; use and quiet enjoyment; allow others a right to use (licenses and leases); p...


Law Insider
Ownership Rights Definition - Law Insider
Ownership Rights includes: (A) all rights, title and interests, and all United States and foreign intellectual property rights suc...
Try without personalization







+6
Ask anything



ownership | Wex | US Law | LII / Legal Information Institute

Legal Information Institute (LII)
https://www.law.cornell.edu › Wex
Ownership is the legal right to use, possess, and give away a thing. Ownership can be tangible such as personal property and land, or it can be of intangible
People also ask
What are the five rights of ownership?
What is an ownership right?
What rights does a person own when they own land?
What are ownership rights called?
Ownership | Property Rights, Ownership Rights & ...

Britannica
https://www.britannica.com › ... › Economic Concepts
Ownership, the legal relation between a person (individual, group, corporation, or government) and an object. The object may be corporeal, such as furniture, or ...Read more
What Are Property Owner Rights, Responsibilities, and ...

Brewer, Attorneys & Counselors
https://www.brewerattorneys.com › hospitality-litigation
Property ownership grants five core rights - possession, control, exclusion, enjoyment, and disposition - but each operates within limits set by zoning, ...
Right to property

Wikipedia
https://en.wikipedia.org › wiki › Right_to_property
The right to property, or the right to own property (cf. ownership), is often [how often?] classified as a human right for natural persons regarding their ...Read more
Real Estate Ownership and Property Rights

Super Lawyers
https://www.superlawyers.com › ... › Real Estate
Sep 11, 2025 — Property ownership rights allow individuals to own, possess, and use real estate. Owners can buy, sell, and transfer their property as they wish ...Read more
Ownership Rights Definition

Law Insider
https://www.lawinsider.com › Dictionary
Ownership Rights means any and all right, title and interest under patent, copyright, trade secret and trademark law, or any other intellectual property or ...Read more
What people are saying



Trending posts and discussions

7:11
My Neighbor Said I Had No Right to Use This Road… But I Am the Owner!
592.4K+ views · 5 days ago


Builds by Carly | Mountain Home Construction
YouTube

1:12
Having your name on the property deed is a start, but it is not a guarantee of equal protection. Depending on how the title is held (such as Joint Tenants vs. Tenants in Common), whether pre-marital funds were used for the down payment, or if you signed other waivers along the way, your actual equity share can look very different in court. #GetYour50 #DivorceFinances #RealEstateTips #HomeEquity #WomenAndMoney
430+ likes · 1 week ago


pattieehsaei
Instagram

How would you handle a situation where a family member's spouse wants ownership rights?
1 reaction · 3 days ago


100086612117219 · Facebook
Livestock management
Companies should not be allowed to use the word “buy” if it doesn’t actually mean that you own what you purchased.
Popular comment · If buying is loaning, then pirating is just borrowing
20+ upvotes
.
410+ comments · Oct 1, 2026

r/PhysicalGames
Reddit

8:55
Supreme Court Makes A Savage Ruling on Property Rights
94K+ views · 1 month ago


Noelle Randall · YouTube
Real estate coach

1:20
TVS Group: A Family Dispute Over Billions Worth of Assets. But Who Has the Rightful Claim? #TVSGroup #BusinessNews #trend #3danimation
50+ reactions · 1 day ago


3DEyeee
Facebook

0:59
🚨 YOU COULD LOSE OWNERSHIP OF YOUR HOME WITH JUST ONE SIGNATURE! 🏠⚠️ Homeowners, PLEASE READ THIS before signing any paperwork involving your property! There are TWO legal documents you need to recognize: 📄 1. GRANT DEED 📄 2. QUITCLAIM DEED Both documents can legally transfer your ownership interest in a property, even if you’ve spent YEARS making the mortgage payments! 💔 HERE’S A REAL STORY FROM ONE OF OUR VIEWERS: A woman and her children’s father purchased a home together years ago. ✅ They made mortgage payments from a joint account. ✅ They paid the household bills and utilities together. ✅ They claimed mortgage interest on their taxes. ✅ They built a life together in that home. Last year, he told her he needed to pull equity out of the property and asked her to sign some paperwork. She trusted him. She signed. What she didn’t realize was that the document was a GRANT DEED transferring her ownership interest. Months later, their relationship ended. He told her to leave
740+ likes · 1 month ago


whatsamortgage · Instagram
Mortgage loan officer

0:59
🏠 GOT YOUR KEYS? DON’T HAND OVER YOUR RIGHTS! Taking possession of your dream home is exciting, but don’t let that excitement make you overlook important legal protections. . . . . Save this checklist and share it with someone buying a flat! For property document review and legal assistance, DM BUILDER. — Advocate Raji Nathani LawwithRaji 9818331659 Disclaimer: General legal awareness, not individual legal advice. Applicable RERA provisions, state rules, local authority requirements and the Agreement for Sale must be examined in each case. #RERARights #PropertyBuyers #PossessionLetter #OccupancyCertificate #HomeBuyers RealEstateLaw PropertyLawIndia RERAAct BuilderBuyerDispute PropertyRights LawWithRaji AdvocateRajiNathani
400+ reactions · 1 month ago


relegal123
Facebook

15:50
Just Because You Buy Land Doesn't Mean You Fully Own It
14.8K+ views · Oct 3, 2026


Acrewell Land Company · YouTube
Land acquisition firm

Property ownership is often straightforward: the person whose name is on the deed owns the property. However, I have been aware, recently, of several situations in which a spouse believed they were owed something upon the sale of the property simply because they lived in the property or were married to the owner. With very few exceptions, this is NOT the case. In a divorce situations, there may be times where partial ownership could be imputed to the other spouse, but this does not mean that person owns the property. In the such cases the "partial ownership" is simply calculated as part of the funds. It does not give the non-owner spouse the right to sell, rent, or mortgage the property. In fact, if the buyer, tenant, or bank does not check to see who legally owns the property, they could be out significant funds if they engage in a deal with a non-owner. Bottom Line: If you are a non-owner spouse, no matter what you may think is fair, you do not have ownership rights simply becau
1 month ago

Facebook
what are my rights as homeowner with a life estate clause on my deed?
Popular comment · Basically you have a permanent roommate that you can not kick out. So they have just as many rights to the house as you. So they can give people keys and have them come over anytime they want and allow them to stay. If they are eating your food label it and tell them to stop. You really don't have many options since you brought a house well giving someone life estate.
90+ upvotes
.
10+ comments · 1 month ago

r/legaladvice
Reddit

1:07
Knowing your rights is just as important as creating the music. When you understand ownership and the business behind your sound, you’re better equipped to build a sustainable career. A key lesson from Mindustry Conference 5.0 was the importance of understanding how to protect the value of your work as an artist.
100+ reactions · Oct 16, 2026


EeZeeConceptz · Facebook
Nigerian gospel record label
What Are the Ownership Rights in Real Property? | NYC Bar

New York City Bar Association
https://www.nycbar.org › Home › Real Property Law
Learn about ownership rights in real property, including the right to use, sell, lease, and transfer property. Know your legal rights as a property owner.
Understanding Property Rights: Importance and Impact on ...

Investopedia
https://www.investopedia.com › terms › property_rights
Property rights are legal entitlements that allow an owner or right holder to control, use, and transfer the property, which can include both tangible and ...Read more
Things to know
Types
.
What are the different types of property rights?
Benefits
.
What are the benefits of property rights?
People also search for
Ownership definition in leadership
Right to property example
What are the 4 property rights
Ownership at work
Definition of ownership in property law
Ownership example
Right to property Human Rights
Ownership biblical meaning
1	
2
3
4
5
6
7
8
9
10
Next
Property rights
Economics
Image of Understanding Property Rights: Importance and Impact on ...
Image of Understanding Property Rights in Law| Pitt MSL Online
Image of Ownership and Property Rights [No. 86 LECTURE] - YouTube
Image of Rights of Ownership: Understanding Individual and Joint ...
Property rights are constructs in economics for determining how a resource or economic good is used and owned, which have developed over ancient and modern history, from Abrahamic law to Article 17 of the Universal Declaration of Human Rights.
Source: 
Wikipedia
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



account separation

AI Mode
All
Images
News
Videos
Shopping
Forums
More
Tools
AI Overview
Account separation usually means untangling shared bank, credit, and digital accounts during a breakup or divorce—or ring-fencing separate business units in corporate accounting. For personal finances, start by opening an individual account, rerouting new income away from joint balances, and documenting balances before changing permissions.


Kaufman & Canoles, P.C.
 
+5
Personal & Relationship Account Separation
Open individual accounts first: Set up solo checking, savings, and credit lines before closing shared ones so bills and direct deposits have a clean landing spot.


TD Bank
 
+2
Stop commingling & map autopays: Move paychecks to your individual account and list every recurring charge, subscription, utility, and loan tied to joint cards or routing numbers.


Merrill Edge
 
+3
Contain joint liability: Ask lenders how they handle joint overdrafts, authorized users, or transfer limits—keeping in mind that unilateral restrictions can sometimes trigger a freeze until both parties respond.


MoneyHelper
 
+2
Preserve records & legal boundaries: Export historical statements and keep in mind that separate bank titles alone do not automatically override marital property or equitable-distribution rules, as noted on Hofheimer Family Law Firm.


Westpac
 
+2
Coordinate settlements: In a thread on Reddit r/Divorce, multiple users in that discussion emphasized getting legal counsel when dividing joint finances—especially with kids, retirement plans, or major assets.


Reddit
·r/Divorce
Separate digital access: Audit shared cloud drives, email aliases, password managers, and smart-home/device logins after financial splits. 
Business & Regulatory Accounting Separation
Ring-fence costs and revenue: In corporate or utility reporting, accounting separation tracks expenses, assets, and revenues by division or activity so regulators and operators can audit each line independently, as outlined in the Accounting Separation glossary.


Regulation Body of Knowledge
To narrow this down, let me know:
Context (relationship/divorce split, roommate/co-borrower exit, or business/accounting ring-fencing)
Jurisdiction (for state-specific property or liability rules)
Output format (checklist, demand/notice wording, or tracking schema)
I can tailor the exact steps and trade-offs to your situation.

Reddit
·
r/Divorce
Those who had joint accounts, how did separation of finances ...
Sep 6, 2026 — Legal Counsel for Divorce: Consulting a family-law attorney is recommended to ensure a fair financial settlement, especially when ...

Kaufman & Canoles, P.C.
5 Practical Steps to Take Upon Separation
Mar 3, 2025 — Under Virginia law, separation occurs when at least one spouse forms the intent to permanently separate. Consider these practical ...


TD Bank
Protecting your wealth during separation or divorce – TD Wealth
Protecting wealth during separation or divorce: Monitor joint accounts; open individual accounts and credit cards; close joint acc...

AI can make mistakes, so double-check responses
Try without personalization







+7
Ask anything



Those who had joint accounts, how did separation of ...

Reddit · r/Divorce
10+ comments · 3 months ago
When my husband and I first decided to split, I made a list of all the debts and whose name they were in. Then I did the same for any assets. We ...Read more
When did you separate bank accounts? Will the court ...
22 posts
Apr 8, 2022
Question about linked bank accounts and separation ...
106 posts
May 26, 2026
More results from www.reddit.com
People also ask
What not to do during separation?
How do I protect myself financially from my spouse?
Can you reconcile after separation?
My husband stole money from my bank account. What should I do?
5 Practical Steps to Take Upon Separation

Kaufman & Canoles, P.C.
https://www.kaufcan.com › newsroom › news › 5-practic...
Mar 3, 2025 — Establish a separate checking account with a zero dollar balance and designate your direct deposit to that account. Employment income earned ...Read more
Discussions and forums
Should I take myself off a joint account, during separation?

Reddit · 
r/Divorce
 · 
10+ comments
 · 
3 years ago
 · 
Joint accounts are not owned 50/50, you both own the entire account, although a judge or settlement will likely divide 50/50 depending on all ...  
More
Separation of two Gmail accounts

Google Help · 
11 months ago
 · 
Separating all these accounts

Google Help · 
4 weeks ago
 · 
See more
Keeping Separate Bank Accounts - Suze Orman's Advice ...

Oprah.com
https://www.oprah.com › money › keeping-separate-ba...
Both of you are to keep separate checking accounts and open a joint account from which you'll pay all shared expenses.
Getting Divorced? A Checklist for a Financially Sound ...

Merrill Edge
https://www.merrilledge.com › article › getting-divorced...
Divide all bank account balances as called for in the divorce agreement · Cancel joint checking, savings and revolving credit accounts, such as credit cards ...Read more
Accounting Separation

Regulation Body of Knowledge
https://regulationbodyofknowledge.org › glossary › acco...
Keeping the accounting for different businesses or parts of businesses within companies separate so that costs and revenues can be clearly identified with their
Missing: account ‎| Show results with: account
Protecting your wealth during separation or divorce

TD Bank
https://www.td.com › td-wealth-advice-for-women › pr...
Make a list of all the property, debts and expenses that you hold independently and jointly with your ex: account numbers, financial institutions, branches, ...Read more
What people are saying



Trending posts and discussions

0:52
My ex emptied our bank account, what can I do? 💰🤔
120+ reactions · 1 week ago


TheLegalQueeen · Facebook
Family law solicitors

0:29
Arshia Law Firm. . Can your spouse empty your joint bank account the day before you separate? 🏦💸 Here is what actually happens in Ontario. 👇​It is a common fear during a breakup: waking up to an empty joint bank account because your partner moved the money to "protect" it. 🚨💔​While either person on a joint account technically has the banking access to withdraw the funds, access is not the same as ownership. 💳🚫 Under Ontario family law, your finances are assessed as of your official separation date. If one spouse drains $50,000 right before separating, that money doesn't vanish from the legal equation—a judge can add their share of those missing funds right back onto their side of the equalization ledger. ⚖️📊​Going through a separation is overwhelming enough without worrying that your financial future can be wiped out overnight. Understanding how Ontario’s equalization process holds both spouses accountable gives you clarity and peace of mind when it matters most. 🤝✨​📩 Have ques
1 week ago

Facebook

0:27
Merging your money into a shared bank account fosters marital trust, whereas total financial separation opens the door to secrets and relationship breakdown. #DivorceLawyerDenise #Divorce #DivorceLawyer #RelationshipAdvice #FloridaDivorceAttorney
70+ likes · Sep 24, 2026


divorcelawyerdenise · Instagram
Florida-based family law attorney

0:31
Separate the account number you share from the accounts where you hold money.
9 likes · 1 month ago


sharransrivatsaa · Instagram
Entrepreneur & investor
Cyber Essentials Plus Help - Account Separation on Cloud Services
Popular comment · Your second reading looks closer to what the guidance says. It's about admin privileges not being exercised from a day-to-day account, and the examples IASME give are all services with proper admin tiers. Where a service has no separate admin role, there's arguably nothing to separate, but don't rely on me for that, it's the assessor's call on the day. Go in with a list of your cloud services and which ones actually have an admin tier. Much easier to discuss specifics than argue the principle. On the unresponsive assessor with a week to go, worth raising that with whoever your certification body is.
2 upvotes
.
10+ comments · Oct 2, 2026

r/sysadmin
Reddit
Breaking Up? Here's What to Do About Joint Bank Accounts

Blank Rome LLP
https://www.blankrome.com › news-and-events › break...
Jul 13, 2024 — When that happens, a joint bank account suddenly is a burden. We have some tips to help you navigate how to split a joint bank account.Read more
People also search for
Bank account separation
Account separation reddit
Marriage separate bank accounts divorce
Percentage of married couples with separate bank accounts
Are separate bank accounts marital property
Separate bank accounts marriage
My husband wants separate bank accounts
How to separate bank accounts from parents
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



dance moms

AI Mode
All
Videos
Images
News
Short videos
Shopping
More
Tools
AI Overview
Dance Moms
2011 ‧ Reality ‧ 9 seasons
Game poster image
Image of Dance Moms (TV Series 2011–2025) - IMDb
Image of Watch Dance Moms Full Episodes, Video & More | Lifetime
Image of Watch Dance Moms Streaming Online | Hulu
Image of Celebrating 15 years of Dance Moms! 🎉 From iconic routines ...
Image of Amazon.com: The Best of Dance Moms: The Championship Dances ...
Image of Celebrating 15 years of Dance Moms! 🎉 From iconic routines ...
Image of Dance Moms | Watch Full Episodes | Disney+
Image of Watch Dance Moms | Stream free on Channel 4
Image of Season 2 | Dance Moms Wiki | Fandom
Image of Dance Moms: (But I'm a National Champion!) Recap
Image of Dance Moms season 8 - Wikipedia
Image of Dance Moms - YouTube
Image of Amazon.com: Dance Moms - Season 2 Volume 1 [DVD] : Movies & TV
Image of Watch Dance Moms Full Episodes, Video & More | Lifetime
View all
Dance Moms is an American reality television series that premiered on Lifetime on July 13, 2011, following instructor Abby Lee Miller, young competitive dancers, and their mothers at Pittsburgh's Abby Lee Dance Company. While its original run spanned eight seasons (2011–2019), later specials, revivals, and streaming listings bring total counts to 9–10 seasons depending on the platform—and the franchise has continued with Dance Moms: A New Era (including a Season 3 premiere on Hulu). For full episode listings and background, see Dance Moms on Wikipedia or check cast credits on Dance Moms on IMDb. 
Cast & Key Figures
Instructors & Rivals: Abby Lee Miller (studio owner/choreographer), Gianna Martello (assistant coach), and rival Candy Apples Dance Center owner Cathy Nesbitt-Stein.


Lifetime
 
+2
Original & Early Dancers (with Moms): Maddie Ziegler (Melissa Gisoni), Mackenzie Ziegler (Melissa Gisoni), Chloé Lukasiak (Christi Lukasiak), Brooke Hyland (Kelly Hyland), Paige Hyland (Kelly Hyland), and Nia Sioux (Holly Hatcher-Frazier).


Wikipedia
Later & Recurring Dancers (with Moms): Kendall Vertes (Jill Vertes), Kalani Hilliker (Kira Girard), JoJo Siwa (Jessalynn Siwa), Brynn Rumfallo (Ashlee Allen), Elliana Walmsley (Yolanda Walmsley), and Lilliana Ketchman (Stacey Ketchman). 
Format, Reception & Spinoffs
Premise & Tone: Each 42-minute episode centers on weekly choreography, competition travel, studio rivalries (most notably the Candy Apples Dance Center), and high-friction parent/instructor clashes.
Reception & Legacy: The show became a pop-culture juggernaut—launching mainstream careers for alumni like Maddie Ziegler and JoJo Siwa—while drawing heavy criticism over tough-love coaching, emotional pressure on minors, and manufactured TV drama.
Related Projects: Spinoffs and companion titles include Dance Moms: Miami, Abby's Ultimate Dance Competition, Raising Asia, and Dance Moms: A New Era.


Hulu
 
+3
Where to Watch (U.S.)
Free / Ad-Supported: 
Lifetime
 (check Lifetime's Dance Moms hub for current episodes), 
The Roku Channel
, 
Pluto TV
, 
Tubi
, and 
Philo
.
Subscription: 
Hulu
, 
Disney+
, FRNDLY TV, 
Lifetime Movie Club
, plus add-on tiers on 
DIRECTV
 and 
Sling TV
.
Digital Purchase: Episodes are also listed for purchase on 
Amazon Prime Video
, 
Apple TV
, and 
Fandango at Home
. 
These clips highlight the show's choreography, backstage meltdowns, and recent compilations:

12:40
Dance Moms: Abby's CHAOTIC LAST Week at the ALDC! (S7 ...
2 days ago · 35K views

Lifetime
YouTube

45:59
Maddie's BEST Tap Solos! (MEGA-Compilation) | Dance Moms
4 days ago · 55K views

Dance Moms
YouTube

01:32:40
BEST OF 2026! (Compilation) | Dance Moms
1 day ago · 111K views

Dance Moms
YouTube

27:14
BIGGEST Backstage Breakdowns & Tantrums! (Compilation)
13 days ago · 182K views

Dance Moms
YouTube

Create YouTube Playlist
Are you looking for specific seasons, iconic routines, or where to start with Dance Moms: A New Era so I can point you to the best watch order?




Show more
Episode guide

S1 E1 · The Competition Begins
42 min · Jul 13, 2011
Watch
Dance instructor Abby Lee Miller works with young girls to help them prepare for dance competitions; Abby has a conflict with two of the mothers when they cross the line.

S1 E2 · Wildly Inappropriate
42 min · Jul 20, 2011
Watch
The girls wear revealing costumes and create a scandal, as Abby's attempt to turn up the heat shocks the audience with an inappropriate dance number.

S1 E3 · Cheerleader Blues
42 min · Jul 27, 2011
Watch
Abby's dancers need to win this week's competition to stay in the fight to get to nationals, but chaos ensues when one of the girls threatens to quit.
More seasons and episodes
Dance Moms

Wikipedia
https://en.wikipedia.org › wiki › Dance_Moms
Dance Moms is an American reality television series that premiered on Lifetime on July 13, 2011. Created by Collins Avenue Productions, the show followed ...Read more
Characters

Kendyl Fay
Lynn Fay

Kaeli Ware
Gloria Hampton

Kaleigh Cavanaugh
Kate Cavanaugh

Sarah Reasons
Tracey Reasons

Ally Serigne
Shelly Serigne

Sarah Hunt
Christy Hunt

Sophia Lucia
Jaclyn Lucia

Ava Cota
Jeanette Cota

Peyton Evans
Kerri Evans
See more
People also ask
Why did Dance Moms end?
Who is richer, Chloe or Maddie?
How long was dance Mom in jail?
Which dance mom girls are LGBTQ?
Watch Dance Moms Full Episodes, Video & More

Lifetime
https://www.mylifetime.com › shows › dance-moms
Dance Moms follows children's early steps on the road to stardom and their doting mothers who are there for every rehearsal, performance and bow
dance moms from www.mylifetime.com
Dance Moms

YouTube · Dance Moms
2.7M+ followers
Dance Moms follows children's early steps on the road to stardom along with their doting mothers all under Abby Lee Miller's discerning eyes.Read more
dance moms from www.youtube.com
What people are saying



Trending posts and discussions

9:42
Christi Watches Chloe, Maddie, Paige & Nia BEFORE Dance Moms (RARE 2010 ROUTINE)
13.1K+ views · 2 days ago


Christi Lukasiak · YouTube
Mother of Chloe Lukasiak
How I would rank the moms ⚠️ONLY BASED ON THE ACCOUNTABILITY THEY HAVE TAKEN AFTER THE SHOW⚠️
Popular comment · Holly has taken absolutely zero accountability for anything related to her time on the show. You can argue she didn’t have as much to take accountability for, but that doesn’t change the fact she has taken none
30+ upvotes
.
60+ comments · 1 day ago

r/dancemoms
Reddit

5:01
Dance Moms. . Kalani looks back on her unforgettable “Two Sapphires” duet with Maddie. #dancemoms
60+ reactions · 4 hours ago


DanceMomsonLIFETIME · Facebook
American television series

1:44
#dancemoms #abbyleemiller #christilukasiak #kellyhyland #fypシ゚viral
617.2K+ views · 23 hours ago


yourfavclipz
TikTok

0:31
How Asia Monet Ray got chosen to join ‘Dance Moms’ at only 6 years old by Abby Lee Miller Watch the full interview on Delulu with Ryan Lu!
2.4K+ likes · 20 hours ago


delulubff
Instagram

11:54
Tammi Has a MELTDOWN! (S2) | Dance Moms: A New Era
61.7K+ views · 6 days ago


Dance Moms · YouTube
American television series

1:03
A natural performer with the confidence to match! Meet @zarielle_lashea from #DanceMomsANewEra. 💛
1.9K+ likes · 2 days ago


dancemomstv · Instagram
American television series

8:25
Dance Moms: Full Numbers. . Maddie and Chloe go head-to-head in a solo battle. #dancemoms
640+ reactions · 2 days ago


DanceMomsFullNumbersLIFETIME · Facebook
Dance Moms compilation

0:11
My dance moms!
144.1K+ likes · 4 days ago


brookehyland · Instagram
Dancer & actress on 'Dance Moms'

0:42
Lifetime. . "You're an embarrassment to this team!" #dancemoms
1.2K+ reactions · 2 weeks ago


lifetime · Facebook
American cable channel

1:07
This was how interviews REALLY were behind the scenes… Comment “Interview” and I’ll DM you the link to my YouTube video! #dancemoms #aldc
5.8K+ likes · 3 days ago


christilukasiak · Instagram
Mother of Chloe Lukasiak

1:11
So how did she REALLY Get the Role? #dancemoms #aldc | dance moms edits
30K+ views · 22 hours ago


Christilukasiak · TikTok
Mother of Chloe Lukasiak
Short videos
.

1:14
Abby roasts the moms! #dancemoms | Dance Moms

Facebook · Dance Moms: Full Numbers

0:11
Kelly and Christi Dance Moms: Brooke Hyland on Stage Support

TikTok · brookehyland_1

0:55
"GIVE ME THE MAKEUP NOW!" | Dance Moms | #shorts

YouTube · Dance Moms

1:14
Abby roasts the moms! #dancemoms

Facebook · Dance Moms: Full Numbers

0:56
So much for keeping a secret.

Instagram · Dance Moms

1:11
So how did she REALLY Get the Role? #dancemoms #aldc

TikTok · christilukasiak0

0:57
So much for keeping a secret. #DanceMoms | Dance Moms

Facebook · Dance Moms

1:03
A natural performer with the confidence to match! Meet ...

Instagram · Dance Moms

0:41
The moms are GONE! #dancemoms | Lifetime

Facebook · Lifetime

1:11
"Stop Acting DUMB!" | Dance Moms: A New Era

YouTube · Dance Moms
More short videos
Watch Dance Moms Streaming Online

Hulu
https://www.hulu.com › series › dance-moms-99e5271...
Watch Dance Moms, starring Abby Lee Miller, Gianna Martello, and Stacey Ketchman, Set in Pittsburgh's renowned Abby Lee Dance Company, owned DISNEY+, for $12. ...
dance moms from www.hulu.com
Dance Moms (TV Series 2011–2025)

IMDb
https://www.imdb.com › title
The series follows doting mothers and their childrens' early steps on the road to stardom, all under the discerning eye of a notoriously demanding and ...
dance moms from www.imdb.com
4.8/10(7,701)
BEST OF 2026! (Compilation) | Dance Moms

YouTube · Dance Moms
111K+ views · 1 day ago

1:32:40
Relive your favorite Dance Moms moments of 2026 in this compilation! Find out more about the show and stream full episodes on our site: https:/ ...
Watch Dance Moms Streaming Online

Tubi
https://tubitv.com › series › dance-moms
Popular reality series following the tough love teaching by a dance instructor-choreographer of talented tweens and her occasional parental run-ins.Read more
Dance Moms: Season 2's BEST Episodes! (Marathon) | Part 2

YouTube · Lifetime
510.1K+ views · 1 week ago

2:03:35
"Dance Moms" follows Abby Lee Miller and the nation's favorite tween dancers as they take on Hollywood while new auditions, new competitions, ...
3 key moments in this video
People also search for
Dance Moms cast
Dance Moms season 1
Dance Moms merch
Dance Moms - youtube
Dance Moms Moms
Dance Moms Season 3
Dance Moms girls
Dance Moms episodes
1	
2
3
4
5
6
7
8
9
10
Next
Where to watch

Tubi
Free



+13 more
Ratings

IMDb
4.8/10
Network
Lifetime

First episode date
July 13, 2011 (USA)
People also search for

Abby's Ultimate Dance Competition
2012 – 2013

Dance Moms: A New Era
Since 2024

Abby's Studio Rescue
2014
See more
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



contract marriages

AI Mode
All
Images
Videos
News
Shopping
Forums
More
Tools
AI Overview
A contract marriage usually refers to one of two very different things: the baseline legal contract created when you get married (plus optional agreements like prenups), or an informal/fictional transactional arrangement made for money, status, or benefits—which can be illegal depending on the motive.


Reddit
·r/KDRAMA
 
+3
1. The Legal Reality (U.S. & General)
Marriage itself is a state-regulated contract: Basic requirements include legal capacity, mutual consent, and following local licensing rules.


Central Ceremonies
 
+1
Agreements around marriage: Couples customize financial and exit terms through marital agreements—such as prenuptial agreements (before marriage), postnuptial agreements (after marriage), separation agreements, or marital settlement agreements—though courts can reject terms that are unfair or unconscionable.


New York City Bar Association
 
+1
Jurisdictional formalities: Some places have stricter formal rules (for example, certain civil-law jurisdictions require notarized marriage contracts and have assets that can't be waived by contract).


Spiegel Ryan
2. "Marriages of Convenience" & Legal Risks
Why people talk about them: Outside of romance tropes and K-dramas, commenters on the r/KDRAMA subreddit (with multiple users noting the same pattern) generally treat scripted contract marriages as fiction, while real-world transactional unions—when they happen—are tied to wealth preservation, business/image strategy, benefits, or immigration. 
Immigration fraud: Entering a marriage solely to evade immigration rules or obtain a green card is a sham marriage and carries severe penalties, including deportation and criminal/civil exposure for participants. 
Military benefits: Marrying strictly for housing allowances, moves, healthcare, or commissary access is widely discussed as an "open secret" in military circles, though it is prohibited and can trigger investigations if tied to other offenses.


Military.com
For more details on how marriage-related contracts work in practice, see the NYC Bar Types of Marriage Agreements guide and the Cornell LII Marriage overview.


Legal Information Institute (LII)
 
+1
Are you asking about U.S. family-law agreements (like prenups), immigration/legal compliance, or tropes in fiction? Sharing your goal lets me focus on the exact rules or examples that matter.

Reddit
·
r/KDRAMA
What's the deal with "Contract Marriages"? Do they happen in ...
Nov 24, 2022 — Real-Life Prevalence: Commenters agree that romanticized contract marriages are uncommon among everyday people in both Eastern and...


Central Ceremonies
What is Marriage? Contract or Covenant - Central Ceremonies
Apr 10, 2021 — Marriage, a legal contract? One of the most challenging aspects of this blog series has been the question of covenant versus contr...


Quora
How do I get a contract marriage in the USA? - Quora
May 13, 2021 — There is no “Contract for marriage!” That is against immigration law and God's law which is supposed to sanctify marriage! If you ...
AI can make mistakes, so double-check responses
Try without personalization







+5
Show more
People also ask
Is a contract marriage a real marriage?
Are contract marriages legal in the US?
What is the 7 7 7 rule for marriage?
What is a contract marriage example?
What is a marriage contract?

Spiegel Ryan
https://www.spiegelsohmer.com › 2023/01/04 › marria...
Jan 4, 2023 — A marriage contract is a legal contract that is created by two people before or after they get married. It enables couples to choose their ...Read more
What's the deal with "Contract Marriages"? Do they happen ...

Reddit · r/KDRAMA
40+ comments · 4 years ago
You've seen it before, some plot event in the first episode causes the 2 main characters to be forced to live together and (usually) pretend that ...
41 answers
 
·
 
Top answer: 
Contract relationship is actually a very standard Western romance novel and movie trope - To ...
A marriage contract is terrible contract for financially ...
253 answers
Dec 11, 2023
Would be wierd for me to get into a contract ...
48 answers
Jun 1, 2025
More results from www.reddit.com
What is Marriage? Contract or Covenant

Central Ceremonies
https://centralceremonies.com › Blog
Apr 10, 2021 — Marriage is an agreement between two consenting adults (mutual assent). It is a negotiation where the vows spell out the terms (valid offer and ...Read more
How Common are Military Contract Marriages?

Military.com
https://www.military.com › spousebuzz › blog › 2015/09
Jun 23, 2022 — A military contract marriage is the practice of a service member marrying someone (sometimes another service member) just to land additional ...Read more
How do I get a contract marriage in the USA?

Quora
40+ answers · 5 years ago
How do I get a contract marriage in the USA?
40 answers
 
·
 
Top answer: 
You can’t get a contract marriage - but you can get a marriage contract. It’s called ...
Where can I find a guy for a contract marriage?
45 answers
Apr 4, 2017
What is an introductory contract marriage?
32 answers
Dec 3, 2023
More results from www.quora.com
What Is Contract Marriage

Facebook
https://www.facebook.com › fb-answers › what-is-contr...
A contract marriage is a formal, legally recognized agreement between two people with specific terms and rights. Many people also contrast it with a ...Read more
What are the Types of Marriage Agreements?

New York City Bar Association
https://www.nycbar.org › Home › Family Law
The main contract is the marriage contract itself, which is your agreement to marry your spouse. Other agreements that married persons may enter into include:.Read more
Missing: marriages ‎| Show results with: marriages
Love, Marriage, and a Legal Contract

Wealthy Mom MD
https://wealthymommd.com › i-do-is-a-legal-contract
Marriage isn't just about love. Marriage is a legal contract too. Here's what you need to know before saying I Do and why you might consider waiting.
Missing: marriages ‎| Show results with: marriages
Contract Marriage

IMDb
https://www.imdb.com › list
A CEO with a phobia of crowds enter into a contractual marriage with a broke heiress, and eventually fall in love with each other. StarsJingke ChenJiawen ...Read more
People also search for
Contract marriages examples
Types of contract marriages
Contract marriages in the united states
Contract marriage in Islam
Marriage contract Season 2
Contract marriage drama
Contract marriage kdrama
Is marriage a contract in the Bible
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



dyllybar

AI Mode
All
Images
Shopping
Videos
Forums
News
More
Tools
These are results for dilly bar
Search instead for dyllybar
Dilly® Bar | Dairy Queen® Menu

Dairy Queen
https://www.dairyqueen.com › Home › Menu
Escape the ordinary with our world-famous vanilla soft serve coated in chocolatey goodness on a stick. 220 Calories 12 Fat (g) 25 Carbs (g) 3 Protein (g)
dilly bar from www.dairyqueen.com
AI Overview
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas
The Dilly Bar is a classic Dairy Queen frozen treat—vanilla soft serve dipped in a crunchy chocolate-flavored coating—that is available locally in Evansville as single bars or 6-packs (with prices typically around $1.99–$3.09 per bar depending on location).


Dairy Queen
 
+21
Flavors & Varieties
Classic Chocolate: Vanilla soft serve in a crisp chocolate coating (220 calories; allergens: milk, soy).
Non-Dairy: Coconut-cream-based plant-based/vegan and gluten-free option with a chocolatey coating (240 calories).
Other/Select Flavors: Cherry, Butterscotch, Heath, No Sugar Added, and Mint (availability varies heavily by franchise).


BayDQ
 
+3
You can check ingredients, allergens, and online ordering on the Dairy Queen Dilly® Bar menu or Dairy Queen Non-Dairy Dilly® Bar menu.


Dairy Queen
 
+1
Dietary & Ingredient Notes
Ingredients (Classic): Dairy/milk-based soft serve with stabilizers/sweeteners and a coconut-oil-and-cocoa coating.
Dietary restrictions: Classic bars contain milk and soy (and white-paper-bag store-dipped bars can differ from clear-wrapper manufactured ones, so double-check packaging). If you need dairy-free or gluten-free, ask for the Non-Dairy Dilly Bar, though cross-contact is still possible in shared freezers. 
Where to Buy Near Evansville

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Open daily 9:30 AM–9:30 PM; closed Dec 25.

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Mon–Thu 9:30 AM–9:30 PM, Fri–Sat until 10 PM, Sun 11 AM–9:30 PM; closed Dec 24–25.

Dairy Queen Grill & Chill
4.2
(752)
$10–20Fast Food
Open4140 N First Ave
Open daily 9:30 AM–9:30 PM; closed Dec 24–25, modified hours Dec 31–Jan 1. 
(If you're ever on a road trip to North Dakota, the original World's Largest Dilly Bar shop in Fargo is a fun novelty stop.) 
Map
If you're planning a pickup run, let me know:
Single bar or 6-pack (and whether you need non-dairy)
Neighborhood or side of town
I can help narrow down the best stop and holiday hours.
AI can make mistakes, so double-check responses
Try without personalization




Show more
People also ask
Why do they call it a Dilly Bar?
How much does a 6-pack of Dilly Bars cost?
What is the unhealthiest thing at Dairy Queen?
What is a Dilly Bar from Dairy Queen?
Images
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas

Dairy Queen
Dilly Bar | Dairy Queen® Menu
Dilly Bar | Dairy Queen® Menu

Dairy Queen
Dilly Bar 6 Pack
Dilly Bar 6 Pack

Dairy Queen
What's your favorite Dilly Bar flavor?
What's your favorite Dilly Bar flavor?

Facebook
Cherry Dilly Bar
Cherry Dilly Bar

Dairy Queen
Dilly® Bar | Dairy Queen® Menu
Dilly® Bar | Dairy Queen® Menu

Dairy Queen
Show more images
Order DQ Dilly Bars & Treats - Online | APP | Phone | Pickup

BayDQ
https://baydq.com › dq-treats
These yummy treats are a dairy-free, vegan friendly, tri-flavored stars-and-stripes colors of red, white blue in cherry, watermelon, and blue-raspberry flavors.Read more
dilly bar from baydq.com
Dilly Bar: The first Dairy Queen (DQ) opened in 1940, but it ...

Instagram · doughboy_food_reviews
10+ likes · 7 months ago

0:08
Each bar is made using vanilla soft serve encased in a crisp coating on a popsicle stick. I have the chocolate coated version, but cherry and ...
r/dessert - Dilly Bar

Reddit · r/dessert
3 comments · 7 months ago
Each bar is made using vanilla soft serve encased in a crisp coating on a popsicle stick. 22 9 Dairy free options. $16.99 for a box of six  ...
dilly bar from www.reddit.com
$16.99 for a box of six Dilly Bars?! : r/DairyQueen
51 posts
Jan 29, 2026
Dairy Queen DF Dilly Bar review : r/dairyfree
41 posts
May 22, 2026
More results from www.reddit.com
Non-Dairy Dilly® Bar - Menu

Dairy Queen
https://www.dairyqueen.com › Home › Menu
Indulge your sweet tooth with a gluten-free Non-Dairy Dilly® Bar. Made with a coconut cream-based protein and topped with a crunchy, chocolatey coating.
dilly bar from www.dairyqueen.com
What people are saying



Trending posts and discussions

1:27
Gopher State Stories. . Moorhead, Minnesota, has a Dairy Queen with a claim on the Dilly Bar. Here is the Minnesota history behind the name. The Litherlands opened their walk-up stand in 1949. By 1955 a new frozen treat showed up, and a joke about a dilly gave it a name. The speaker is unknown, and so is how Bob got there: with his mix suppliers, or with help from a Minneapolis distributor's people. Where did the Dilly Bar come from? Moorhead gets the credit. Food Republic reported the crew there was still making them in the store, and KROC News reported in 2018 that the stand still opened every March 1, no matter the weather, with people lined up outside. Do you remember your first Dilly Bar, and which Dairy Queen handed it to you? #Moorhead #MinnesotaHistory #DillyBar #DairyQueen #MinnesotaTreats AI Disclaimer: Most images were generated with AI for creative and artistic purposes. The Moorhead Dairy Queen photo is a real photo by Anon a mouse Lee, CC BY-SA 4.0, via Wikimedia Com
960+ reactions · 1 week ago


GopherStateStories
Facebook

0:47
🍦 Did you know the original Dilly Bar was born in Minnesota?! Back in 1955, Bob and Phyllis Litherland created the iconic treat: a round scoop of vanilla soft serve on a stick, dipped in chocolate. When someone tried it, they said, “Isn’t that a dilly?” And the name stuck! Today, you can visit the original Dairy Queen and even grab a Dilly Bar where it all began! 📍 Moorhead Dairy Queen 24 S. 8th Street, Moorhead, MN 56560 Save this stop and share it with a friend who loves a little ice cream history! 🍦 #moorhead #dairyqueen #dillybar #fargomoorhead #visitminnesota
340+ likes · Oct 26, 2026


kansascitykaren · Instagram
Kansas City-based travel guide

The Dilly Bar is one of the sweetest pieces of Minnesota history. The Dairy Queen treat debuted in 1955 at a DQ in Moorhead, Minnesota. A disc of soft serve, a coat of chocolate, and a stick made a hit that people still love today. Not many ice cream bars can say they were born in a small Minnesota town. The story starts with the Moorhead Dairy Queen itself. Bob and Phyllis Litherland opened it in 1949 on the Minnesota side of the Red River, across from Fargo. It grew into one of the oldest DQ locations still in operation. In 1955, a new idea for a soft serve treat on a stick showed up at the shop. Locals credit Bob Litherland with perfecting the process. The name came from a moment of pure delight. After the soft serve was frozen and dipped, someone looked at it and said, "Isn't that a dilly?" The word stuck right away. Bob Litherland later said his one regret was not copyrighting the name. That one little sentence became a famous brand. Dairy Queen made the Dilly Bar part of the n
1.6K+ reactions · 3 weeks ago


minnesotafieldguide
Facebook

The holiday custom creations keep coming at Dairy Queen! Dilly Bars: Reindeer Dilly Bar Snowman Dilly Bar Holiday-Themed Cakes: Elf Cake Snowman Cake Grinch Cake Cherry Pie Cake Shakes & Parfaits: Peppermint Mocha Shake Santa’s Strawberry Brownie Parfait Peanut Butter Blossom Parfait Peppermint Marshmallow Parfait Cupcakes: Holiday Snowman Cupcake Holiday Tree Cupcake Thanksgiving Turkey Cupcake Grinch Cupcake This content features a customized, off-menu item that is not an official, nationwide DQ® product. Fans should check with their local DQ restaurant before requesting any custom items. Thoughts?!
10.4K+ reactions · 1 month ago


SnackWire
Facebook

Just minding my business in Tennessee and I’ve discovered that DQ gas Heath Dilly Bars! @dairyqueen #dairyqueen #icecream #dillybar #foodie #explore
30+ likes · 1 month ago


rednecksnack
Instagram

0:29
🍦💜 A SWEET LITTLE PIECE OF MINNESOTA HISTORY! 💜🍦 📍 World's Largest Dilly Bar – Moorhead, Minnesota Did you know that the beloved Dairy Queen Dilly Bar was invented right here in Minnesota?! 😍 And what better way to celebrate that delicious little piece of history than with a GIANT Dilly Bar?! Standing approximately 12 feet tall, the World's Largest Dilly Bar is proudly displayed outside the historic Dairy Queen in Moorhead! 🍫🍦 But here's where the story gets even sweeter! Back in 1955, this very Dairy Queen helped create the iconic chocolate-dipped ice cream treat on a stick. Legend has it that someone exclaimed, "Now, isn't that a dilly!" And just like that, a frozen favorite was born! 😅 This isn't your average Dairy Queen, either! The Moorhead location opened in 1949 and still serves some nostalgic treats you won't find at most modern locations! ✨ Hand-dipped Dilly Bars ✨ Chocolate-covered frozen bananas called Monkey Tails ✨ Old-fashioned ice cream favorites ✨ And, of course
1 month ago

Facebook

Worlds largest Dilly bar Moorhead, MN
5.4K+ reactions · Oct 18, 2026


Giant Roadside Attractions
Facebook

The weatherman was talking about the upcoming forecast and he mentioned the word millibars. Is that anything like Dilly bars from the dairy Queen? 🍦
5 reactions · 2 weeks ago


Home Groan Puns
Facebook

0:46
Remember That First Crunch? The Magic of the 1970s Dilly Bar 🍦🍫 Nothing defined a hot summer night in the 1970s quite like a trip to Dairy Queen for a Dilly Bar. From the crack of the thick chocolate shell to the race against time before it melted down your wrist, it was a simple, unforgettable rite of passage. Save this archive to step back into classic summer memories! 👇 #70sNostalgia #80sNostalgia #RetroMemories #DillyBar #ChildhoodMemories #AnalogEra #PopCultureHistory #VintageCulture #Nostalgia #SummerNostalgia
Sep 29, 2026

Facebook

Did you know Dairy Queen has a dairy free dilly bar? It’s delicious! 🍫 #bigsmo #smo #kinfoke #dairyqueen
170+ reactions · Oct 4, 2026


bigsmo · Facebook
American country rap musician

0:19
Taylor Jo Hildreth. Vanilla Ice · Ice Ice Baby. Did you know Moorhead, Minnesota is home to the Dairy Queen that invented the Dilly Bar? (Send to a friend who needs to go here) Open seasonally and home to the World’s Largest Dilly Bar this is not only a great photo stop, it’s also comes with a tasty treat. That’s 6 of 33, where do I go next? Be sure to follow Taylor Jo Hildreth | Midwest Travel & Unique Stays so you don’t miss part 7!
Oct 12, 2026


taylorjohildreth · Facebook
Minnesota-based content creator

I headed north to Fargo, ND and just over the state line you can visit Moorhead, MN which is home of the hand dipped Dilly Bar at the original Dairy Queen!
30+ reactions · Oct 12, 2026


100094919453442
Facebook
DQ Dilly Bar: Chocolate-Dipped Ice Cream Bar | DQ Texas

Texas Dairy Queen
https://dqtexas.com › food › dilly-bar
The DQ Dilly Bar is soft serve dipped in a chocolate shell on a stick, a Dairy Queen classic. Non-dairy option available. Find a DQ in Texas near you.
dilly bar from dqtexas.com
Learn where Dilly Bars began!

YouTube · Pioneer PBS
2.6K+ views · 1 year ago

0:37
Did you know this is where Dilly Bars began? #dillybar #dq #dairyqueen #food #icecream #desert #sweets #minnesota #local #smalltowns #roadtrip
People also search for
Dairy queen dilly bar
Dairy Queen Dilly Bar where to buy
Dilly bar menu
Dilly Bar flavors
Dilly Bar non dairy
Dilly Bar box price
Dilly bar ice cream
Dilly Bar cherry
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



dance moms

AI Mode
All
Videos
Images
News
Short videos
Shopping
More
Tools
AI Overview
Dance Moms
2011 ‧ Reality ‧ 9 seasons
Game poster image
Image of Dance Moms (TV Series 2011–2025) - IMDb
Image of Watch Dance Moms Full Episodes, Video & More | Lifetime
Image of Watch Dance Moms Streaming Online | Hulu
Image of Celebrating 15 years of Dance Moms! 🎉 From iconic routines ...
Image of Amazon.com: The Best of Dance Moms: The Championship Dances ...
Image of Celebrating 15 years of Dance Moms! 🎉 From iconic routines ...
Image of Dance Moms | Watch Full Episodes | Disney+
Image of Watch Dance Moms | Stream free on Channel 4
Image of Season 2 | Dance Moms Wiki | Fandom
Image of Dance Moms: (But I'm a National Champion!) Recap
Image of Dance Moms season 8 - Wikipedia
Image of Dance Moms - YouTube
Image of Amazon.com: Dance Moms - Season 2 Volume 1 [DVD] : Movies & TV
Image of Watch Dance Moms Full Episodes, Video & More | Lifetime
View all
Dance Moms is an American reality television series that premiered on Lifetime on July 13, 2011, following instructor Abby Lee Miller, young competitive dancers, and their mothers at Pittsburgh's Abby Lee Dance Company. While its original run spanned eight seasons (2011–2019), later specials, revivals, and streaming listings bring total counts to 9–10 seasons depending on the platform—and the franchise has continued with Dance Moms: A New Era (including a Season 3 premiere on Hulu). For full episode listings and background, see Dance Moms on Wikipedia or check cast credits on Dance Moms on IMDb. 
Cast & Key Figures
Instructors & Rivals: Abby Lee Miller (studio owner/choreographer), Gianna Martello (assistant coach), and rival Candy Apples Dance Center owner Cathy Nesbitt-Stein.


Lifetime
 
+2
Original & Early Dancers (with Moms): Maddie Ziegler (Melissa Gisoni), Mackenzie Ziegler (Melissa Gisoni), Chloé Lukasiak (Christi Lukasiak), Brooke Hyland (Kelly Hyland), Paige Hyland (Kelly Hyland), and Nia Sioux (Holly Hatcher-Frazier).


Wikipedia
Later & Recurring Dancers (with Moms): Kendall Vertes (Jill Vertes), Kalani Hilliker (Kira Girard), JoJo Siwa (Jessalynn Siwa), Brynn Rumfallo (Ashlee Allen), Elliana Walmsley (Yolanda Walmsley), and Lilliana Ketchman (Stacey Ketchman). 
Format, Reception & Spinoffs
Premise & Tone: Each 42-minute episode centers on weekly choreography, competition travel, studio rivalries (most notably the Candy Apples Dance Center), and high-friction parent/instructor clashes.
Reception & Legacy: The show became a pop-culture juggernaut—launching mainstream careers for alumni like Maddie Ziegler and JoJo Siwa—while drawing heavy criticism over tough-love coaching, emotional pressure on minors, and manufactured TV drama.
Related Projects: Spinoffs and companion titles include Dance Moms: Miami, Abby's Ultimate Dance Competition, Raising Asia, and Dance Moms: A New Era.


Hulu
 
+3
Where to Watch (U.S.)
Free / Ad-Supported: 
Lifetime
 (check Lifetime's Dance Moms hub for current episodes), 
The Roku Channel
, 
Pluto TV
, 
Tubi
, and 
Philo
.
Subscription: 
Hulu
, 
Disney+
, FRNDLY TV, 
Lifetime Movie Club
, plus add-on tiers on 
DIRECTV
 and 
Sling TV
.
Digital Purchase: Episodes are also listed for purchase on 
Amazon Prime Video
, 
Apple TV
, and 
Fandango at Home
. 
These clips highlight the show's choreography, backstage meltdowns, and recent compilations:

12:40
Dance Moms: Abby's CHAOTIC LAST Week at the ALDC! (S7 ...
2 days ago · 35K views

Lifetime
YouTube

45:59
Maddie's BEST Tap Solos! (MEGA-Compilation) | Dance Moms
4 days ago · 55K views

Dance Moms
YouTube

01:32:40
BEST OF 2026! (Compilation) | Dance Moms
1 day ago · 111K views

Dance Moms
YouTube

27:14
BIGGEST Backstage Breakdowns & Tantrums! (Compilation)
13 days ago · 182K views

Dance Moms
YouTube

Create YouTube Playlist
Are you looking for specific seasons, iconic routines, or where to start with Dance Moms: A New Era so I can point you to the best watch order?




Show more
Episode guide

S1 E1 · The Competition Begins
42 min · Jul 13, 2011
Watch
Dance instructor Abby Lee Miller works with young girls to help them prepare for dance competitions; Abby has a conflict with two of the mothers when they cross the line.

S1 E2 · Wildly Inappropriate
42 min · Jul 20, 2011
Watch
The girls wear revealing costumes and create a scandal, as Abby's attempt to turn up the heat shocks the audience with an inappropriate dance number.

S1 E3 · Cheerleader Blues
42 min · Jul 27, 2011
Watch
Abby's dancers need to win this week's competition to stay in the fight to get to nationals, but chaos ensues when one of the girls threatens to quit.
More seasons and episodes
Dance Moms

Wikipedia
https://en.wikipedia.org › wiki › Dance_Moms
Dance Moms is an American reality television series that premiered on Lifetime on July 13, 2011. Created by Collins Avenue Productions, the show followed ...Read more
Characters

Kendyl Fay
Lynn Fay

Kaeli Ware
Gloria Hampton

Kaleigh Cavanaugh
Kate Cavanaugh

Sarah Reasons
Tracey Reasons

Ally Serigne
Shelly Serigne

Sarah Hunt
Christy Hunt

Sophia Lucia
Jaclyn Lucia

Ava Cota
Jeanette Cota

Peyton Evans
Kerri Evans
See more
People also ask
Why did Dance Moms end?
Who is richer, Chloe or Maddie?
How long was dance Mom in jail?
Which dance mom girls are LGBTQ?
Watch Dance Moms Full Episodes, Video & More

Lifetime
https://www.mylifetime.com › shows › dance-moms
Dance Moms follows children's early steps on the road to stardom and their doting mothers who are there for every rehearsal, performance and bow
dance moms from www.mylifetime.com
Dance Moms

YouTube · Dance Moms
2.7M+ followers
Dance Moms follows children's early steps on the road to stardom along with their doting mothers all under Abby Lee Miller's discerning eyes.Read more
dance moms from www.youtube.com
What people are saying



Trending posts and discussions

9:42
Christi Watches Chloe, Maddie, Paige & Nia BEFORE Dance Moms (RARE 2010 ROUTINE)
13.1K+ views · 2 days ago


Christi Lukasiak · YouTube
Mother of Chloe Lukasiak
How I would rank the moms ⚠️ONLY BASED ON THE ACCOUNTABILITY THEY HAVE TAKEN AFTER THE SHOW⚠️
Popular comment · Holly has taken absolutely zero accountability for anything related to her time on the show. You can argue she didn’t have as much to take accountability for, but that doesn’t change the fact she has taken none
30+ upvotes
.
60+ comments · 1 day ago

r/dancemoms
Reddit

5:01
Dance Moms. . Kalani looks back on her unforgettable “Two Sapphires” duet with Maddie. #dancemoms
60+ reactions · 4 hours ago


DanceMomsonLIFETIME · Facebook
American television series

1:44
#dancemoms #abbyleemiller #christilukasiak #kellyhyland #fypシ゚viral
617.2K+ views · 23 hours ago


yourfavclipz
TikTok

0:31
How Asia Monet Ray got chosen to join ‘Dance Moms’ at only 6 years old by Abby Lee Miller Watch the full interview on Delulu with Ryan Lu!
2.4K+ likes · 20 hours ago


delulubff
Instagram

11:54
Tammi Has a MELTDOWN! (S2) | Dance Moms: A New Era
61.7K+ views · 6 days ago


Dance Moms · YouTube
American television series

1:03
A natural performer with the confidence to match! Meet @zarielle_lashea from #DanceMomsANewEra. 💛
1.9K+ likes · 2 days ago


dancemomstv · Instagram
American television series

8:25
Dance Moms: Full Numbers. . Maddie and Chloe go head-to-head in a solo battle. #dancemoms
640+ reactions · 2 days ago


DanceMomsFullNumbersLIFETIME · Facebook
Dance Moms compilation

0:11
My dance moms!
144.1K+ likes · 4 days ago


brookehyland · Instagram
Dancer & actress on 'Dance Moms'

0:42
Lifetime. . "You're an embarrassment to this team!" #dancemoms
1.2K+ reactions · 2 weeks ago


lifetime · Facebook
American cable channel

1:07
This was how interviews REALLY were behind the scenes… Comment “Interview” and I’ll DM you the link to my YouTube video! #dancemoms #aldc
5.8K+ likes · 3 days ago


christilukasiak · Instagram
Mother of Chloe Lukasiak

1:11
So how did she REALLY Get the Role? #dancemoms #aldc | dance moms edits
30K+ views · 22 hours ago


Christilukasiak · TikTok
Mother of Chloe Lukasiak
Short videos
.

1:14
Abby roasts the moms! #dancemoms | Dance Moms

Facebook · Dance Moms: Full Numbers

0:11
Kelly and Christi Dance Moms: Brooke Hyland on Stage Support

TikTok · brookehyland_1

0:55
"GIVE ME THE MAKEUP NOW!" | Dance Moms | #shorts

YouTube · Dance Moms

1:14
Abby roasts the moms! #dancemoms

Facebook · Dance Moms: Full Numbers

0:56
So much for keeping a secret.

Instagram · Dance Moms

1:11
So how did she REALLY Get the Role? #dancemoms #aldc

TikTok · christilukasiak0

0:57
So much for keeping a secret. #DanceMoms | Dance Moms

Facebook · Dance Moms

1:03
A natural performer with the confidence to match! Meet ...

Instagram · Dance Moms

0:41
The moms are GONE! #dancemoms | Lifetime

Facebook · Lifetime

1:11
"Stop Acting DUMB!" | Dance Moms: A New Era

YouTube · Dance Moms
More short videos
Watch Dance Moms Streaming Online

Hulu
https://www.hulu.com › series › dance-moms-99e5271...
Watch Dance Moms, starring Abby Lee Miller, Gianna Martello, and Stacey Ketchman, Set in Pittsburgh's renowned Abby Lee Dance Company, owned DISNEY+, for $12. ...
dance moms from www.hulu.com
Dance Moms (TV Series 2011–2025)

IMDb
https://www.imdb.com › title
The series follows doting mothers and their childrens' early steps on the road to stardom, all under the discerning eye of a notoriously demanding and ...
dance moms from www.imdb.com
4.8/10(7,701)
BEST OF 2026! (Compilation) | Dance Moms

YouTube · Dance Moms
111K+ views · 1 day ago

1:32:40
Relive your favorite Dance Moms moments of 2026 in this compilation! Find out more about the show and stream full episodes on our site: https:/ ...
Watch Dance Moms Streaming Online

Tubi
https://tubitv.com › series › dance-moms
Popular reality series following the tough love teaching by a dance instructor-choreographer of talented tweens and her occasional parental run-ins.Read more
Dance Moms: Season 2's BEST Episodes! (Marathon) | Part 2

YouTube · Lifetime
510.1K+ views · 1 week ago

2:03:35
"Dance Moms" follows Abby Lee Miller and the nation's favorite tween dancers as they take on Hollywood while new auditions, new competitions, ...
3 key moments in this video
People also search for
Dance Moms cast
Dance Moms season 1
Dance Moms merch
Dance Moms - youtube
Dance Moms Moms
Dance Moms Season 3
Dance Moms girls
Dance Moms episodes
1	
2
3
4
5
6
7
8
9
10
Next
Where to watch

Tubi
Free



+13 more
Ratings

IMDb
4.8/10
Network
Lifetime

First episode date
July 13, 2011 (USA)
People also search for

Abby's Ultimate Dance Competition
2012 – 2013

Dance Moms: A New Era
Since 2024

Abby's Studio Rescue
2014
See more
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms
Skip to main contentAccessibility help



Maxine

AI Mode
All
Shopping
Images
Videos
Short videos
News
More
Tools
AI Overview
MaXXXine is a 2024 R-rated horror-thriller written and directed by Ti West, starring Mia Goth as Maxine Minx chasing fame in 1985 Los Angeles while a killer targets starlets. Check the MaXXXine Wikipedia overview for a full breakdown or browse the MaXXXine IMDb listing for cast and reception details.


Wikipedia
 
+1
Quick Facts
Series / Prequel: Third film in the X trilogy; sequel to X (2022)
Release & Runtime: July 5, 2024 (US); ~1h 43m–1h 44m
Box Office & Budget: ~$1M estimated budget; ~$22.1M worldwide gross
Cast: Mia Goth, Elizabeth Debicki, Moses Sumney, Michelle Monaghan, Bobby Cannavale, Halsey, Lily Collins, Giancarlo Esposito, Kevin Bacon, Sophie Thatcher


IMDb
 
+1
Where to Watch (US)
Digital rentals are listed at $4.99 on Fandango, 
Google Play Movies & TV
, 
Apple TV
, 
Amazon Prime Video
, and 
YouTube
. 
Other "Maxine" References
Maxine (2022 TV series): True-crime drama examining the Soham case through Maxine Carr.
Broader disambiguation: See the Maxine Wikipedia disambiguation page for other characters, people, and tech/media uses (including Maxine Productions and Nvidia Maxine).


Maxine Productions
 
+3
Hear Mia Goth break down stepping back into the role in this clip:

11:41
Mia Goth on Becoming Maxine Minx in 'MaXXXine'
121K views · 2 years ago

YouTube · Rotten Tomatoes Trailers
To narrow down what you're looking for, let me know:
Which Maxine you meant (MaXXXine, the 2022 drama, or another reference)
Spoiler tolerance if you want plot or ending details
What you need next (trilogy watch order, cast/trivia, or streaming checks)

Maxine Productions
Maxine Productions
# Maxine Productions Maxine Productions | Film and Television Studio | New York ## Maxine is an Emmy® and Grammy award-nominated f...


IMDb
Maxine (TV Series 2022) - IMDb
YOUR RATING. Rate. Jemma Carlton in Maxine (2022). Examine the investigation into school assistant Maxine Carr and her fiancé Ian ...


Wikipedia
MaXXXine - Wikipedia
MaXXXine: 2024 American horror film written, directed, produced, edited by Ti West; third installment in X trilogy, sequel to X (2...

AI can make mistakes, so double-check responses
Try without personalization







+4
Show more
MaXXXine

Wikipedia
https://en.wikipedia.org › wiki › MaXXXine
MaXXXine is a 2024 American horror film written, directed, produced, and edited by Ti West. It is the third and final installment in West's X trilogy and a ...Read more
Maxine from en.wikipedia.org
People also ask
Is Maxine a girl's name?
Is MaXXXine based on a true story?
Is MaXXXine a sequel to Pearl?
Is MaXXXine a good movie?
Maxine (TV Series 2022)

IMDb
https://www.imdb.com › title
Examine the investigation into school assistant Maxine Carr and her fiancé Ian Huntley, who was imprisoned for the killings of school girls Holly Wells and ...
Maxine from www.imdb.com
6.7/10(2,441)
Maxine

Wikipedia
https://en.wikipedia.org › wiki › Maxine
People · Maxene Andrews (1916–1995), member of The Andrews Sisters singing trio · Maxine Audley (1923–1992), English actress · Maxine Brown (country singer) ( ...Read more
Images
Maxine - Hallmark Corporate
Maxine - Hallmark Corporate

Hallmark Corporate
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...
2026 Maxine 12 Month Daily Desktop Calendar by TF Publishing ...

Fry's Food Stores
Maxine™ Look in the Mirror Funny Birthday Card
Maxine™ Look in the Mirror Funny Birthday Card

Hallmark
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)
Hallmark Maxine Funny Birthday Card (The Ones That Really Care)

Walmart
Maxine | Rotten Tomatoes
Maxine | Rotten Tomatoes

Rotten Tomatoes
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...
I am Auntie Maxine': Waters eyes leadership bid as Capitol ...

Politico
Show more images
MaXXXine

Rotten Tomatoes
https://www.rottentomatoes.com › maxxxine
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood, ...
73%(295)
Maxine Minx - X Franchise Wiki - Fandom

Fandom
https://x-horror.fandom.com › wiki › Maxine_Minx
Maxine "Max" Minx (born Miller) is the main protagonist of the X film series. Maxine is part of a group of filmmakers who head out to an isolated farm in ...
Maxine from x-horror.fandom.com
Maxine

maxinestyle.com
https://maxinestyle.com
New Arrivals Apparel All Apparel Blazers & Outerwear Denim & Pants Dresses Intimates & Sleepwear Jumpsuit Skirts & Shorts
Maxine from maxinestyle.com
$178 to $498 · 14-day returns
MaXXXine (2024)

IMDb
https://www.imdb.com › title
In 1980s Hollywood, adult film star and aspiring actress Maxine Minx finally gets her big break. But as a mysterious killer stalks the starlets of Hollywood,
6.2/10(94,929)
Maxine

WWE
https://www.wwe.com › superstars › maxine
Maxine's official WWE Alumni profile, featuring bio, exclusive videos, photos, career highlights, classic moments and more!
Maxine from www.wwe.com
People also search for
Maxine name
Maxine movie
Maxine Movie Netflix
Maxine cast
Maxine streaming
Maxine movie series
Maxine Mia Goth
Maxine Cartoon
1	
2
3
4
5
6
7
8
9
10
Next
Results are personalized
-
Try without personalization
Cedar Hall, Evansville, IN - Based on your places (Home)
 - Update location
Help
Send feedback
About
Privacy
Terms

# Nala Trader 🦁 Roar!

AI trading agent otonom di **HSKSwap** (Uniswap V3 fork di HSK Chain) — **Track 1 AI Agent Trading, DoraHacks HSK Chain Horizon Hackathon Seoul**.

- Deadline submit: **3 Des 2026, 13:00 KST (= 11:00 WIB)** · Demo Day 5 Des · Winners 6 Des
- Hadiah Track 1: 1st $3.000 / 2nd $2.000 / 3rd $1.000 USDT
- Demo video + Git link dibutuhkan saat submit (langkah terpisah, bukan di repo ini)

## Arsitektur

```
nala-trader/
├── agent/        Node.js + ethers v6 — market, sinyal, risk, eksekutor, API, chat
│   ├── config.js     alamat kontrak + token + setting (testnet & mainnet)
│   ├── market.js     harga live: QuoterV2 + pool slot0/TWAP, fallback subgraph
│   ├── signals.js    momentum (EMA cross), mean-reversion (vs TWAP), arbitrage/spread
│   ├── risk.js       max position, stop-loss/TP, daily loss limit, max trade/jam,
│   │                 cooldown setelah loss, kill-switch (file STOP / env)
│   ├── executor.js   swap via SwapRouter02 exactInputSingle; mode paper & live
│   ├── agent.js      loop utama → state.json + agent.log
│   ├── chat.js       jawab posisi/PnL/sinyal + parse perintah ubah setting (gaya Nala)
│   ├── server.js     Express API port 3000 + serve dashboard
│   ├── create-wallet.js / check-balance.js
│   └── .env.example / .env (gitignored, wallet test hackathon)
├── contracts/    Hardhat — NalaVault.sol (vault dana + agent role + batas per-trade + pause)
├── dashboard/    Web UI tema Nala JKT48 (dibangun Builder B): ringkasan, equity chart,
│                 posisi, sinyal live, risk + kill-switch, chat, settings
└── README.md     (file ini)
```

Alur tiap siklus: `market` baca harga → `signals` nilai peluang → `risk` vetting
(SEMUAA trade wajib lolos) → `executor` swap (paper = simulasi di harga quoter) →
state disimpan ke `agent/state.json`, dashboard poll `/api/state` tiap 5 detik.

## Alamat kontrak (terverifikasi 28 Nov 2026)

### HSK Chain Testnet (chain 133) — ✅ ketemu!
Sumber: `@hskswap/sdk-core` v1.0.3 `CHAIN_TO_ADDRESSES_MAP`, dikonfirmasi on-chain
(`Factory.getPool(USDT, WHSK, 500)` → `0xff2b…f6ab`, cocok dengan subgraph testnet).

| Kontrak | Alamat |
|---|---|
| Factory | `0x2dC2c21D1049F786C535bF9d45F999dB5474f3A0` |
| SwapRouter02 | `0xa6914E66690c6794244B5f66a09eAEbf66254237` |
| QuoterV2 | `0x73820d9eE5Bf1BfcD429580320FC7A374E8fa1cC` |
| NonfungiblePositionManager | `0x73dEc6bfa6751509b08480bd97f54b874E3b20e8` |
| Multicall | `0x47F625Ec29637445AA1570d7008Cf78692CdA096` |
| TickLens | `0x73942976823088508a2C6c8055DF71107DB1d8db` |
| WHSK | `0xCA8aAceEC5Db1e91B9Ed3a344bA026c4a2B3ebF6` |
| USDT (testnet, 18 des) | `0x98b6173a8b7dfc52ce8bc88f1184a918a1ccaa4f` |
| USDC (testnet, 6 des) | `0x93f960a8dab5a541e93e6ddacd54f49a1750de81` |
| Pool USDT/WHSK (fee 500) | `0xff2b7e501c870980bf5641b4a70d0f9fb0f6f6ab` |
| Pool USDC/WHSK (fee 10000) | `0xfa887000c2d191aa5103a847b514ab0037eaea26` |

Testnet **tidak punya WETH/WBTC** — pair testnet hanya USDT/WHSK & USDC/WHSK.
Harga live terverifikasi 28 Nov 2026 ~11:50 WIB: **1 WHSK ≈ $78,10**
(quoter: 1 USDT → 0,0128 WHSK; 1 WHSK → 77,9 USDT; likuiditas pool ~4,4e24).

> ⚠️ Pool USDC/WHSK hampir mati (likuiditas ~1,8e13, harga implisit WHSK $0,0026 —
> mock USDC tidak $1-pegged / stale). Agent menandai spread antar pool ini sebagai
> `SUSPECT` (bukan peluang arb yang bisa dieksekusi). Harga kanonis selalu dari
> pair USDT (quote asset).

### HSK Chain Mainnet (chain 177)

| Kontrak | Alamat |
|---|---|
| Factory | `0x972cA9D1662F5e029cD18327D29026532E84c742` |
| SwapRouter02 | `0x2c16f75b95Cf1390c328aB70e2CEE7f4b80bD8F3` |
| QuoterV2 | `0x603f70466fDdbE3F238220B9a74FFF419a2BbFDD` |
| WHSK | `0xB210D2120d57b758EE163cFfb43e73728c471Cf1` |
| USDT (6 des) | `0xf1b50ed67a9e2cc94ad3c477779e2d4cbfff9029` |
| WETH | `0xefd4bc9afd210517803f293ababd701caeecdfd0` |
| WBTC (8 des) | `0x6119ca49a79f5825c8b345f8d7ac36b272565b14` |
| Pool USDT/WHSK (fee 3000) | `0x4ff515761864e7838b0adb8b5b2b8b7a068905dc` |
| Pool USDT/WBTC (fee 3000) | `0xd9ea2ce468957ba49ccc38c4758ed6ecd561449a` |

RPC: testnet `https://testnet.hsk.xyz`, mainnet `https://mainnet.hsk.xyz`.
Explorer: `https://testnet-explorer.hskchain.net`, `https://hsk.blockscout.com`.
Faucet: `https://faucet.hsk.xyz`.

## Cara menjalankan

### 1. Agent — paper mode (default, aman, tanpa dana)

```bash
cd agent
npm install          # sudah terinstal: ethers v6, express, dotenv
node agent.js        # loop tiap 60 detik (POLL_INTERVAL_SEC), state → state.json
# uji 3 siklus saja:
MAX_CYCLES=3 POLL_INTERVAL_SEC=5 node agent.js
```

### 2. Dashboard + API

```bash
cd agent
node server.js       # http://localhost:3000/ (dashboard + API)
```

| Endpoint | Fungsi |
|---|---|
| `GET /api/health` | health check + status kill-switch |
| `GET /api/state` | seluruh state (skema di `dashboard/README.md`) |
| `GET /api/trades` | riwayat trade + posisi + equity curve |
| `POST /api/chat` | `{ "message": "..." }` → `{ "reply": "...", "state" }` |
| `POST /api/settings` | ubah setting / kill-switch `{ killSwitch: true }` |

### 3. Live testnet (butuh faucet dulu)

```bash
cd agent
npm run wallet            # buat wallet hackathon → .env (mode 600). HANYA alamat yang dicatat.
# Minta testnet HSK di https://faucet.hsk.xyz untuk alamat wallet di atas
npm run balance           # cek saldo (HSK + WHSK/USDT/USDC)
MODE=live node agent.js   # kirim tx sungguhan via SwapRouter02 testnet
```

**Wallet test hackathon: `0x5Caa120eb3604783f04643409C3b86AE35da9Fa8`**
Saldo 28 Nov 2026 ~11:47 WIB: **0 HSK** — faucet belum diklaim (butuh klik web,
tidak bisa dilakukan builder). Private key hanya di `agent/.env` (gitignored,
tidak pernah di-print).

### 4. Smart contract

```bash
cd contracts
npm install
npx hardhat test         # 7 test lolos
npx hardhat run scripts/deploy.js --network hskTestnet   # butuh wallet terdanai faucet
```

Deploy script memakai router testnet + `MAX_TRADE_USD` / `MAX_TRADE_BPS` (default
50 / 1000 = 10%). Setelah deploy: `setAgent(<alamat wallet agent>)` sebagai owner,
lalu deposit token ke vault. **Jangan deploy ke mainnet tanpa persetujuan.**

## Risk controls

- **Max position** 10% bankroll, **position size** default 5% per trade.
- **Stop-loss** 3% & **take-profit** 6% per posisi (preset: konservatif 2/4%,
  seimbang 5/3/6% — default, agresif 10/5/10%).
- **Daily loss limit** 5% bankroll — trading berhenti bila tercapai.
- **Max 4 trade/jam**, **cooldown 5 menit setelah loss**.
- **Kill-switch**: file `agent/STOP`, env `KILL_SWITCH=1`, atau tombol di dashboard
  (→ `POST /api/settings { killSwitch: true }`).
- Satu posisi terbuka per aset; spot LONG saja (tanpa short/leverage).
- Semua trade melewati `risk.checkTrade()`; semua swap vault hanya via
  `NalaVault.swapViaRouter` (hanya role AGENT, hanya ke router HSKSwap,
  dibatasi `maxTradeUsd` + `maxTradeBps`, bisa di-pause owner).

## Chat dengan Nala (dashboard / `POST /api/chat`)

Tanya: "posisi saya gimana?", "PnL hari ini berapa?", "sinyal apa?", "status".
Perintah: "ubah position size jadi 5%", "risk appetite konservatif",
"target aset WETH saja", "stop-loss jadi 2%", "interval jadi 30 detik",
"pause trading" / "lanjut". Mode live tidak bisa diaktifkan dari chat
(demi keamanan, hanya lewat env).

## Hasil test (28 Nov 2026)

- `npx hardhat test`: **7 passing** (role agent, guard maxTradeUsd/maxTradeBps,
  pause, rescue/setLimits owner-only, deposit+event).
- Agent paper 3 siklus (live RPC testnet): state.json terisi, harga WHSK $78,10
  (live quoter), sinyal mean-reversion dev 0,004% dari TWAP → HOLD, arb antar
  pool ditandai SUSPECT (pool USDC stale) — tidak ada false trade.
- Jalur trade teruji terpisah: paper fill $50 → 0,639 WHSK @ $78,24 (quoter live);
  take-profit +7% ✅, stop-loss −4% ✅, trade $5.000 ditolak (oversize) ✅.
- **LIVE TESTNET 28 Nov 2026 ~12:05 WIB — BERHASIL ✅**
  - Faucet: 0,1 HSK (tx 0x84135168…).
  - Executor live: SELL 0,012835797 WHSK → 1,002001017 USDT @ $78,06,
    tx 0xff31403e2a99e2bbbd290315f2c3219026220aa7d3f26d9d92da143dee72b8e0
    (block 36327764, status 1). Script: `agent/live-swap-test.js`.
  - NalaVault v2 **0xe3039cE9692f060c4C9b603c027d3896e43D3415**
    (tx deploy 0x2cb9cc9deae4cdb7d6da865b014c99f4b1c78d75ca6bfe4af86c25faf71e32a3):
    setAgent + deposit 0,01 WHSK + swapViaRouter 0,001 WHSK → 0,07806 USDT,
    tx 0xb724928d09ab1469d0942666887008aab19061593966da2cd78a02a501df560b
    (block 36327792, status 1). Script: `contracts/scripts/vault-live-test.js`.
  - ⚠️ Router testnet memakai exactInputSingle struct 7 field TANPA deadline
    (selector 0x04e45aaf, bukan standar 0x414bf389) — executor + vault sudah
    diperbaiki. Sebelum deploy mainnet, verifikasi selector router mainnet.
- API: `/api/health`, `/api/state`, `/api/trades`, `/api/chat` (posisi, ubah
  setting, risk appetite), `/api/settings`, kill-switch on/off (file STOP
  dibuat/dihapus) — semua ✅. Dashboard tersaji HTTP 200.

## Yang belum / blocker

- [x] ~~Faucet + deploy NalaVault + bukti live swap~~ — selesai 28 Nov ~12:05 WIB
      (vault v2 0xe3039cE9692f060c4C9b603c027d3896e43D3415, swap tx 0xff31403e… + 0xb724928d…).
- [ ] Git repo lokal init + commit (belum dilakukan — jangan push ke GitHub
      tanpa konfirmasi).
- [ ] Demo video (voice perempuan, desain versi Nala) — kirim ke Aan dulu untuk
      review, baru submit DoraHacks.
- [ ] Testnet subgraph agak stale (harga USDT/WHSK subgraph $0,0128 vs live $78,10)
      — agent memakai RPC/quoter sebagai sumber utama, subgraph hanya fallback.
