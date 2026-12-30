# SwiftShip | Shipment reconciliation

SwiftShip checks promised deliveries against carrier scans and invoice charges. Open [FINDINGS.md](FINDINGS.md) for the three largest fixes, three case investigations and two draft emails.

## Run

Open dist/index.html directly in your browser. To rebuild from the JSON files, run these commands in the project folder with Python 3.10 or newer. No extra packages, API keys or server are required.

```sh
python main.py
python -m unittest -v
```

On Windows, py can replace python. Refresh the browser after rebuilding. For static hosting, publish dist. The public page is a snapshot, so a changed input requires rebuilding and republishing.

## Explore

The four cards and both charts show the full 30-day batch. The three filters narrow the exception queue. Click a row to compare its order, scans and invoices. Open Quarantine to see the exact rejected values and reasons.

## Code map

1. storage.py reads the three JSON arrays, normalizes dates and money and loads SQLite.
2. main.py groups the rows by order ID, checks each shipment and writes the dashboard data.
3. report.py ranks the findings and fills the email templates. No AI service runs inside the application.
4. dist/app.js displays the Python results and handles filter choices.
5. test_pipeline.py checks the original sample. Restore the sample before running baseline tests after a debugging exercise.

## Data and rules

- The data folder contains 63 order rows, 173 events and 65 bills. storage.py validates each JSON object and keeps 60 orders, 172 events and 63 bills. Three identical repeats collapse by ID. Three bad records retain their original fields and reasons in SQLite quarantine. An existing ID with different content is quarantined. The database defaults to memory. Pass a file path to database() for persistent batch testing.
- UTC cutoff is 30 Dec 2026 at 23:59. ERP dates use YYYY-MM-DD or DD/MM/YYYY with time. Sort scans by event time then ID. First delivery closes the SLA clock. A subsequent movement flags a conflict. Active orders include those due after cutoff. Cancelled orders are excluded from SLA.
- Synthetic assumptions for missing contract terms follow. Enterprise penalties are 10% of order value capped at USD 400. Standard penalties are 5%. A pickup or later scan with no delivery for strictly more than 48 hours adds USD 75 for recovery work. A missing scan history alone cannot establish transit.
- One bill per shipment. Earliest invoice wins, then lowest invoice ID for ties. Charge the full amount for later distinct bills or cancellations, otherwise only the full excess above contract if it exceeds USD 1. Convert EUR at a fixed 1.10 USD per EUR, half-up to cents. Bare amounts are USD. All risk is computed in Python using integer cents.
- Unmatched invoices expose their face value. Orphan scans and contradictory statuses carry zero direct dollars pending evidence. A single shipment can have a penalty, a recovery expense and an excess charge. Each bill has only one financial classification.
- report.py groups the results, generates the dashboard and renders deterministic email templates. The tests compare the saved document to a fresh database rendering. Any changed amount or ID fails verification. Gross exposure is an opportunity ceiling for this sample. Recovery must be backed by a credit or prevented payment. The scenario’s company estimate is separate.
