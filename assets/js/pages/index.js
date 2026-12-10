// Home Page — carousel cards for each current competition (league KO stages omitted; shown on parent league card).

const IndexPage = {
  _carouselIndex: 0,
  _controlsBound: false,

  viewport: function () {
    return document.getElementById('home-carousel-viewport');
  },

  track: function () {
    return document.getElementById('home-carousel-track');
  },

  slides: function () {
    var track = IndexPage.track();
    return track ? track.querySelectorAll('.home-carousel__slide') : [];
  },

  topPlayersLabel: function (rows) {
    var sorted = LeagueStandings.sort(rows || []);
    if (!sorted.length) return 'N/A';
    var topPts = Formatters.toInt(sorted[0].Pts, 0);
    var topPM = Formatters.toInt(sorted[0]['+/-'], 0);
    var leaders = sorted.filter(function (r) {
      return Formatters.toInt(r.Pts, 0) === topPts && Formatters.toInt(r['+/-'], 0) === topPM;
    });
    if (leaders.length === 0) return sorted[0]['Player Name'] || 'N/A';
    if (leaders.length === 1) return leaders[0]['Player Name'];
    return (
      leaders
        .map(function (r) {
          return r['Player Name'];
        })
        .join(' & ') + ' (tied)'
    );
  },

  buildLeagueCard: function (comp, groups) {
    var card = document.createElement('article');
    card.className = 'home-comp-card home-comp-card--league';
    card.setAttribute('data-comp-id', comp.compId);
    card.setAttribute('data-help', 'home.card');

    var html = '';
    html += '<p class="align-center home-comp-card__subtitle">League stage &mdash; current leaders</p>';

    (groups || []).forEach(function (grp) {
      var label = IndexPage.topPlayersLabel(grp.rows || []);
      html += '<div class="home-leader-group">';
      html +=
        '<h3 class="align-center"><span style="color:#169179;">' +
        IndexPage.esc(grp.name || grp.groupId) +
        '</span></h3>';
      html +=
        '<h3 class="align-center"><span class="home-comp-card__leader">' +
        IndexPage.esc(label) +
        '</span></h3>';
      html += '</div>';
    });

    if (!(groups || []).length) {
      html += '<p class="align-center"><em>No groups yet</em></p>';
    }

    card.innerHTML = html;
    return card;
  },

  buildKnockoutCard: function (comp, fixtures) {
    var card = document.createElement('article');
    card.className = 'home-comp-card home-comp-card--knockout';
    card.setAttribute('data-comp-id', comp.compId);
    card.setAttribute('data-help', 'home.card');

    var bracket = document.createElement('div');
    bracket.className = 'home-comp-card__bracket ko-bracket-page';
    card.appendChild(bracket);

    if (typeof KnockoutBracket !== 'undefined') {
      KnockoutBracket.render(bracket, fixtures, {
        stageNav: true,
        resultOpener: IndexPage.resultOpener(fixtures),
        doubleElim:
          typeof CurrentCompetition !== 'undefined' &&
          CurrentCompetition.isDoubleEliminatorComp &&
          CurrentCompetition.isDoubleEliminatorComp(comp),
      });
    } else {
      bracket.innerHTML = '<p class="align-center"><em>Bracket unavailable.</em></p>';
    }

    return card;
  },

  /** Lets the draw open Enter Score for matches this user may enter (see FixturesPage). */
  resultOpener: function (fixtures) {
    if (typeof FixturesPage === 'undefined' || !FixturesPage.resultOpenerForMatch) return null;
    var options = FixturesPage.knockoutResultOptions(fixtures);
    return function (match) {
      return FixturesPage.resultOpenerForMatch(match, options);
    };
  },

  /** Redraws the cards (after a result is saved, or sign-in / Admin Mode changes). */
  refresh: function () {
    if (IndexPage._refreshing) {
      IndexPage._refreshAgain = true;
      return;
    }
    IndexPage._refreshing = true;
    IndexPage.renderCarousel()
      .catch(function (e) {
        console.error(e);
      })
      .then(function () {
        IndexPage._refreshing = false;
        if (IndexPage._refreshAgain) {
          IndexPage._refreshAgain = false;
          IndexPage.refresh();
        }
      });
  },

  esc: function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  loadCardData: async function (comp) {
    if (CurrentCompetition.isKnockoutComp(comp)) {
      var fxKo = await ApiClient.get({ action: 'getFixtures', comp: comp.compId });
      return IndexPage.buildKnockoutCard(comp, fxKo.fixtures || []);
    }

    var koComp = CurrentCompetition.findAssociatedKnockout(comp);
    if (koComp) {
      var koFx = await ApiClient.get({ action: 'getFixtures', comp: koComp.compId });
      if ((koFx.fixtures || []).length) {
        return IndexPage.buildKnockoutCard(comp, koFx.fixtures || []);
      }
    }

    var st = await ApiClient.get({ action: 'getStandings', comp: comp.compId });
    return IndexPage.buildLeagueCard(comp, st.groups || []);
  },

  renderCarousel: async function () {
    var track = document.getElementById('home-carousel-track');
    if (!track) return;

    var comps = CurrentCompetition.carouselComps();
    track.innerHTML = '';

    if (!comps.length) {
      track.innerHTML = '<p class="align-center"><em>No current competitions.</em></p>';
      IndexPage.updateCompHeader();
      return;
    }

    var cards = await Promise.all(
      comps.map(function (comp) {
        return IndexPage.loadCardData(comp);
      })
    );

    cards.forEach(function (card) {
      var slide = document.createElement('div');
      slide.className = 'home-carousel__slide';
      slide.appendChild(card);
      track.appendChild(slide);
    });

    var selectedId = CurrentCompetition.getCompId();
    var startIdx = comps.findIndex(function (c) {
      return c.compId === selectedId;
    });
    IndexPage._carouselIndex = startIdx >= 0 ? startIdx : 0;
    IndexPage.updateCompHeader();
    IndexPage.bindCarouselControls();
    IndexPage.updateCarouselPosition(false);
    IndexPage.relayoutKnockoutBrackets();
  },

  updateCompHeader: function () {
    var el = document.getElementById('home-carousel-comp-title');
    var comps = CurrentCompetition.carouselComps();
    if (!el) return;
    if (!comps.length) {
      el.textContent = '';
      return;
    }
    var comp = comps[IndexPage._carouselIndex];
    el.textContent = comp && comp.name ? comp.name : '';
  },

  bindCarouselControls: function () {
    if (IndexPage._controlsBound) return;
    IndexPage._controlsBound = true;

    var prev = document.getElementById('home-carousel-prev');
    var next = document.getElementById('home-carousel-next');
    if (prev) {
      prev.addEventListener('click', function () {
        IndexPage.goToSlide(IndexPage._carouselIndex - 1, true);
      });
    }
    if (next) {
      next.addEventListener('click', function () {
        IndexPage.goToSlide(IndexPage._carouselIndex + 1, true);
      });
    }

    window.addEventListener('resize', function () {
      IndexPage.updateCarouselPosition(false);
    });
  },

  syncViewportHeight: function () {
    var viewport = IndexPage.viewport();
    var slides = IndexPage.slides();
    if (!viewport || !slides.length) return;
    var slide = slides[IndexPage._carouselIndex];
    if (!slide) return;
    viewport.style.height = slide.offsetHeight + 'px';
  },

  updateArrows: function () {
    var comps = CurrentCompetition.carouselComps();
    var prev = document.getElementById('home-carousel-prev');
    var next = document.getElementById('home-carousel-next');
    var count = comps.length;
    var idx = IndexPage._carouselIndex;

    if (prev) {
      var showPrev = count > 1 && idx > 0;
      prev.classList.toggle('is-unavailable', !showPrev);
      prev.disabled = !showPrev;
      prev.setAttribute('aria-hidden', showPrev ? 'false' : 'true');
    }
    if (next) {
      var showNext = count > 1 && idx < count - 1;
      next.classList.toggle('is-unavailable', !showNext);
      next.disabled = !showNext;
      next.setAttribute('aria-hidden', showNext ? 'false' : 'true');
    }
  },

  scrollPageToTop: function () {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  },

  goToSlide: function (index, syncCompetition) {
    var track = IndexPage.track();
    var comps = CurrentCompetition.carouselComps();
    if (!track || !comps.length) return;

    var max = comps.length - 1;
    var next = Math.max(0, Math.min(index, max));
    if (next === IndexPage._carouselIndex && !syncCompetition) {
      IndexPage.syncViewportHeight();
      IndexPage.updateArrows();
      return;
    }
    IndexPage._carouselIndex = next;
    IndexPage.updateCarouselPosition(true);

    if (syncCompetition) {
      CurrentCompetition.setCompId(comps[next].compId);
    }

    IndexPage.scrollPageToTop();
  },

  updateCarouselPosition: function (animate) {
    var track = IndexPage.track();
    var viewport = IndexPage.viewport();
    var slides = IndexPage.slides();
    if (!track || !viewport) return;

    var slideWidth = viewport.offsetWidth;
    slides.forEach(function (slide) {
      slide.style.flexBasis = slideWidth + 'px';
      slide.style.width = slideWidth + 'px';
    });

    track.style.transition = animate ? 'transform 0.35s ease' : 'none';
    track.style.transform = 'translateX(-' + IndexPage._carouselIndex * slideWidth + 'px)';

    window.requestAnimationFrame(function () {
      IndexPage.syncViewportHeight();
      IndexPage.updateArrows();
      IndexPage.updateCompHeader();
      IndexPage.relayoutKnockoutBrackets();
    });
  },

  relayoutKnockoutBrackets: function () {
    if (typeof KnockoutBracket === 'undefined' || !KnockoutBracket.relayout) return;
    var slide = IndexPage.slides()[IndexPage._carouselIndex];
    if (!slide) return;
    slide.querySelectorAll('.home-comp-card__bracket').forEach(function (bracket) {
      KnockoutBracket.relayout(bracket);
    });
  },

  init: async function () {
    var root = document.getElementById('home-carousel');
    if (!root) return;

    if (typeof FixturesPage !== 'undefined' && document.getElementById('fixture-result-dialog')) {
      FixturesPage.bindResultDialog();
      FixturesPage.ensureHandicapsLoaded();
      window.addEventListener(FixturesPage.RESULT_SAVED_EVENT, IndexPage.refresh);
      window.addEventListener(FixturesPage.adminModeEvent(), IndexPage.refresh);
      if (typeof PlayerSession !== 'undefined' && PlayerSession.EVENT_NAME) {
        window.addEventListener(PlayerSession.EVENT_NAME, IndexPage.refresh);
      }
    }

    await CurrentCompetition.whenReady(function () {
      return IndexPage.renderCarousel();
    });

    window.addEventListener(CurrentCompetition.EVENT_NAME, function (ev) {
      var comps = CurrentCompetition.carouselComps();
      var idx = comps.findIndex(function (c) {
        return c.compId === (ev.detail && ev.detail.compId);
      });
      if (idx >= 0 && idx !== IndexPage._carouselIndex) {
        IndexPage.goToSlide(idx, false);
      }
    });
  },
};
