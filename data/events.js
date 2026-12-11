/* ==========================================================================
   PSD Esports — the year at a glance: every league and one-day tournament.

   THIS IS THE FILE YOU EDIT TO ADD A GAME OR EVENT TO THE HOME PAGE.

   The home page reads this list to draw the "2026-27 at a Glance" timeline,
   and to decide what the big hero at the top counts down to. Rocket League's
   own dates still live in data/leagues.js; this file only says where Rocket
   League sits in the year.

   Each event:
     id        short name, unique
     game      which icon to draw (see ICONS below)
     kind      'league' (runs for weeks) or 'tournament' (one day)
     name      what the timeline card calls it
     start     'YYYY-MM-DD' first day (a tournament's only day)
     startTime 'HH:MM' optional, so the countdown hits the real first match
     end       'YYYY-MM-DD' last day (leagues: finals or final competition)
     endLabel  what the end date is called ('Finals', 'Competition')
     href      the event's page. Leave it '' and the card has no link yet.
     announced false keeps the name hidden: the card says "Something is being
               built". Flip to true on announcement day.
     champions text shown once the event is over
     blurb     one short line for the hero when this event is up next
     comingSoon true shows "Coming soon" instead of the date on its card

   To make Minecraft public: set href to '/minecraft/index.html' (and take
   the Draft bar and noindex tag off the minecraft pages).
   To make Mario Kart public: same, with '/mario-kart/index.html'.
   ========================================================================== */

(function (root) {
  'use strict';

  var EVENTS = [
    {
      id: 'rocket-league', game: 'rocket-league', kind: 'league',
      name: 'Rocket League', season: 'Fall League',
      start: '2026-09-21', startTime: '16:00',
      end: '2027-01-23', endLabel: 'Finals',
      href: '/rocket-league/finals.html',
      announced: true,
      champions: '',
      blurb: 'Thirteen schools. One arena at the end of it.'
    },
    {
      id: 'smash', game: 'smash', kind: 'tournament',
      name: 'Super Smash Bros.', season: 'Tournament',
      start: '2026-11-14', end: '2026-11-14',
      href: '/smash/index.html',
      announced: true,
      champions: 'Mesquite (Grade 5 & Under) · Sage (Grades 6–8)'
    },
    {
      id: 'minecraft', game: 'minecraft', kind: 'league',
      name: 'Minecraft', season: 'Spring League',
      start: '2027-02-01',
      end: '2027-05-22', endLabel: 'Competition',
      href: '',                       // '/minecraft/index.html' when it goes live
      announced: true,
      champions: '',
      blurb: 'Elementary and middle school teams, building toward one big competition day.'
    },
    {
      id: 'mario-kart', game: 'mario-kart', kind: 'tournament',
      name: 'Mario Kart', season: 'Tournament',
      start: '2027-04-03', end: '2027-04-03',
      href: '',                       // '/mario-kart/index.html' when it goes live
      announced: true,
      comingSoon: true,               // take out once the details are set
      champions: '',
      blurb: 'A Saturday of racing for both divisions, live at the arena.'
    }
  ];

  /* Drawn icons (inline SVG), the same ones the site menu and Champions page
     use, so they look the same on every device. */
  var S = 'style="height:1.15em;width:auto;vertical-align:-0.22em" aria-hidden="true" focusable="false"';
  var ICONS = {
    'rocket-league': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 37 24" ' + S + '><path d="M0.3 15.6 3.1 14.4 3.1 17.6Z" fill="#FFD166"/><g transform="translate(33.2 0) scale(-1 1)"><path d="M2 19 2.6 15 9 14.2 14.6 10.6H22L25.6 14 30.2 15 31.2 19Z" fill="#FF8A1F"/><path d="M15.4 11.8H21.4L23.6 14.2H12.4Z" fill="#2E9BFF"/><path d="M2.4 17.4H31" stroke="#c2600c" stroke-width="1.1"/><circle cx="8.6" cy="19" r="3.5" fill="#15171c"/><circle cx="8.6" cy="19" r="1.4" fill="#9aa0a6"/><circle cx="24.8" cy="19" r="3.5" fill="#15171c"/><circle cx="24.8" cy="19" r="1.4" fill="#9aa0a6"/></g><circle cx="30.6" cy="6.4" r="5.6" fill="#f4f4f4"/><path d="M30.60 4.10 32.79 5.69 31.95 8.26 29.25 8.26 28.41 5.69Z" fill="#15171c"/><path d="M30.60 4.10 L30.60 0.80" stroke="#15171c" stroke-width=".8"/><path d="M32.79 5.69 L35.93 4.67" stroke="#15171c" stroke-width=".8"/><path d="M31.95 8.26 L33.89 10.93" stroke="#15171c" stroke-width=".8"/><path d="M29.25 8.26 L27.31 10.93" stroke="#15171c" stroke-width=".8"/><path d="M28.41 5.69 L25.27 4.67" stroke="#15171c" stroke-width=".8"/><circle cx="30.6" cy="6.4" r="5.6" fill="none" stroke="#15171c" stroke-width=".7"/></svg>',
    'smash': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" ' + S + '><path d="M0 0H17L11 24H0Z" fill="#FF4D4D"/><path d="M17 0H28V24H11Z" fill="#3D9BFF"/><g transform="skewX(-12) translate(3.4 0)" fill="#fff" stroke="#15171c" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke"><path d="M3.6 6H7.2L9 13.4 10.8 6H14.4L10.9 18H7.1Z"/><path d="M15.2 6H22.6V8.9H18.4V10.6H22.6V18H15.2V15.1H19.4V13.4H15.2Z"/></g></svg>',
    'mario-kart': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" ' + S + '><path d="M3 15.5H25L31 16.5 29 18.5H5Z" fill="#FF4D4D"/><path d="M9 10H12.5V15.5H9Z" fill="#2b2f3a"/><path d="M12 11.5H17L19.5 15.5H11Z" fill="#3DA5FF"/><path d="M18.5 12.5 21.5 10" stroke="#15171c" stroke-width="1.6" stroke-linecap="round"/><circle cx="14.2" cy="7.6" r="4" fill="#FF4D4D"/><path d="M14.6 6.4H18.1V8.4H15Z" fill="#f4f4f4"/><circle cx="8" cy="18.5" r="4.3" fill="#15171c"/><circle cx="8" cy="18.5" r="1.7" fill="#FFD23F"/><circle cx="25.5" cy="19.3" r="3.4" fill="#15171c"/><circle cx="25.5" cy="19.3" r="1.3" fill="#FFD23F"/></svg>',
    /* A pixel grass block, drawn to match the spring teaser card. */
    'minecraft': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges" ' + S + '><path d="M0 0H8V2H0Z" fill="#5DBB63"/><path d="M1 0H2V1H1ZM4 0H5V1H4ZM7 0H8V1H7ZM2 1H3V2H2ZM6 1H7V2H6Z" fill="#4A9A4F"/><path d="M0 2H8V8H0Z" fill="#8B5A2B"/><path d="M1 2H2V3H1ZM3 2H4V3H3ZM6 2H7V3H6Z" fill="#5DBB63"/><path d="M2 3H3V4H2ZM6 3H7V4H6ZM1 4H2V5H1ZM4 4H5V5H4ZM3 5H4V6H3ZM6 5H7V6H6ZM0 6H1V7H0ZM5 6H6V7H5ZM2 7H3V8H2ZM7 7H8V8H7Z" fill="#6E4520"/></svg>',
    'mystery': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges" ' + S + '><path d="M0 0H8V8H0Z" fill="#2b2f3a"/><path d="M2 1H6V2H2ZM5 2H6V4H5ZM3 4H5V5H3ZM3 6H5V7H3Z" fill="#FFD166"/></svg>'
  };


  /* Bigger pictures for the "up next" card, where a small icon looks lost.
     Minecraft's is drawn in the page itself (its pixel grass block). */
  var ART = {
    'mario-kart': '<svg viewBox="0 0 88 80" class="w-24 h-24 flex-shrink-0 tease-bob" aria-hidden="true" focusable="false">' +
      '<defs><pattern id="mk-chk" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="skewY(-8)">' +
      '<rect width="14" height="14" fill="#f4f4f4"/><rect width="7" height="7" fill="#15171c"/><rect x="7" y="7" width="7" height="7" fill="#15171c"/></pattern></defs>' +
      '<rect x="8" y="6" width="5" height="70" rx="2.5" fill="#c9ccd3"/><circle cx="10.5" cy="6" r="4" fill="#FFD23F"/>' +
      '<path d="M13 10 C28 2 42 18 58 10 S78 4 84 9 V45 C70 52 56 36 41 44 S22 50 13 46Z" fill="url(#mk-chk)" stroke="#15171c" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M13 10 C28 2 42 18 58 10 S78 4 84 9" fill="none" stroke="#FF4D4D" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>'
  };

  /* ---- dates ------------------------------------------------------------- */

  /** 'YYYY-MM-DD' (+ optional 'HH:MM') -> Date in local time. */
  function at(iso, time) {
    if (!iso) return null;
    var p = String(iso).split('-'), t = String(time || '0:0').split(':');
    return new Date(+p[0], +p[1] - 1, +p[2], +t[0] || 0, +t[1] || 0);
  }
  function startOf(e) { return at(e.start, e.startTime); }
  /** The moment the event is over: midnight after its last day. */
  function endOf(e)   { var d = at(e.end || e.start); return new Date(d.getTime() + 86400000); }

  /**
   * Where an event stands on a given day.
   *   'done'      over
   *   'today'     a tournament, or a league's final day, is today
   *   'live'      a league between its first and last day
   *   'upcoming'  not started
   */
  function status(e, now) {
    now = now || new Date();
    var s = at(e.start), lastDay = at(e.end || e.start);
    if (now >= endOf(e)) return 'done';
    if (now >= lastDay) return 'today';
    if (now >= s) return 'live';
    return 'upcoming';
  }

  /** Events in date order. */
  function list() {
    return EVENTS.slice().sort(function (a, b) { return startOf(a) - startOf(b); });
  }

  /**
   * The event the hero should be about: one under way (league live, or its
   * big day is today) first, otherwise the next to start. When two leagues
   * overlap, the one whose big day comes first wins.
   */
  function featured(now) {
    now = now || new Date();
    var open = list().filter(function (e) { return status(e, now) !== 'done'; });
    if (!open.length) return null;
    var running = open.filter(function (e) { var s = status(e, now); return s === 'live' || s === 'today'; });
    if (running.length) {
      // A one-day tournament that is today beats a league that is merely live.
      var today = running.filter(function (e) { return status(e, now) === 'today'; });
      return (today[0] || running[0]);
    }
    return open[0];
  }

  /** The event after the featured one, for an "up next" teaser. */
  function after(e, now) {
    var open = list().filter(function (x) { return status(x, now) === 'upcoming' && x !== e; });
    return open[0] || null;
  }

  /**
   * "Now" for the home page. A ?now=2027-02-10 in the address bar pretends it
   * is that day, so a coming state can be checked before it arrives.
   */
  function now() {
    var m = /[?&]now=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(root.location ? root.location.search : '');
    if (!m) return new Date();
    // Keep the clock running from that day, so countdowns still tick.
    var base = at(m[1], m[2] || '12:00');
    var offset = base - root.__PSD_NOW_ANCHOR__;
    return new Date(Date.now() + offset);
  }
  root.__PSD_NOW_ANCHOR__ = Date.now();

  root.PSD_EVENTS = {
    events: EVENTS,
    icons: ICONS,
    art: ART,
    list: list,
    at: at,
    startOf: startOf,
    endOf: endOf,
    status: status,
    featured: featured,
    after: after,
    now: now
  };
})(window);
