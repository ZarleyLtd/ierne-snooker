/**
 * Ierne Snooker's settings for the shared feedback report button (assets/js/components/feedback-report.js,
 * synced from cursor-sites-shared/feedback/; never edit that copy). Loaded after player-session.js and
 * api-client.js, and before feedback-report.js. Spec: cursor-sites-shared/feedback/FEEDBACK_REPORT.md.
 * Server: supabase/functions/ierne-api/feedback.ts. Look: assets/css/feedback.css.
 *
 * Reporters are player accounts marked admin. The Admin Mode PIN is not an account and can't report.
 */
var FeedbackReportConfig = {
  cachePrefix: 'ierne-shell-',
  /** Fired by PlayerSession after connect, sign-out and the whoAmI check on page load. */
  accountEvent: 'ierne-player-session-changed',
  libUrl: 'assets/js/vendor/modern-screenshot.js',
  logoPng: 'assets/icons/jpLogo-white-rotated-2000.png',
  /** Admin accounts only. Keep in step with mayReport() in supabase/functions/ierne-api/feedback.ts. */
  canReport: function () {
    if (typeof PlayerSession === 'undefined' || !PlayerSession.isSignedIn()) return false;
    var account = PlayerSession.account();
    return !!(account && account.isAdmin);
  },
  submit: function (payload) {
    return ApiClient.post('submitFeedback', payload);
  },
  /** The Reports page. */
  reportsUrl: function () {
    return 'feedback.html';
  },
  /** The dialog uses the site's dialog card, inputs and buttons (style.css), finished in feedback.css. */
  ui: {
    card: 'feedback-dialog__card',
    head: 'ierne-fb__head',
    title: 'admin-unlock-dialog__title ierne-fb__title',
    aside: 'ierne-fb__aside',
    body: 'ierne-fb__body',
    hint: 'ierne-fb__hint',
    error: 'ierne-fb__error',
    actions: 'admin-unlock-dialog__actions ierne-fb__actions',
    field: 'ierne-fb__field',
    label: 'ierne-fb__label',
    input: 'admin-unlock-dialog__input ierne-fb__input',
    button: 'btn ierne-fb__btn',
    primary: 'ierne-fb__btn--primary',
    quiet: 'ierne-fb__btn--quiet',
    small: 'ierne-fb__btn--small'
  }
};
