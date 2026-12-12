/**
 * Contextual-help copy for ierne-snooker.
 * Pages are keyed by body[data-page]. Topics are keyed by data-help.
 * Copy describes the feature, never a particular player, match, or score.
 */
window.IerneHelpCatalog = {
  pages: {
    home: {
      title: 'Home',
      body: 'The competitions that are current right now. Arrows move between them. A league card shows who leads each group. A knockout or double-eliminator card shows the bracket.'
    },
    fixtures: {
      title: 'Fixtures',
      body: 'Matches still to play, or still open for a score, in the competition named under the title. A V button opens the result form when you are allowed to post that match.'
    },
    results: {
      title: 'Results',
      body: 'Scores already posted for the competition named under the title. A score that is still a button can be edited. A plain score is closed.'
    },
    leagues: {
      title: 'Leagues',
      body: 'Tables for the current league. Each row is rank, played, won, lost, frame difference, and points. A muted row still has a result waiting for approval.'
    },
    handicaps: {
      title: 'Handicaps',
      body: 'The latest handicap for each player. It is the number used when a match is scored, as of that match date.'
    },
    'top-breaks': {
      title: 'Top breaks',
      body: 'The biggest breaks recorded for the competition named in the heading. Each line is the break, the player, and the match it came from.'
    },
    rules: {
      title: 'Rules',
      body: 'The league rules. There are no controls on this page beyond the menu and footer.'
    },
    'under-development': {
      title: 'Under development',
      body: 'A placeholder for a standings view that is not finished. The tables use the same columns as the Leagues page.'
    },
    error: {
      title: 'Page not found',
      body: 'This address does not match a page. Go home, or open another page from the menu.'
    },
    'admin-competitions': {
      title: 'Manage comps',
      body: 'Create and edit leagues and knockouts, choose which one is current, and set groups and players. Unlock Admin Mode from the menu first.'
    },
    'admin-players': {
      title: 'Manage players',
      body: 'Add a player or open one to edit their name, handicap history, and which comps they are on. Unlock Admin Mode from the menu first.'
    },
    'admin-player': {
      title: 'Edit player',
      body: 'Change this player’s name, add or remove handicap rows, and see which comps they are on. Unlock Admin Mode from the menu first.'
    },
    'admin-fixtures': {
      title: 'Manage fixtures',
      body: 'Pick a comp, then add a match or tap V to edit one. Unlock Admin Mode from the menu first.'
    },
    'admin-bulk-players': {
      title: 'Bulk load players',
      body: 'Paste player rows to create players and their handicaps. You can also add them to one comp roster. Unlock Admin Mode from the menu first.'
    },
    'admin-bulk-fixtures': {
      title: 'Bulk load fixtures',
      body: 'Paste match rows for one comp and group. A name that is not already a player is created and added to that roster. Unlock Admin Mode from the menu first.'
    },
    'admin-fees': {
      title: 'Entry fees',
      body: 'Record who has paid the entry fee for a competition, how much, when, how, and who paid it. This page only records payments: it cannot add or remove players from a competition. Unlock Admin Mode from the menu first.'
    },
    'admin-accounts': {
      title: 'Accounts',
      body: 'Issue a one-time registration code, revoke unused codes, and manage who is an admin or an approver. Unlock Admin Mode from the menu first.'
    },
    feedback: {
      title: 'Reports',
      body: 'Bugs and ideas sent with the report button. You see your own and what has happened to them. An admin account sees every report, reads what was captured with it, and sets its status. Connect from the menu first.'
    }
  },

  topics: {
    'chrome.logo': {
      title: 'Home',
      body: 'Goes to the home page, which shows the competitions that are current.'
    },
    'chrome.menu': {
      title: 'Menu',
      body: 'Opens the list of pages. On a wide screen the same links stay in the header.'
    },
    'chrome.navHome': {
      title: 'Home',
      body: 'Opens the home page and its competition cards.'
    },
    'chrome.navLeagues': {
      title: 'Leagues',
      body: 'Opens the league tables for the current league. Hidden while a knockout is the competition on show.'
    },
    'chrome.navFixtures': {
      title: 'Fixtures',
      body: 'Opens the match list for the competition on show.'
    },
    'chrome.navResults': {
      title: 'Results',
      body: 'Opens posted scores for the competition on show.'
    },
    'chrome.navBreaks': {
      title: 'Top breaks',
      body: 'Opens the list of the biggest breaks in the competition on show.'
    },
    'chrome.navHandicaps': {
      title: 'Handicaps',
      body: 'Opens the latest handicap for each player.'
    },
    'chrome.navRules': {
      title: 'Rules',
      body: 'Opens the league rules.'
    },
    'chrome.navManageComps': {
      title: 'Manage comps',
      body: 'Opens the admin screen for competitions, groups, and rosters. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navManagePlayers': {
      title: 'Manage players',
      body: 'Opens the admin list of players. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navManageFixtures': {
      title: 'Manage fixtures',
      body: 'Opens the admin list of matches. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navBulkPlayers': {
      title: 'Bulk load players',
      body: 'Opens the CSV import for players and handicaps. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navBulkFixtures': {
      title: 'Bulk load fixtures',
      body: 'Opens the CSV import for group matches. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navEntryFees': {
      title: 'Entry fees',
      body: 'Opens the record of who has paid each competition’s entry fee. Shown only while Admin Mode is unlocked.'
    },
    'chrome.navAccounts': {
      title: 'Accounts',
      body: 'Opens registration codes and player accounts. Shown only while Admin Mode is unlocked.'
    },
    'chrome.connect': {
      title: 'Connect',
      body: 'Opens sign-in. Use the nickname and password from registration. From there you can register or reset a password if an admin has given you a code.'
    },
    'chrome.account': {
      title: 'Signed in',
      body: 'The nickname you are connected as. Signing in lets a player post their own results, and shows admin tools when the account is an admin.'
    },
    'chrome.signOut': {
      title: 'Sign out',
      body: 'Ends this connection on this browser. You will need to connect again to post a result.'
    },
    'chrome.adminToggle': {
      title: 'Admin Mode',
      body: 'Asks for the admin secret, then shows the manage pages until you lock it or the session expires. If you are already signed in as an admin, this control stays hidden.'
    },
    'chrome.backToTop': {
      title: 'Back to top',
      body: 'Scrolls the page back to the top.'
    },
    'chrome.credit': {
      title: 'Created by JP',
      body: 'Who made this site. Tap the JP logo to watch it come apart into a J and a P and fold back together.'
    },
    'chrome.compName': {
      title: 'Competition on show',
      body: 'The competition these lists use. Change it from the home page arrows. League tables hide while a knockout is on show.'
    },
    'chrome.groupFilter': {
      title: 'Group',
      body: 'Shows only the matches in that group. Hidden for a knockout, which is split by round instead.'
    },
    'chrome.playerHandicap': {
      title: 'Handicap',
      body: 'Shows that player’s handicap as it stood on the match date. It does not open a profile.'
    },
    'chrome.close': {
      title: 'Close',
      body: 'Closes this panel. Changes that are not saved yet are dropped.'
    },

    'home.prev': {
      title: 'Previous competition',
      body: 'Moves to the previous competition that is marked current. The title and the card both change.'
    },
    'home.next': {
      title: 'Next competition',
      body: 'Moves to the next competition that is marked current. The title and the card both change.'
    },
    'home.title': {
      title: 'Competition name',
      body: 'The competition in view. Fixtures, results, and the league table follow this choice.'
    },
    'home.carousel': {
      title: 'Competition card',
      body: 'A league card names the current leader of each group. A knockout or double-eliminator card is the bracket. Use the arrows to change competition.'
    },
    'home.card': {
      title: 'Competition card',
      body: 'Leaders for a league, or the bracket when this competition is a knockout, double-eliminator, or has a knockout stage with matches. Double-eliminator shows winners above and losers below.'
    },
    'bracket.prev': {
      title: 'Earlier round',
      body: 'Shows the previous round of this bracket.'
    },
    'bracket.next': {
      title: 'Later round',
      body: 'Shows the next round of this bracket.'
    },
    'bracket.stage': {
      title: 'Round',
      body: 'The round currently drawn. The arrows move to the rounds before and after it.'
    },
    'bracket.match': {
      title: 'Tie',
      body: 'One match in this round: the two players, or the place they come from, and the frames if a score is in.'
    },
    'bracket.enterScore': {
      title: 'Enter score',
      body: 'Opens Enter Score for this match. It shows on a match you may enter: one you play in, or any match in Admin Mode or as an approver, once both players are known.'
    },

    'fixtures.week': {
      title: 'Week or round',
      body: 'Groups the matches under that week. On a knockout it is the round name instead.'
    },
    'fixtures.match': {
      title: 'Match',
      body: 'The two players. Tap a name for the handicap on the match date. The centre V opens the result form when entry is allowed.'
    },
    'fixtures.enter': {
      title: 'Enter result',
      body: 'Opens the score form for this match. A player in the match can post a score and change it for 24 hours. An approver or an admin can enter or change any match. A pending score still needs approval.'
    },
    'fixtures.closed': {
      title: 'V',
      body: 'Versus, between the two names. This one is not a button, so it does not open the score form. It becomes a button when both players are known and you may enter the score: a player in the match, for 24 hours after a score is posted, or an approver or an admin at any time.'
    },

    'results.score': {
      title: 'Edit result',
      body: 'Opens the score form for this match, under the same rules as posting from Fixtures. A pending score still needs someone to approve it.'
    },
    'results.scoreStatic': {
      title: 'Score',
      body: 'Frames won by each player. It is not a button, so this score can no longer be edited from here.'
    },

    'leagues.group': {
      title: 'Group table',
      body: 'Standings for one group, ordered by points, then frame difference, then name.'
    },
    'leagues.row': {
      title: 'Player row',
      body: 'Rank, name, played, won, lost, frame difference, and points. A muted row includes a result that is still waiting for approval.'
    },
    'leagues.pending': {
      title: 'Pending results',
      body: 'At least one score in this table is posted but not approved yet. Those rows are muted.'
    },

    'handicaps.table': {
      title: 'Handicap table',
      body: 'Every player and their latest handicap. Older handicaps stay on the player’s admin page and still apply to matches played before the change.'
    },
    'handicaps.row': {
      title: 'Player handicap',
      body: 'That player’s current handicap. It does not open their matches.'
    },

    'breaks.season': {
      title: 'Competition',
      body: 'The competition these breaks belong to. It follows the competition on show.'
    },
    'breaks.list': {
      title: 'Breaks',
      body: 'The largest breaks first. Each line is the break, who made it, and the match.'
    },
    'breaks.row': {
      title: 'Break',
      body: 'The size of the break, the player, and where it was made. It does not open the match.'
    },

    'rules.body': {
      title: 'Rules',
      body: 'The written rules for the league. Nothing here is editable.'
    },
    'error.home': {
      title: 'Go home',
      body: 'Leaves this missing page and opens the home page.'
    },

    'result.dialog': {
      title: 'Result form',
      body: 'Post or edit the frames and any breaks for this match. Save stores it. A player’s own score stays pending until an approver or an admin approves it.'
    },
    'result.approve': {
      title: 'Approve',
      body: 'Marks this score as approved. Only an approver or an admin sees this, and it shows when a score is still pending.'
    },
    'result.date': {
      title: 'Match date',
      body: 'The date the match was played, as day, short month, and year. The handicaps shown next to the names follow this date.'
    },
    'result.datePicker': {
      title: 'Pick a date',
      body: 'Opens a calendar and writes the chosen day into the match date.'
    },
    'result.frames': {
      title: 'Frames',
      body: 'Adds or removes a frame for that player. The number is frames won. It cannot go past the frames needed to win the match.'
    },
    'result.breaks': {
      title: 'Breaks',
      body: 'Breaks for that player, separated by commas. They are stored against this match and can appear on Top Breaks.'
    },
    'result.save': {
      title: 'Save',
      body: 'Stores the date, frames, and breaks. An approver’s or admin’s score is approved immediately. A player’s score waits for approval. In a knockout, once either player has played their next match, this result can’t be removed and its winner can’t be changed.'
    },
    'result.cancel': {
      title: 'Cancel',
      body: 'Closes the form without saving.'
    },
    'result.slip': {
      title: 'Result slip',
      body: 'Attaches a photo of the paper slip. The picture is compressed before it is saved. With a photo already attached, this opens it so you can replace or remove it.'
    },
    'result.slipTake': {
      title: 'Take photo',
      body: 'Opens the camera. The picture is compressed, then attached to this result when you save.'
    },
    'result.slipGallery': {
      title: 'Choose from gallery',
      body: 'Picks an existing picture. It is compressed, then attached to this result when you save.'
    },
    'result.slipCancel': {
      title: 'Cancel',
      body: 'Closes the photo choices without attaching anything.'
    },
    'result.slipPhoto': {
      title: 'Slip photo',
      body: 'The picture attached to this result. Replace or remove it with the buttons underneath. Removing it is kept when you save the result.'
    },
    'result.slipReplace': {
      title: 'Replace photo',
      body: 'Takes or picks a new picture. The previous one is dropped when you save.'
    },
    'result.slipRemove': {
      title: 'Remove photo',
      body: 'Drops the attached picture. The result itself is unchanged until you save.'
    },

    'sheet.unlock': {
      title: 'Unlock Admin Mode',
      body: 'Checks the admin secret and unlocks the manage pages on this browser until you lock them or the session expires.'
    },
    'sheet.secret': {
      title: 'Secret',
      body: 'The admin password. It is not a player account password.'
    },
    'sheet.unlockSubmit': {
      title: 'Unlock',
      body: 'Sends the secret. If it matches, Admin Mode stays on for this browser session.'
    },
    'sheet.cancel': {
      title: 'Cancel',
      body: 'Closes this panel without changing anything.'
    },

    'sheet.connect': {
      title: 'Connect',
      body: 'Signs in with a nickname and password. A signed-in player can post their own results. An admin account also unlocks the manage pages.'
    },
    'sheet.registerLink': {
      title: 'Register',
      body: 'Opens registration. You need a one-time code from an admin, and you pick an existing player who does not already have an account.'
    },
    'sheet.handle': {
      title: 'Nickname',
      body: 'The name you sign in with. It is 3 to 20 letters or digits, and it is not the same thing as the player name on the tables.'
    },
    'sheet.password': {
      title: 'Password',
      body: 'The password for this nickname. Registration asks for at least 8 characters.'
    },
    'sheet.connectSubmit': {
      title: 'Connect',
      body: 'Signs in. A wrong nickname or password stays on this panel with the reason.'
    },
    'sheet.forgot': {
      title: 'Forgot password',
      body: 'Opens the reset form. An admin must already have issued a one-time reset code for the nickname.'
    },
    'sheet.register': {
      title: 'Register',
      body: 'Creates an account from a one-time code, a new nickname, a password, and an unclaimed player. The code works once and expires after 30 days.'
    },
    'sheet.regCode': {
      title: 'Registration code',
      body: 'The one-time code an admin issued. It is used once and expires after 30 days.'
    },
    'sheet.password2': {
      title: 'Confirm password',
      body: 'Type the same password again. Registration stops if the two do not match.'
    },
    'sheet.playerPick': {
      title: 'Your name',
      body: 'The league player this account belongs to. Only players who do not already have an account are listed.'
    },
    'sheet.registerSubmit': {
      title: 'Register',
      body: 'Creates the account and signs you in when the code, nickname, password, and player are all accepted.'
    },
    'sheet.reset': {
      title: 'Reset password',
      body: 'Sets a new password for a nickname, using a one-time code an admin issued. The code lasts 24 hours and works once.'
    },
    'sheet.resetCode': {
      title: 'Reset code',
      body: 'The one-time code from Accounts. It lasts 24 hours and cannot be used twice.'
    },
    'sheet.resetSubmit': {
      title: 'Update password',
      body: 'Saves the new password, then returns to Connect so you can sign in with it.'
    },

    'adminFx.comp': {
      title: 'Comp',
      body: 'The competition whose matches are listed. Changing it reloads the list.'
    },
    'adminFx.add': {
      title: 'Add fixture',
      body: 'Opens a blank match for this comp. A league match needs a group and a week. A knockout match needs a round.'
    },
    'adminFx.edit': {
      title: 'Edit fixture',
      body: 'Opens this match so you can change the players, the week or round, the length, or delete it.'
    },
    'adminFx.dialog': {
      title: 'Fixture',
      body: 'The match you are adding or editing. Save writes it to this comp. Delete removes it.'
    },
    'adminFx.stage': {
      title: 'Stage',
      body: 'Group for a league week, or Knockout for a round. The choice has to match the comp: a knockout comp has no group stage.'
    },
    'adminFx.group': {
      title: 'Group',
      body: 'The group this week’s match belongs to. Players should already be on that group’s roster.'
    },
    'adminFx.week': {
      title: 'Week',
      body: 'The week number this match is listed under on Fixtures.'
    },
    'adminFx.round': {
      title: 'Round',
      body: 'The knockout round this match belongs to, such as a quarter-final or the final. Options depend on how many players are on the roster. Custom Playoff lets you name the round.'
    },
    'adminFx.customRound': {
      title: 'Custom round name',
      body: 'Shown wherever this round appears, for example “Prelim round”.'
    },
    'adminFx.generate': {
      title: 'Generate Fixtures',
      body: 'Creates a full set of fixtures for this empty competition: round-robin weeks for a league, or a full bracket for knockout and double-eliminator. Byes are shown as a match against Bye.'
    },
    'adminFx.regenerate': {
      title: 'Re-generate Fixtures',
      body: 'Deletes the current fixtures and creates a new set. Hidden once any match has been played (bye pads do not count). Always asks for confirmation.'
    },
    'adminFx.coherence': {
      title: 'Fixtures are incoherent',
      body: 'Lists problems with this knockout’s fixtures, such as a player in no fixture or in more than one. Tap the message to hide it. It shows again if the problems change.'
    },
    'adminFx.deleteAll': {
      title: 'Delete All Fixtures',
      body: 'Deletes every fixture in this competition without creating new ones. Hidden once any match has been played (bye pads do not count). Always asks for confirmation.'
    },
    'adminFx.bestOf': {
      title: 'Best of',
      body: 'How many frames the match is played over. Use an odd number from 1 to 9. The winner is the first player to take more than half of them.'
    },
    'adminFx.player': {
      title: 'Player',
      body: 'One side of the match. The two players have to be different.'
    },
    'adminFx.save': {
      title: 'Save',
      body: 'Writes this match. It shows on Fixtures for the comp you picked.'
    },
    'adminFx.cancel': {
      title: 'Cancel',
      body: 'Closes the form without saving.'
    },
    'adminFx.delete': {
      title: 'Delete',
      body: 'Removes this match. Shown only when you are editing a match that already exists.'
    },

    'adminComps.add': {
      title: 'Add comp',
      body: 'Starts a new league, knockout, or double-eliminator. Save it before you can add groups or players.'
    },
    'adminComps.list': {
      title: 'Competitions',
      body: 'Every comp. Tap one to edit its name, whether it is current, and its groups or players.'
    },
    'adminComps.row': {
      title: 'Competition',
      body: 'Opens that comp. Current is the one the public pages show for its type.'
    },
    'adminComps.dialog': {
      title: 'Comp',
      body: 'Name, type, and whether this comp is the current one. Groups and players are edited here after the first save.'
    },
    'adminComps.name': {
      title: 'Name',
      body: 'The name shown on the home card and at the top of Fixtures, Results, and Leagues.'
    },
    'adminComps.type': {
      title: 'Type',
      body: 'League comps use groups and a table. Knockout and Double-Eliminator comps use rounds and a roster of players. Double-Eliminator has winners and losers brackets.'
    },
    'adminComps.entryFee': {
      title: 'Entry fee',
      body: 'What one player pays to enter this comp. It is filled in as the amount when a payment is recorded on Entry Fees. Leave it blank if there is no fee.'
    },
    'fees.comp': {
      title: 'Competition',
      body: 'Choose which competition’s fees to see. The players listed are the ones in that competition.'
    },
    'fees.fee': {
      title: 'Entry fee',
      body: 'What one player pays to enter this competition, in euro. It is the starting amount when you record a payment, and is used to work out what is still owed. Leave it blank if there is no fee.'
    },
    'fees.feeSave': {
      title: 'Save fee',
      body: 'Saves the entry fee for this competition. Payments already recorded keep the amount they were saved with.'
    },
    'fees.summary': {
      title: 'Summary',
      body: 'How many players have paid, the total collected and, when a fee is set, how much is still owed.'
    },
    'fees.list': {
      title: 'Players',
      body: 'Everyone in this competition: unpaid first, then paid with the latest payment first. Tap a player to record or change their payment.'
    },
    'fees.player': {
      title: 'Player',
      body: 'Shows whether this player has paid and the details. Tap to record or change the payment.'
    },
    'fees.dialog': {
      title: 'Payment',
      body: 'The entry fee payment for one player in this competition. Tick Paid, check the details, and save.'
    },
    'fees.paid': {
      title: 'Paid',
      body: 'Ticked when the fee has been paid. Ticking it fills in the competition’s fee, today’s date and the last method used, where they are blank.'
    },
    'fees.amount': {
      title: 'Amount',
      body: 'How much was paid, in euro, e.g. 10 or 7.50. It starts as the competition’s fee; change it for a part payment or a discount.'
    },
    'fees.date': {
      title: 'Date paid',
      body: 'The day the money was paid, e.g. 9 Dec 2026. You can also type 9/12/2026, or use the calendar button.'
    },
    'fees.datePicker': {
      title: 'Calendar',
      body: 'Pick the date paid from a calendar instead of typing it.'
    },
    'fees.method': {
      title: 'Method',
      body: 'How it was paid: cash, bank transfer, Revolut, card or other.'
    },
    'fees.paidBy': {
      title: 'Paid by',
      body: 'Who handed over the money, if not the player: pick another player, or choose Someone else and type a name.'
    },
    'fees.note': {
      title: 'Note',
      body: 'Anything else worth keeping about this payment.'
    },
    'fees.save': {
      title: 'Save',
      body: 'Saves this payment and closes the dialog.'
    },
    'fees.cancel': {
      title: 'Cancel',
      body: 'Closes the dialog without saving.'
    },
    'adminComps.current': {
      title: 'Current',
      body: 'Makes this the comp the site shows. Several comps can be current; the home page carousel switches between them.'
    },
    'adminComps.addGroup': {
      title: 'Add group',
      body: 'Opens a new group for this league. Each group needs at least two players, and a player can be in only one group.'
    },
    'adminComps.group': {
      title: 'Group',
      body: 'Opens that group to change its name, order, or players. A warning means it still has fewer than two players.'
    },
    'adminComps.addKnockout': {
      title: 'Add knockout stage',
      body: 'Creates a knockout comp linked to this league, for the finals after the groups.'
    },
    'adminComps.knockoutStage': {
      title: 'Knockout stage',
      body: 'Opens the knockout comp linked to this league.'
    },
    'adminComps.players': {
      title: 'Players',
      body: 'Tick the players on this knockout or double-eliminator. The ticks are kept when you save the comp. A player already on another current roster is not listed. A player with fixtures in this comp is marked and cannot be unticked.'
    },
    'adminComps.delete': {
      title: 'Delete Comp',
      body: 'Opens a confirmation dialog. Confirm permanently removes the competition and its fixtures, groups, and roster. Blocked while any match still has a result.'
    },
    'adminComps.cancel': {
      title: 'Cancel',
      body: 'Closes the form without saving.'
    },
    'adminComps.save': {
      title: 'Save comp',
      body: 'Writes the name, type, current flag, and, on a knockout or double-eliminator, the ticked players.'
    },
    'adminComps.groupId': {
      title: 'Group id',
      body: 'A short id used in the data: lowercase letters, numbers, and hyphens. It is not the name players see.'
    },
    'adminComps.groupOrder': {
      title: 'Order',
      body: 'Where this group sits among the others. Lower numbers come first.'
    },
    'adminComps.groupName': {
      title: 'Display name',
      body: 'The name shown above the table and on the group filter.'
    },
    'adminComps.groupPlayers': {
      title: 'Group players',
      body: 'Tick who is in this group. Players already in another group of this comp are left out. Save Group keeps the ticks. A player with fixtures in this comp is marked and cannot be unticked.'
    },
    'adminComps.removeGroup': {
      title: 'Remove group',
      body: 'Deletes this group from the comp. Shown only when you are editing a group that already exists.'
    },
    'adminComps.saveGroup': {
      title: 'Save group',
      body: 'Writes the id, name, order, and ticked players.'
    },

    'adminPlayers.add': {
      title: 'Add player',
      body: 'Opens a new player. You can set the name now and add handicaps after the player exists.'
    },
    'adminPlayers.list': {
      title: 'Players',
      body: 'Everyone in the league. Tap a row to edit that player.'
    },
    'adminPlayers.row': {
      title: 'Player',
      body: 'Opens that player’s name, handicap history, and comps. It does not show their results.'
    },

    'adminPlayer.back': {
      title: 'Back to players',
      body: 'Returns to the player list. Unsaved changes on this page are not kept.'
    },
    'adminPlayer.name': {
      title: 'Name',
      body: 'The name shown on tables, fixtures, and breaks.'
    },
    'adminPlayer.delete': {
      title: 'Delete player',
      body: 'Removes this player. Shown only after the player has been saved once.'
    },
    'adminPlayer.cancel': {
      title: 'Cancel',
      body: 'Returns to the player list without saving the name.'
    },
    'adminPlayer.save': {
      title: 'Save player',
      body: 'Writes the name. Handicaps are saved from their own form.'
    },
    'adminPlayer.addHandicap': {
      title: 'Add handicap',
      body: 'Opens a new handicap row: the number, and the date it starts to apply.'
    },
    'adminPlayer.handicap': {
      title: 'Handicap',
      body: 'The handicap number. Matches use the row whose date is on or before the match date.'
    },
    'adminPlayer.handicapDate': {
      title: 'Effective date',
      body: 'The first day this handicap applies. Later rows replace it from their own date.'
    },
    'adminPlayer.cancelHandicap': {
      title: 'Cancel',
      body: 'Closes the handicap form without writing a row.'
    },
    'adminPlayer.saveHandicap': {
      title: 'Save handicap',
      body: 'Adds or updates this handicap row. The public Handicaps page shows the latest one.'
    },
    'adminPlayer.handicapRow': {
      title: 'Handicap row',
      body: 'Opens that handicap so you can change the number or the date. The newest row is the current one.'
    },
    'adminPlayer.deleteHandicap': {
      title: 'Delete handicap',
      body: 'Removes that handicap row. Matches already played keep the value that applied on their date only if another row still covers it.'
    },
    'adminPlayer.comps': {
      title: 'Comps',
      body: 'The competitions this player is on, and whether each one is a league or a knockout. Membership is edited on the comp, not here.'
    },

    'adminBulk.back': {
      title: 'Back to players',
      body: 'Returns to the player list.'
    },
    'adminBulk.roster': {
      title: 'Add to a roster',
      body: 'When ticked, each imported player is also added to the comp and group you pick. Leave it off to create players and handicaps only.'
    },
    'adminBulk.comp': {
      title: 'Roster comp',
      body: 'The competition that receives the imported players when “add to a roster” is ticked.'
    },
    'adminBulk.group': {
      title: 'Roster group',
      body: 'The group those players join. Ignored unless you are also adding them to a roster.'
    },
    'adminBulk.csv': {
      title: 'Player rows',
      body: 'One player per line: name, handicap, and the date that handicap starts. Comma or tab. A header row is optional. The player id is taken from the name.'
    },
    'adminBulk.run': {
      title: 'Import rows',
      body: 'Creates or updates each player and handicap. Rows that fail are listed in the log underneath. You can run it again.'
    },
    'adminBulk.log': {
      title: 'Import log',
      body: 'What the last import did, line by line, including any row that was skipped.'
    },
    'adminBulkFx.comp': {
      title: 'Comp',
      body: 'The competition these matches are added to.'
    },
    'adminBulkFx.group': {
      title: 'Group',
      body: 'The group the matches belong to. New players named in the file are added to this group.'
    },
    'adminBulkFx.csv': {
      title: 'Fixture rows',
      body: 'One match per line: week number, then the two player names. Comma or tab. A header row is optional. An unknown name creates a player.'
    },
    'adminBulkFx.run': {
      title: 'Import rows',
      body: 'Adds the matches to the comp and group you picked. The log lists anything that could not be imported. You can run it again.'
    },

    'accounts.note': {
      title: 'Note',
      body: 'An optional reminder of who the code is for. It is not the code, and it is not a player name.'
    },
    'accounts.issue': {
      title: 'Issue code',
      body: 'Creates a registration code. It is shown once, works once, and expires after 30 days. The player uses it on Register.'
    },
    'accounts.code': {
      title: 'New code',
      body: 'The code just issued. Copy or share it now. It cannot be looked up again after you leave.'
    },
    'accounts.copy': {
      title: 'Copy',
      body: 'Copies the code so you can paste it to the player.'
    },
    'accounts.share': {
      title: 'Share',
      body: 'Opens the device share sheet with the code. If sharing is cancelled or unavailable, the code is copied instead.'
    },
    'accounts.invites': {
      title: 'Unused codes',
      body: 'Registration and reset codes that have not been used yet. Revoke throws a code away before anyone uses it.'
    },
    'accounts.revoke': {
      title: 'Revoke',
      body: 'Cancels this unused code. A player can no longer register or reset with it.'
    },
    'accounts.list': {
      title: 'Player accounts',
      body: 'Nicknames that have registered. Tap one to change admin or approver rights, or to issue a password reset.'
    },
    'accounts.account': {
      title: 'Account',
      body: 'Opens that account. You can make them an admin or an approver, disable the account, or issue a reset code.'
    },
    'accounts.dialog': {
      title: 'Account',
      body: 'Rights for this account. An admin can use the manage pages while signed in. An approver can enter and approve any score, and those scores are approved immediately. An approver cannot use the other admin tools.'
    },
    'accounts.admin': {
      title: 'Admin',
      body: 'Gives or removes admin rights. An admin who is signed in sees the manage pages without the secret.'
    },
    'accounts.approver': {
      title: 'Approver',
      body: 'Gives or removes approver rights. An approver can enter, edit, and approve any match. Those scores are approved as soon as they are saved.'
    },
    'accounts.reset': {
      title: 'Password reset',
      body: 'Issues a one-time reset code for this nickname. It lasts 24 hours. The player types it on Forgot password. It is shown once.'
    },
    'accounts.disable': {
      title: 'Disable account',
      body: 'Stops this account from signing in. You can turn the account back on from the same button.'
    },
    'chrome.feedback': {
      title: 'Report a bug or idea',
      body: 'Tells the site\'s maker about a problem or an idea. It notes the page you are on, takes a picture of the screen, and opens a short form for you to describe it. Shown only to admin accounts for now.'
    },
    'chrome.navReports': {
      title: 'Reports',
      body: 'Bugs and ideas sent with the report button, and their status. Shown only to admin accounts.'
    },
    'feedback.kind': {
      title: 'Bug or idea',
      body: 'Bug: something doesn\'t work as it should. Idea: something new or better you would like.'
    },
    'feedback.description': {
      title: 'Description',
      body: 'In your own words. For a bug, what you did, what happened, and what you expected. For an idea, what you would like and why.'
    },
    'feedback.screenshot': {
      title: 'Screenshot',
      body: 'A picture of the screen as it was when you tapped the report button. Tap it to see it larger. Untick to leave it out.'
    },
    'feedback.attach': {
      title: 'Attach a picture',
      body: 'Adds your own pictures, such as a screenshot taken with your phone. Up to three pictures in all. Each is shrunk to about 100 KB.'
    },
    'feedback.includeText': {
      title: 'Text on the page',
      body: 'Sends the text that was on the page and in any open dialog, so the report shows exactly what you saw.'
    },
    'feedback.includeFields': {
      title: 'What\'s filled in',
      body: 'Sends what was typed or chosen in the open dialog and the page\'s boxes and lists. Passwords are never sent.'
    },
    'feedback.details': {
      title: 'Details sent with it',
      body: 'What else goes with every report: the page, its address (with any codes removed), the open dialog, the site version, and the device.'
    },
    'feedback.send': {
      title: 'Send report',
      body: 'Sends the report. It is kept with the site, and you hear back through its status on the Reports page.'
    },
    'feedback.yourReports': {
      title: 'Your reports',
      body: 'Opens the Reports page: what you have sent and what has happened to each report.'
    },
    'feedback.statusFilter': {
      title: 'Status',
      body: 'Shows reports with one status, or all of them. The number is how many have that status.'
    },
    'feedback.list': {
      title: 'Reports',
      body: 'Newest first: the first line of the description, Bug or Idea, where it was sent from, any reply, and its status. Tap one to open it.'
    },
    'feedback.more': {
      title: 'Show older reports',
      body: 'Loads the next, older reports.'
    },
    'feedback.open': {
      title: 'Report',
      body: 'Opens the whole report: the description, the pictures, the page it was sent from, and what was captured with it.'
    },
    'feedback.dialog': {
      title: 'Report',
      body: 'One report in full. An admin account can set its status and reply here.'
    },
    'feedback.images': {
      title: 'Pictures',
      body: 'The screenshot and any attached pictures. Tap one to open it full size.'
    },
    'feedback.openPage': {
      title: 'Open this page',
      body: 'Goes to the page the report was sent from, with the same address.'
    },
    'feedback.captured': {
      title: 'What was captured',
      body: 'Everything sent with the report: the device and screen, open dialogs, what was filled in, and the text on the page.'
    },
    'feedback.review': {
      title: 'Review',
      body: 'For admin accounts: set where the report stands and leave a reply the reporter can read.'
    },
    'feedback.status': {
      title: 'Status',
      body: 'New: not looked at yet. Planned: in a work plan. Done: fixed or built. Declined: not going to be done. Duplicate: the same as another report.'
    },
    'feedback.reviewNote': {
      title: 'Reply to the reporter',
      body: 'A short reply the reporter sees on their Reports page, such as what will change or why it won\'t be done. The review usually writes it. Change it if you want different wording.'
    },
    'feedback.planRef': {
      title: 'Plan item or fix',
      body: 'Where the work for this report is: the plan file and item while it is planned, then the commit that fixed it. The review fills it in, so there is nothing to type here.'
    },
    'feedback.duplicateOf': {
      title: 'Duplicate of',
      body: 'The ID of the report this one repeats. Needed when the status is Duplicate.'
    },
    'feedback.save': {
      title: 'Save',
      body: 'Saves your changes to the report (kind, description, pictures) and, for an admin, the status and the reply. The reporter sees them on their Reports page.'
    },
    'feedback.edit': {
      title: 'Bug or Idea, and the description',
      body: 'Correct the description or switch the report between Bug and Idea, then tap Save. You can change your own report while it is still New; an admin can change any report.'
    },
    'feedback.markSent': {
      title: 'Yellow and red pens',
      body: 'Tap a pen to draw on this picture in that colour and show what the report is about. The marks go into the stored picture when you tap Save; Cancel leaves it as it was.'
    },
    'feedback.mark': {
      title: 'Draw on the picture',
      body: 'Tap a picture to draw on it: circle or underline what you mean, so it is clear which part of the screen the report is about. Undo takes back the last line, Clear all of them, Done keeps them.'
    },
    'feedback.delete': {
      title: 'Delete this report',
      body: 'Deletes the report and its pictures. An admin account can delete any report. A reporter can delete their own while it is still New.'
    }
  }
};
