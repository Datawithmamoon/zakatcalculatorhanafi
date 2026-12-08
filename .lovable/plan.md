# Version 2.0 and Push Notifications

## User-facing changes
- Restore the calculator result area that is currently hidden by the PDF-only header markup; do not change any calculation rules.
- Label the current release as version 2.0 in the shared site footer and app metadata, while keeping the installed app's identity and launch address stable.
- Add a bilingual, voluntary notification enable/disable control and a bilingual admin screen for sending a title and message to opted-in users.
- Use the selected audience policy from the open question before designing subscription ownership or database access.

## Technical approach
- Use Firebase Cloud Messaging for web push, with its dedicated messaging worker; do not add app-shell caching or offline behavior.
- Link the Firebase messaging connector before wiring delivery. Keep Firebase credentials server-only; only public web registration settings may reach the browser.
- Add a narrowly scoped push-subscription table and RLS/grants matching the selected audience. Send notifications only from authenticated server functions that independently verify the admin role.
- Retain current calculator logic and ensure the PDF report header stays export-only.

## Verification
- Recheck calculator result visibility and preserve the existing calculation test suite.
- Verify the notification consent flow, admin-only broadcast guard, bilingual display, and supported-browser/preview limitations.
- Check current build diagnostics and test the public page at desktop and mobile widths.

## Dependency
- Firebase Cloud Messaging must be connected by the project owner before actual delivery can be verified.
