// feedback.html: the Reports page. Bugs and ideas sent with the report button
// (components/feedback-report.js, settings in config/feedback-config.js). A reporter sees their own
// reports, with their status and the reply. An admin account sees every report, sets its status and
// reply, and can delete it. A reporter can delete their own report while it is still New.
// Spec: cursor-sites-shared/feedback/FEEDBACK_REPORT.md. Server: supabase/functions/ierne-api/feedback.ts.

var FeedbackPage = (function () {
  var STATUSES = [
    { key: 'new', label: 'New' },
    { key: 'planned', label: 'Planned' },
    { key: 'done', label: 'Done' },
    { key: 'declined', label: 'Declined' },
    { key: 'duplicate', label: 'Duplicate' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatWhen(value) {
    if (!value) return '';
    var d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    try {
      return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
    } catch (e) {
      return d.toLocaleString();
    }
  }

  function statusLabel(key) {
    for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i].key === key) return STATUSES[i].label;
    return key;
  }

  function firstLine(text) {
    var line = String(text || '').split('\n')[0].trim();
    return line.length > 140 ? line.slice(0, 137) + '…' : line;
  }

  function safeUrl(url) {
    return /^https?:\/\//i.test(String(url || '')) ? String(url) : '';
  }

  var self = {
    reports: [],
    nextBefore: null,
    canReview: false,
    open: null,

    init: function () {
      var me = this;
      this.el = {
        gate: document.getElementById('feedbackGate'),
        panel: document.getElementById('feedbackPanel'),
        intro: document.getElementById('feedbackIntro'),
        msg: document.getElementById('feedbackMsg'),
        status: document.getElementById('feedbackStatus'),
        list: document.getElementById('feedbackList'),
        more: document.getElementById('feedbackMore'),
        modal: document.getElementById('feedbackModal'),
        title: document.getElementById('feedbackModalTitle'),
        body: document.getElementById('feedbackModalBody'),
        close: document.getElementById('feedbackModalClose')
      };
      window.addEventListener(PlayerSession.EVENT_NAME, function () { me.syncGate(); });
      this.el.status.addEventListener('change', function () { me.load(false); });
      this.el.more.addEventListener('click', function () { me.load(true); });
      this.el.list.addEventListener('click', function (e) {
        var row = e.target.closest('[data-report]');
        if (row) me.openReport(row.getAttribute('data-report'), row);
      });
      this.el.close.addEventListener('click', function () { me.closeReport(); });
      this.el.modal.addEventListener('click', function (e) {
        if (e.target === me.el.modal) me.closeReport();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && me.open) me.closeReport();
      });
      this.syncGate();
    },

    signedIn: function () {
      return typeof PlayerSession !== 'undefined' && PlayerSession.isSignedIn();
    },

    syncGate: function () {
      var ok = this.signedIn();
      this.el.gate.hidden = ok;
      this.el.panel.hidden = !ok;
      if (!ok) {
        this.closeReport();
        this.reports = [];
        return;
      }
      this.load(false);
    },

    flash: function (text, isErr) {
      this.el.msg.textContent = text || '';
      this.el.msg.className = 'msg' + (isErr ? ' msg--warning' : ' msg--success');
      this.el.msg.hidden = !text;
    },

    statusFilter: function () {
      var v = this.el.status.value;
      return v && v !== 'all' ? v : '';
    },

    load: function (more) {
      var me = this;
      var data = { status: this.statusFilter() || 'all' };
      if (more && this.nextBefore) data.before = this.nextBefore;
      return ApiClient.post('listFeedback', data)
        .then(function (res) {
          me.flash('', false);
          me.canReview = !!res.canReview;
          me.reports = more ? me.reports.concat(res.reports || []) : (res.reports || []);
          me.nextBefore = res.nextBefore || null;
          me.renderFilter(res.counts || {});
          me.el.intro.textContent = me.canReview
            ? 'Every report, newest first. Open one to read it, see its pictures and what was captured, and set its status.'
            : 'Your reports, newest first, and what has happened to them.';
          me.render();
        })
        .catch(function (err) {
          me.flash(err.message || 'Could not load reports', true);
        });
    },

    renderFilter: function (counts) {
      var sel = this.el.status;
      var current = sel.value || 'all';
      var total = 0;
      STATUSES.forEach(function (s) { total += counts[s.key] || 0; });
      sel.innerHTML = '<option value="all">All (' + total + ')</option>' + STATUSES.map(function (s) {
        return '<option value="' + s.key + '">' + s.label + ' (' + (counts[s.key] || 0) + ')</option>';
      }).join('');
      sel.value = current;
    },

    render: function () {
      var me = this;
      if (!this.reports.length) {
        this.el.list.innerHTML = '<p class="admin-player-picks__hint"><em>No reports' +
          (this.statusFilter() ? ' with this status' : '') + ' yet.</em></p>';
      } else {
        this.el.list.innerHTML = this.reports.map(function (r) {
          var meta = [r.kind === 'idea' ? 'Idea' : 'Bug', r.page || 'no page', formatWhen(r.createdAt)];
          if (me.canReview) meta.push('by ' + r.reporterHandle);
          if (r.imageCount) meta.push(r.imageCount + (r.imageCount === 1 ? ' picture' : ' pictures'));
          return (
            '<button type="button" class="admin-ac-row feedback-row" data-help="feedback.open" data-report="' + esc(r.id) + '">' +
            '<span class="admin-ac-row__text">' +
            '<span class="admin-ac-row__title">' + esc(firstLine(r.description)) + '</span>' +
            '<span class="admin-ac-row__meta">' + esc(meta.join(' · ')) + '</span>' +
            (r.reviewNote ? '<span class="admin-ac-row__meta feedback-row__note">Reply: ' + esc(r.reviewNote) + '</span>' : '') +
            '</span>' +
            '<span class="admin-ac-row__badge feedback-status feedback-status--' + esc(r.status) + '">' + esc(statusLabel(r.status)) + '</span>' +
            '</button>'
          );
        }).join('');
      }
      this.el.more.hidden = !this.nextBefore;
    },

    /* ---------- one report ---------- */

    factsHtml: function (r) {
      var c = r.context || {};
      var rows = [
        ['Sent', formatWhen(r.createdAt)],
        ['By', r.reporterHandle + ' (' + r.reporterRole + ')'],
        ['Page', (r.page || 'none') + (c.title ? ' · ' + c.title : '')],
        ['Address', r.url || ''],
        ['Version', r.appVersion || 'unknown'],
        ['Screen', (c.viewport || '?') + ' at ' + (c.devicePixelRatio || 1) + 'x, scrolled ' + (c.scroll || '0,0') + (c.installedApp ? ', installed app' : '')],
        ['Device', c.userAgent || ''],
        ['Dialogs', (c.dialogs || []).map(function (d) { return d.title || '(untitled)'; }).join(', ') || 'none']
      ];
      var html = '<dl class="feedback-dialog__facts">' + rows.map(function (x) {
        return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>';
      }).join('') + '</dl>';
      if (c.fields && c.fields.length) {
        html += '<h3 class="feedback-detail__sub">What was filled in</h3><table class="feedback-detail__fields"><tbody>' +
          c.fields.map(function (f) {
            return '<tr><th>' + esc(f.label) + '<small>' + esc(f.where) + '</small></th><td>' + esc(f.value) + '</td></tr>';
          }).join('') + '</tbody></table>';
      }
      if (c.page) html += '<h3 class="feedback-detail__sub">Page details</h3><pre class="feedback-detail__pre">' + esc(JSON.stringify(c.page, null, 2)) + '</pre>';
      if (r.pageText) html += '<h3 class="feedback-detail__sub">Text on the page</h3><pre class="feedback-detail__pre">' + esc(r.pageText) + '</pre>';
      return html;
    },

    reviewHtml: function (r) {
      return (
        '<div class="feedback-detail__review" data-help="feedback.review">' +
        '<h3 class="feedback-detail__sub">Review</h3>' +
        '<div class="field"><label for="feedbackReviewStatus">Status</label>' +
        '<select id="feedbackReviewStatus" data-help="feedback.status">' +
        STATUSES.map(function (s) {
          return '<option value="' + s.key + '"' + (s.key === r.status ? ' selected' : '') + '>' + s.label + '</option>';
        }).join('') + '</select></div>' +
        '<div class="field js-dup"' + (r.status === 'duplicate' ? '' : ' hidden') + '>' +
        '<label for="feedbackReviewDup">Duplicate of (report ID)</label>' +
        '<input type="text" id="feedbackReviewDup" value="' + esc(r.duplicateOf || '') + '" data-help="feedback.duplicateOf" /></div>' +
        '<div class="field"><label for="feedbackReviewNote">Reply to the reporter</label>' +
        '<textarea id="feedbackReviewNote" rows="3" maxlength="2000" data-help="feedback.reviewNote">' + esc(r.reviewNote || '') + '</textarea></div>' +
        '<p class="feedback-detail__hint">They see this on their Reports page.</p>' +
        '<p class="feedback-detail__planref" data-help="feedback.planRef"><strong>Plan item or fix:</strong> ' +
        (r.planRef ? '<code>' + esc(r.planRef) + '</code>' : '<em>not planned yet</em>') +
        ' <span class="feedback-detail__hint">(filled in by the review)</span></p>' +
        '</div>'
      );
    },

    openReport: function (id, anchor) {
      var me = this;
      var account = PlayerSession.account() || {};
      ApiClient.post('getFeedback', { id: id })
        .then(function (res) {
          var r = res.report;
          var url = safeUrl(r.url);
          var mine = !!account.handle && r.reporterHandle === account.handle;
          var mayDelete = me.canReview || (mine && r.status === 'new');
          me.open = r;
          me.el.title.textContent = (r.kind === 'idea' ? 'Idea' : 'Bug') + ' · ' + statusLabel(r.status);
          me.el.body.innerHTML =
            '<p class="feedback-detail__meta">' + esc(formatWhen(r.createdAt)) + (me.canReview ? ' · by ' + esc(r.reporterHandle) : '') + '</p>' +
            '<div class="feedback-detail__desc">' + esc(r.description) + '</div>' +
            (r.images && r.images.length
              ? '<div class="feedback-detail__images" data-help="feedback.images">' + r.images.map(function (im, i) {
                return im.url
                  ? '<a href="' + esc(im.url) + '" target="_blank" rel="noopener"><img src="' + esc(im.url) + '" alt="Picture ' + (i + 1) + '"></a>'
                  : '<em>Picture ' + (i + 1) + ' is missing</em>';
              }).join('') + '</div>'
              : '') +
            (url ? '<p><a href="' + esc(url) + '" data-help="feedback.openPage">Open this page</a></p>' : '') +
            (!me.canReview && r.reviewNote ? '<p class="msg msg--info"><strong>Reply:</strong> ' + esc(r.reviewNote) + '</p>' : '') +
            (me.canReview ? me.reviewHtml(r) : '') +
            '<details class="feedback-detail__more" data-help="feedback.captured"><summary>What was captured</summary>' + me.factsHtml(r) + '</details>' +
            '<p id="feedbackModalMsg" class="msg" hidden></p>' +
            '<div class="feedback-detail__actions">' +
            (me.canReview ? '<button type="button" class="btn admin-ac-btn" id="feedbackSave" data-help="feedback.save">Save</button>' : '') +
            (mayDelete ? '<button type="button" class="btn admin-ac-btn btn-danger" id="feedbackDelete" data-help="feedback.delete">Delete this report</button>' : '') +
            '</div>';
          if (me.canReview) {
            var statusSel = document.getElementById('feedbackReviewStatus');
            statusSel.addEventListener('change', function () {
              me.el.body.querySelector('.js-dup').hidden = statusSel.value !== 'duplicate';
            });
            document.getElementById('feedbackSave').addEventListener('click', function () { me.save(r); });
          }
          var del = document.getElementById('feedbackDelete');
          if (del) del.addEventListener('click', function () { me.remove(r); });
          me.el.modal.hidden = false;
          me.el.modal.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        })
        .catch(function (err) {
          if (window.BriefMessage && anchor) BriefMessage.show(err.message || 'Could not open the report', anchor, { durationMs: 2600 });
          else me.flash(err.message || 'Could not open the report', true);
        });
    },

    closeReport: function () {
      this.open = null;
      if (!this.el || !this.el.modal) return;
      this.el.modal.classList.remove('is-open');
      this.el.modal.hidden = true;
      this.el.body.innerHTML = '';
      document.body.style.overflow = '';
    },

    modalMsg: function (text, isErr) {
      var el = document.getElementById('feedbackModalMsg');
      if (!el) return;
      el.textContent = text || '';
      el.className = 'msg' + (isErr ? ' msg--warning' : ' msg--success');
      el.hidden = !text;
    },

    save: function (r) {
      var me = this;
      var status = document.getElementById('feedbackReviewStatus').value;
      var data = {
        id: r.id,
        status: status,
        reviewNote: document.getElementById('feedbackReviewNote').value,
        duplicateOf: status === 'duplicate' ? document.getElementById('feedbackReviewDup').value.trim() : ''
      };
      this.modalMsg('Saving…', false);
      ApiClient.post('setFeedbackStatus', data)
        .then(function () {
          me.closeReport();
          me.flash('Report saved.', false);
          return me.load(false);
        })
        .catch(function (err) {
          me.modalMsg(err.message || 'Could not save', true);
        });
    },

    remove: function (r) {
      var me = this;
      if (!window.confirm('Delete this report? The report and its pictures are deleted for good.')) return;
      this.modalMsg('Deleting…', false);
      ApiClient.post('deleteFeedback', { id: r.id })
        .then(function () {
          me.closeReport();
          me.flash('Report deleted.', false);
          return me.load(false);
        })
        .catch(function (err) {
          me.modalMsg(err.message || 'Could not delete', true);
        });
    }
  };

  return self;
})();
