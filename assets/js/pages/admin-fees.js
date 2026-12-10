// Admin — entry fees: who has paid for a competition, how, and the competition's fee.
// Reads and writes only fee data (getEntryFees, saveEntryFee, setCompetitionEntryFee);
// who is in a competition is still managed on Manage Comps / Manage Players.

var AdminFeesPage = (function () {
  var COMP_KEY = 'ierneFeesCompId';
  var METHOD_KEY = 'ierneFeesLastMethod';
  var SOMEONE_ELSE = '__other__';
  var METHOD_LABELS = {
    cash: 'Cash',
    bank_transfer: 'Bank transfer',
    revolut: 'Revolut',
    card: 'Card',
    other: 'Other',
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** "12", "12.5", "12,50", "€12" → 1250 cents; '' → null; NaN when not a sum of money. */
  function parseEuro(text) {
    var s = String(text == null ? '' : text).trim().replace(/^€\s*/, '').replace(',', '.');
    if (!s) return null;
    if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
    return Math.round(parseFloat(s) * 100);
  }

  /** 1250 → "12.50"; null → "". */
  function euroInput(cents) {
    if (cents == null || cents === '') return '';
    return (Number(cents) / 100).toFixed(2);
  }

  /** 1250 → "€12.50", 1000 → "€10". */
  function euro(cents) {
    var n = Number(cents) || 0;
    return '€' + (n % 100 === 0 ? String(n / 100) : (n / 100).toFixed(2));
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function shortDate(iso) {
    if (!iso) return '';
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    try {
      return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    } catch (e) {
      return iso;
    }
  }

  function storageGet(key) {
    try {
      return sessionStorage.getItem(key) || localStorage.getItem(key) || '';
    } catch (e) {
      return '';
    }
  }

  function storageSet(key, value, local) {
    try {
      (local ? localStorage : sessionStorage).setItem(key, value);
    } catch (e) {}
  }

  var self = {
    competitions: [],
    data: null,
    openPlayerId: '',
    loadSeq: 0,

    adminEvt: function () {
      return typeof AdminMode !== 'undefined' ? AdminMode.EVENT_NAME : 'ierne-admin-mode-changed';
    },

    isUnlocked: function () {
      return typeof AdminMode !== 'undefined' && AdminMode.isUnlocked();
    },

    init: function () {
      var me = this;
      this.el = {
        gate: document.getElementById('adminFeesGate'),
        panel: document.getElementById('adminFeesPanel'),
        msg: document.getElementById('adminFeesMsg'),
        comp: document.getElementById('adminFeesComp'),
        fee: document.getElementById('adminFeesFee'),
        feeSave: document.getElementById('adminFeesFeeSave'),
        summary: document.getElementById('adminFeesSummary'),
        list: document.getElementById('adminFeesList'),
        modal: document.getElementById('adminFeeModal'),
        title: document.getElementById('adminFeeTitle'),
        close: document.getElementById('adminFeeClose'),
        form: document.getElementById('adminFeeForm'),
        paid: document.getElementById('adminFeePaid'),
        amount: document.getElementById('adminFeeAmount'),
        date: document.getElementById('adminFeeDate'),
        datePicker: document.getElementById('adminFeeDatePicker'),
        method: document.getElementById('adminFeeMethod'),
        paidBy: document.getElementById('adminFeePaidBy'),
        paidByName: document.getElementById('adminFeePaidByName'),
        note: document.getElementById('adminFeeNote'),
        recorded: document.getElementById('adminFeeRecorded'),
        cancel: document.getElementById('adminFeeCancel'),
        save: document.getElementById('adminFeeSave'),
        dialogMsg: document.getElementById('adminFeeMsg'),
      };

      window.addEventListener(this.adminEvt(), function () {
        me.syncGate();
      });
      this.el.comp.addEventListener('change', function () {
        storageSet(COMP_KEY, me.el.comp.value);
        me.loadFees();
      });
      this.el.feeSave.addEventListener('click', function () {
        me.saveCompFee();
      });
      this.el.fee.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          me.saveCompFee();
        }
      });
      this.el.list.addEventListener('click', function (e) {
        var row = e.target.closest('[data-player]');
        if (row) me.openFee(row.getAttribute('data-player'));
      });
      this.el.close.addEventListener('click', function () {
        me.closeFee();
      });
      this.el.cancel.addEventListener('click', function () {
        me.closeFee();
      });
      this.el.modal.addEventListener('click', function (e) {
        if (e.target === me.el.modal) me.closeFee();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !me.el.modal.hidden) me.closeFee();
      });
      this.el.paid.addEventListener('change', function () {
        if (me.el.paid.checked) me.fillPaidDefaults();
      });
      this.el.date.addEventListener('blur', function () {
        me.normalizeDate();
      });
      this.el.datePicker.addEventListener('change', function () {
        if (me.el.datePicker.value) me.setDate(me.el.datePicker.value);
      });
      this.el.paidBy.addEventListener('change', function () {
        me.syncPaidByName();
      });
      this.el.form.addEventListener('submit', function (e) {
        e.preventDefault();
        me.saveFee();
      });
      this.syncGate();
    },

    flash: function (text, isErr) {
      this.el.msg.textContent = text || '';
      this.el.msg.className = 'msg' + (isErr ? ' msg--warning' : ' msg--success');
      this.el.msg.hidden = !text;
    },

    dialogMsg: function (text, isErr) {
      this.el.dialogMsg.textContent = text || '';
      this.el.dialogMsg.className =
        'msg admin-modal__msg admin-modal__msg--below-actions' + (isErr ? ' msg--warning' : ' msg--success');
      this.el.dialogMsg.hidden = !text;
    },

    syncGate: function () {
      var ok = this.isUnlocked();
      this.el.gate.hidden = ok;
      this.el.panel.hidden = !ok;
      if (!ok) {
        this.closeFee();
        return;
      }
      this.loadCompetitions();
    },

    loadCompetitions: function () {
      var me = this;
      return ApiClient.get({ action: 'getCompetitions' })
        .then(function (r) {
          me.competitions = r.competitions || [];
          me.renderCompPicker();
          return me.loadFees();
        })
        .catch(function (err) {
          me.flash(err.message || 'Could not load competitions', true);
        });
    },

    renderCompPicker: function () {
      var comps = this.competitions;
      var wanted = '';
      try {
        wanted = new URLSearchParams(window.location.search).get('comp') || '';
      } catch (e) {}
      wanted = wanted || storageGet(COMP_KEY);
      var has = function (id) {
        return comps.some(function (c) {
          return c.compId === id;
        });
      };
      if (!has(wanted)) {
        var current = comps.find(function (c) {
          return c.isCurrent;
        });
        wanted = current ? current.compId : comps[0] ? comps[0].compId : '';
      }
      this.el.comp.innerHTML = comps
        .map(function (c) {
          return (
            '<option value="' + esc(c.compId) + '"' + (c.compId === wanted ? ' selected' : '') + '>' +
            esc(c.name + (c.isCurrent ? ' (current)' : '')) +
            '</option>'
          );
        })
        .join('');
      this.el.comp.value = wanted;
    },

    compId: function () {
      return this.el.comp.value || '';
    },

    loadFees: function () {
      var me = this;
      var compId = this.compId();
      var seq = ++this.loadSeq;
      if (!compId) {
        this.data = null;
        this.render();
        return Promise.resolve();
      }
      this.el.list.innerHTML = '<p class="admin-player-picks__hint"><em>Loading…</em></p>';
      return ApiClient.post('getEntryFees', { compId: compId })
        .then(function (r) {
          if (seq !== me.loadSeq) return;
          me.flash('', false);
          me.data = r;
          me.render();
        })
        .catch(function (err) {
          if (seq !== me.loadSeq) return;
          me.flash(err.message || 'Could not load entry fees', true);
          me.el.list.innerHTML = '';
        });
    },

    entrant: function (playerId) {
      var list = (this.data && this.data.entrants) || [];
      return list.find(function (e) {
        return e.playerId === playerId;
      });
    },

    paidByLabel: function (e) {
      return e.paidByPlayerName || e.paidByName || '';
    },

    render: function () {
      var d = this.data;
      this.el.fee.value = d ? euroInput(d.entryFeeCents) : '';
      if (!d) {
        this.el.summary.textContent = '';
        this.el.list.innerHTML = '<p class="admin-player-picks__hint"><em>No competitions yet.</em></p>';
        return;
      }
      var entrants = (d.entrants || []).slice();
      var paid = entrants.filter(function (e) {
        return e.paid;
      });
      var collected = paid.reduce(function (sum, e) {
        return sum + (Number(e.amountCents) || 0);
      }, 0);
      var parts = ['Paid ' + paid.length + ' of ' + entrants.length, 'collected ' + euro(collected)];
      if (d.entryFeeCents != null) {
        parts.push('still owed ' + euro(Math.max(0, entrants.length * d.entryFeeCents - collected)));
      }
      this.el.summary.textContent = entrants.length ? parts.join(' · ') : '';

      if (!entrants.length) {
        this.el.list.innerHTML =
          '<p class="admin-player-picks__hint"><em>No players in this competition yet. Add them on Manage Comps.</em></p>';
        return;
      }
      // Unpaid first, by name (the server sends them by name); then paid, latest payment first.
      entrants = entrants
        .filter(function (e) {
          return !e.paid;
        })
        .concat(
          paid.slice().sort(function (a, b) {
            var byDate = String(b.paidOn || '').localeCompare(String(a.paidOn || ''));
            if (byDate) return byDate;
            return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
          })
        );
      var me = this;
      this.el.list.innerHTML = entrants
        .map(function (e) {
          var meta = [];
          if (e.paid) {
            if (e.amountCents != null) meta.push(euro(e.amountCents));
            if (e.method) meta.push(METHOD_LABELS[e.method] || e.method);
            if (e.paidOn) meta.push(shortDate(e.paidOn));
            var by = me.paidByLabel(e);
            if (by) meta.push('paid by ' + by);
          }
          if (e.note) meta.push(e.note);
          return (
            '<button type="button" class="admin-ac-row admin-fees-row' + (e.paid ? ' is-paid' : '') +
            '" data-help="fees.player" data-player="' + esc(e.playerId) + '">' +
            '<span class="admin-ac-row__text">' +
            '<span class="admin-ac-row__title">' + esc(e.playerName) + '</span>' +
            (meta.length ? '<span class="admin-ac-row__meta">' + esc(meta.join(' · ')) + '</span>' : '') +
            '</span>' +
            '<span class="admin-ac-row__badge admin-fees-row__badge">' + (e.paid ? 'Paid' : 'Unpaid') + '</span>' +
            '</button>'
          );
        })
        .join('');
    },

    saveCompFee: function () {
      var me = this;
      var compId = this.compId();
      if (!compId) return;
      var cents = parseEuro(this.el.fee.value);
      if (typeof cents === 'number' && isNaN(cents)) {
        this.flash('Enter the fee as an amount, e.g. 10 or 7.50.', true);
        return;
      }
      this.el.feeSave.disabled = true;
      ApiClient.post('setCompetitionEntryFee', { compId: compId, entryFeeCents: cents })
        .then(function () {
          return me.loadFees();
        })
        .then(function () {
          me.flash(cents == null ? 'Entry fee cleared.' : 'Entry fee saved: ' + euro(cents) + '.', false);
        })
        .catch(function (err) {
          me.flash(err.message || 'Could not save the entry fee', true);
        })
        .finally(function () {
          me.el.feeSave.disabled = false;
        });
    },

    renderPaidByOptions: function (e) {
      var players = (this.data && this.data.players) || [];
      var html = '<option value="">' + esc(e.playerName) + ' (themselves)</option>';
      html += players
        .filter(function (p) {
          return p.playerId !== e.playerId;
        })
        .map(function (p) {
          return '<option value="' + esc(p.playerId) + '">' + esc(p.playerName) + '</option>';
        })
        .join('');
      html += '<option value="' + SOMEONE_ELSE + '">Someone else…</option>';
      this.el.paidBy.innerHTML = html;
      if (e.paidByPlayerId) {
        this.el.paidBy.value = e.paidByPlayerId;
        // A player no longer active is not in the list: keep them as a named option.
        if (this.el.paidBy.value !== e.paidByPlayerId) {
          var opt = document.createElement('option');
          opt.value = e.paidByPlayerId;
          opt.textContent = e.paidByPlayerName || e.paidByPlayerId;
          this.el.paidBy.insertBefore(opt, this.el.paidBy.lastChild);
          this.el.paidBy.value = e.paidByPlayerId;
        }
      } else if (e.paidByName) {
        this.el.paidBy.value = SOMEONE_ELSE;
      } else {
        this.el.paidBy.value = '';
      }
      this.el.paidByName.value = e.paidByName || '';
      this.syncPaidByName();
    },

    syncPaidByName: function () {
      var other = this.el.paidBy.value === SOMEONE_ELSE;
      this.el.paidByName.hidden = !other;
      if (other && !this.el.paidByName.value) this.el.paidByName.focus();
    },

    /** Shows an ISO date as "9 Dec 2026" (blank clears it) and keeps the calendar in step. */
    setDate: function (iso) {
      iso = iso || '';
      this.el.datePicker.value = iso;
      this.el.date.value =
        iso && typeof Formatters !== 'undefined' ? Formatters.formatMatchDateDisplay(iso) || iso : iso;
    },

    /** The typed date as YYYY-MM-DD: '' when blank, null when it isn't a date. */
    dateISO: function () {
      var raw = this.el.date.value.trim();
      if (!raw) return '';
      return (typeof Formatters !== 'undefined' && Formatters.parseMatchDateToISO(raw)) || null;
    },

    /** Rewrites a typed date ("9/12/2026", "9 december 2026") as "9 Dec 2026". */
    normalizeDate: function () {
      var iso = this.dateISO();
      if (iso) this.setDate(iso);
    },

    /** Amount = the competition's fee, date = today, method = the last one used, where blank. */
    fillPaidDefaults: function () {
      var fee = this.data ? this.data.entryFeeCents : null;
      if (!this.el.amount.value && fee != null) this.el.amount.value = euroInput(fee);
      if (!this.el.date.value) this.setDate(todayISO());
      if (!this.el.method.value) this.el.method.value = storageGet(METHOD_KEY) || '';
    },

    openFee: function (playerId) {
      var e = this.entrant(playerId);
      if (!e) return;
      this.openPlayerId = playerId;
      this.el.title.textContent = e.playerName;
      this.el.paid.checked = e.paid || !e.updatedAt; // a first record starts as paid
      this.el.amount.value = euroInput(e.amountCents);
      this.setDate(e.paidOn || '');
      this.el.method.value = e.method || '';
      this.el.note.value = e.note || '';
      this.renderPaidByOptions(e);
      if (this.el.paid.checked) this.fillPaidDefaults();
      if (e.updatedAt) {
        var when = new Date(e.updatedAt);
        this.el.recorded.textContent =
          'Last saved by ' + (e.recordedBy || 'an admin') +
          (isNaN(when.getTime()) ? '' : ', ' + when.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })) +
          '.';
        this.el.recorded.hidden = false;
      } else {
        this.el.recorded.hidden = true;
      }
      this.dialogMsg('', false);
      this.el.modal.hidden = false;
      this.el.modal.classList.add('is-open');
      this.el.save.focus();
    },

    closeFee: function () {
      this.openPlayerId = '';
      if (!this.el || !this.el.modal) return;
      this.el.modal.classList.remove('is-open');
      this.el.modal.hidden = true;
    },

    saveFee: function () {
      var me = this;
      var playerId = this.openPlayerId;
      if (!playerId) return;
      var cents = parseEuro(this.el.amount.value);
      if (typeof cents === 'number' && isNaN(cents)) {
        this.dialogMsg('Enter the amount as e.g. 10 or 7.50.', true);
        return;
      }
      var paidOn = this.dateISO();
      if (paidOn === null) {
        this.dialogMsg('Enter the date paid as e.g. 9 Dec 2026.', true);
        return;
      }
      var paidBy = this.el.paidBy.value;
      var other = paidBy === SOMEONE_ELSE;
      var paidByName = other ? this.el.paidByName.value.trim() : '';
      if (other && !paidByName) {
        this.dialogMsg('Say who paid, or pick a player.', true);
        return;
      }
      var method = this.el.method.value;
      this.el.save.disabled = true;
      this.dialogMsg('Saving…', false);
      ApiClient.post('saveEntryFee', {
        compId: this.compId(),
        playerId: playerId,
        paid: this.el.paid.checked,
        amountCents: cents,
        paidOn: paidOn || null,
        method: method || null,
        paidByPlayerId: other ? null : paidBy || null,
        paidByName: paidByName || null,
        note: this.el.note.value.trim() || null,
      })
        .then(function (r) {
          if (method) storageSet(METHOD_KEY, method, true);
          me.data = r;
          me.render();
          me.closeFee();
        })
        .catch(function (err) {
          me.dialogMsg(err.message || 'Could not save', true);
        })
        .finally(function () {
          me.el.save.disabled = false;
        });
    },
  };

  return self;
})();
