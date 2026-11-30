# Cursor Usage

See Cursor usage in your status bar: included requests and on-demand spend, live while you work. Click the status bar item to open a full dashboard inside your editor.

![Cursor Usage extension tooltip](media/extensions-tooltip.png)

![Cursor Usage dashboard](media/extensions-dashboard.png)

## What you get

- Compact status bar display (for example: `12.5% Auto | 4% API` or `500/500 | $114.78/$300`).
- Detailed hover tooltip with progress bars, reset countdown, and per-model usage.
- Full dashboard tab with summary cards, a per-day stacked bar chart, a sortable Usage by Model table, and a per-event Events table with Export CSV.
- Loading indicator while fresh usage data is being fetched.
- Refresh on an interval while the Cursor window is focused; pause when it is not.
- Optional minimal mode to show only the active metric.

## Commands

- `Cursor Usage: Open Dashboard` - open the in-editor dashboard.
- `Cursor Usage: Show Details` - show a quick usage summary message.
- `Cursor Usage: Refresh` - force a refresh immediately.

## Settings

- `cursorUsage.pollInterval` (default: `1`) - refresh cadence in minutes while the window is focused (`1`, `5`, `10`, `30`, `60`).
- `cursorUsage.minimalMode` (default: `false`) - show only the active metric.
- `cursorUsage.usageDuration` (default: `billingCycle`) - tooltip model-usage range: `1d`, `7d`, `30d`, or `billingCycle`.

## Privacy and behavior

- No manual API key setup required.
- Uses your existing signed-in Cursor session locally. Recent Cursor builds may store `cursorAuth/accessToken` as `cursor-safe-storage:v1:`; the extension decrypts that value on this machine and only sends it to Cursor's own usage endpoints. Under WSL it reads the Windows Cursor database and decrypts with Windows DPAPI, not the Linux home directory.
- Fetches on an interval while focused. Unfocused windows do not poll. Clicking the status bar still force-refreshes.
- Caches auth and API responses to avoid redundant requests.

## License

MIT
