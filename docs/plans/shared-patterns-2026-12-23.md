# Shared patterns: review and plan

Status: **plan only** (review 2026-12-23). Nothing built.

This plan checks ierne-snooker against every `jp-*` shared pattern in `cursor-sites-shared`, using the specs in `ui/`, `installable-app/`, `account/`, `supabase/`, `jp-logo/` and `feedback/`. `admin.html`, a redirect stub, was left out.

CrossGunsSnooker had the same account shape as this app until 16 Dec 2026, when it was brought up to the spec. Its plan `../CrossGunsSnooker/docs/plans/accounts-invites-and-feedback.md` (parts A and C, built and phone-tested) is the recipe for items 1 and 3 here. ierne-snooker is the reference for competitions, so copy only the pattern pieces from CrossGuns and keep the `ierne_snooker` schema, the `ierne-api` function and the `ierne-` storage keys.

## Where the app stands

| Pattern | State | Notes |
|---|---|---|
| Brief message | Done | Synced; loaded where it is used |
| Confirm dialog | **Missing** | Not synced. 12 `window.confirm` calls (item 1) |
| Working indicator | **Missing** | Saves show only button text (item 2) |
| Contextual help | Done | **?** on every page; the catalog has the feedback keys |
| Installable app | Done | |
| User account | **Partly** | Connect, Register, Reset, sign out, admin and approver roles work. Missing: invite tied to a player (Register still has a "You are" picker), invite preview, code dialog and message, `?invite=` / `?reset=` links, Change password, non-player accounts (item 3) |
| Shared Supabase | **Wrong advice** | `CLAUDE.md:17` says to apply migrations with `supabase db push`, after running `scripts/reconcile-supabase-migrations.ps1`, which runs `migration repair` and `db push`. `supabase/.temp/` is committed (item 4) |
| JP logo | Done | |
| Feedback reports | Done | Reports page, server, `CLAUDE.md` section, `.feedback/` ignored |

## Decisions for you

1. **Invites tied to a player?** CrossGuns decided on 15 Dec that the admin picks the player when making the invite, and Register loses its "You are" picker, so nobody can claim someone else's player. The proposal is the same here.
2. **Non-player accounts?** These are invites with no player that can make an Approver or Admin account, with a note such as "Finbar" (CrossGuns plan D, `menu-add-several-non-player-accounts.md`). Only add them if the league needs committee accounts that aren't players.
3. **Working indicator: which actions?** The proposal is every network write after a tap (item 2).

## Plan

### 1. Confirm dialog (medium)

1. Add `ierne-snooker` to `$confirmTargets` in `cursor-sites-shared/scripts/sync-ui.ps1`, run it and commit in `cursor-sites-shared`.
2. Load `confirm-dialog.css` and `confirm-dialog.js` on every page that confirms. Simplest is through `components/scripts.html` and the head on every page.
3. Replace each call with `await ConfirmDialog.show({ title, message, confirmLabel, danger: true })`:
   - `admin-accounts.js:323`, `:352` and `:393` (reset code, invite, disable account)
   - `admin-competitions.js:1054` (remove group)
   - `admin-fixtures.js:786`, `:791`, `:818` and `:1020` (generate and delete fixtures)
   - `admin-player.js:309` and `:354` (delete player, delete handicap row)
   - `feedback.js:421` (delete report)
   - `fixtures.js:771` (clear result)
4. In `fixtures.js` (around 763), remove the "close the modal first, then restore if cancelled" workaround. The shared dialog mounts inside the topmost open modal `<dialog>`, so it can be asked from inside the result dialog.
5. Theme `.confirm-dialog` in `style.css` the way CrossGuns does, update the `sw.js` shell and bump `CACHE` (currently `ierne-shell-v28`).
6. Add "Never use `window.confirm`; use `ConfirmDialog`" to `CLAUDE.md`'s conventions.

### 2. Working indicator (medium)

1. Add `ierne-snooker` to `$workingTargets` in `sync-ui.ps1`, run it and commit in `cursor-sites-shared`.
2. Load `working-indicator.css` and `working-indicator.js` on every page, through `components/scripts.html` first.
3. Wrap network writes in `WorkingIndicator.withWorking(...)`:
   - `fixtures.js:1558` (result save)
   - `admin-fees.js:491`
   - `feedback.js:407` and `:422`
   - the admin accounts, players, competitions and fixtures saves and deletes, including the bulk loads
   - the result-slip upload in `result-slip-upload.js`; its per-photo spinner can stay
4. Update the `sw.js` shell and cache. Add "wrap work over ~500 ms in `WorkingIndicator`" to `CLAUDE.md`, as ierne-tennis has.

### 3. Accounts up to the spec (large)

Follow CrossGuns plan A step by step, retargeted:

- **A1, server:** `issueInvite` takes the player (and, with decision 2, no player plus a role and a note). Add `previewInvite`: no sign-in, rate-limited, says who the invite is for. Register takes the player from the invite only. Add `changePassword`: it needs a session, is rate-limited, checks the current password, and revokes the account's other sessions but not the calling one. A reset already checks that the code belongs to the nickname; make sure it gives one error for a wrong nickname or a wrong code, and that it ends the other sessions. Migration only if the invites table needs a column, applied the `jp-shared-supabase` way. Deploy `ierne-api`.
- **A2, admin:** make an invite for a player on `admin-accounts.html`.
- **A3, code dialog:** copy `CrossGunsSnooker/assets/js/components/code-dialog.js`, retargeted to "Ierne Snooker League". It replaces the inline box with **Copy** and code-only Share in `admin-accounts.js:32`.
- **A4, links:** `?invite=<code>` and `?reset=<code>&handle=<nickname>` on `index.html` open Register or Reset filled in, are removed from the address, and say so if someone else is connected.
- **A5, wording:** the forms use the words the messages use; "nickname", never "handle".
- **A6, account dialog:** Change password (current password, new password twice), Switch account, Sign out.
- **A7, help, docs and cache:** add help keys for the code dialog, links and Change password; update `docs/SUPABASE_SETUP.md`, `CLAUDE.md` and `PROJECT_MAP.md`, and bump the `sw.js` cache.
- **D, only with decision 2:** non-player accounts as in CrossGuns plan D.

### 4. Stop the `db push` advice (small, do first)

- `CLAUDE.md:17`: replace the `supabase db push` line with the shared process: `supabase migration new`, SQL touching only `ierne_snooker.*`, MCP `apply_migration` on `yzyipxvlsoxfphwobfkb`, check with `execute_sql`, commit the file. Never `db push`, never repair other apps' versions.
- `scripts/reconcile-supabase-migrations.ps1`: a one-off from May 2026 that marks two local versions as applied and then runs `supabase db push --linked`. Delete it, and remove it from `scripts/README.md`.
- `docs/SUPABASE_SETUP.md` lines 95 and 192: same fix.
- `supabase/.temp/` is committed (10 files, one modified now). Add `supabase/.temp/` to `.gitignore` and run `git rm -r --cached supabase/.temp`.

### 5. Housekeeping (small)

- Add `docs/UI_BRIEF_MESSAGE.md`, a few lines linking to `cursor-sites-shared/ui/BRIEF_MESSAGE.md`, as `CONVENTIONS.md` asks.
- `assets/images/ierne-snooker-icon-draft.jpg` and `ierne-table-crest-raised.png` are untracked. Commit them or move them out of the repo.

## Order

Item 4 first, because it is advice Claude reads on every task. Then 1, 2 and 3. Item 3 can reuse the confirm dialog from item 1 for "Make a reset code?".

## Checked and fine

- Feedback reports match the spec, including edit, marks and attach on the Reports page.
- `sw.js` precaches all the shared files. Every production page has the install tags, the JP logo and the report button.

## Test

On a phone:

- Delete a fixture and clear a result from inside the result dialog: the shared confirm appears over the dialog.
- Make an invite for a player and share it; open the link on another phone and register.
- Make a reset code, open its link, and reset the password.
- Change your password, then check that your other device is signed out.
