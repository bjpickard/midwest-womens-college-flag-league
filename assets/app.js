/* MWCFL microsite renderer — reads window.MWCFL from /data/league.js */
(function () {
  var D = window.MWCFL || {};
  var teams = D.teams || [], games = D.games || [];
  var byId = {}; teams.forEach(function (t) { byId[t.id] = t; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function tn(id) { return byId[id] ? byId[id].name : (id || "TBA"); }
  function initials(n) { return n.replace(/[^A-Za-z\- ]/g, "").split(/[ \-]+/).filter(Boolean).map(function (w) { return w[0]; }).join("").slice(0, 3).toUpperCase(); }
  function badge(t) { return '<span class="badge">' + (t.logo ? '<img src="' + esc(t.logo) + '" alt="">' : esc(initials(t.name))) + "</span>"; }
  function pd(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function fmt(s) { var d = pd(s); return DAYS[d.getDay()] + ", " + MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  function fmtShort(s) { var d = pd(s); return MON[d.getMonth()].slice(0, 3) + " " + d.getDate(); }
  function done(g) { return g.s1 != null && g.s2 != null; }
  var Q = new URLSearchParams(location.search), SEASON = String(Q.get("season") || "2027");
  if (SEASON !== "2027" && !(D.archive || {})[SEASON]) SEASON = "2027";
  var ARCH = (D.archive || {})[SEASON];
  function archGames() { var a = []; ((ARCH || {}).weeks || []).forEach(function (w) { w.games.forEach(function (g) { a.push(g); }); }); return a; }

  function seasonToggle(page) {
    return '<div class="tabs" role="group" aria-label="Season">' + ["2027", "2026", "2025"].map(function (y) {
      return '<a class="chip' + (y === SEASON ? " on" : "") + '" style="text-decoration:none" href="' + page + (y === "2027" ? "" : "?season=" + y) + '">' + y + " Season</a>";
    }).join("") + "</div>";
  }

  /* ---------- standings ---------- */
  function compute(gl, ids) {
    var r = {};
    ids.forEach(function (id) { r[id] = { id: id, name: tn(id), w: 0, l: 0, t: 0, pf: 0, pa: 0, gp: 0 }; });
    gl.forEach(function (g) {
      if (g.type === "championship" || g.type === "midweek" || !done(g) || !r[g.t1] || !r[g.t2]) return;
      var a = r[g.t1], b = r[g.t2];
      a.gp++; b.gp++; a.pf += g.s1; a.pa += g.s2; b.pf += g.s2; b.pa += g.s1;
      if (g.s1 > g.s2) { a.w++; b.l++; } else if (g.s1 < g.s2) { b.w++; a.l++; } else { a.t++; b.t++; }
    });
    return Object.keys(r).map(function (k) { var x = r[k]; x.pct = x.gp ? (x.w + x.t / 2) / x.gp : 0; x.diff = x.pf - x.pa; return x; });
  }
  function standings2027() {
    var rows = compute(games, teams.map(function (t) { return t.id; }));
    rows.sort(function (a, b) { return (b.pct - a.pct) || a.name.localeCompare(b.name); });
    return rows;
  }
  function pctStr(x) { return x.gp ? x.pct.toFixed(3).replace(/^0/, "") : ".000"; }
  function table(rows, rankFn, ties) {
    var h = '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th class="l">Team</th><th>W</th><th>L</th>' + (ties ? "<th>T</th>" : "") + '<th>Pct</th><th>GP</th><th>PF</th><th>PA</th><th>Diff</th></tr></thead><tbody>';
    rows.forEach(function (x, i) {
      h += "<tr><td class='rank'>" + rankFn(x, i) + "</td><td class='l team'>" + esc(x.name) + "</td><td>" + x.w + "</td><td>" + x.l + "</td>" + (ties ? "<td>" + x.t + "</td>" : "") + "<td>" + pctStr(x) + "</td><td>" + x.gp + "</td><td>" + x.pf + "</td><td>" + x.pa + "</td><td>" + (x.diff > 0 ? "+" : "") + x.diff + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }
  function renderStandings(el) {
    var tog = seasonToggle("standings.html");
    if (SEASON !== "2027" && ARCH) {
      if (ARCH.standings) {
        var tb = '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th class="l">Team</th><th>W</th><th>L</th><th>Pct</th><th>GP</th></tr></thead><tbody>' + ARCH.standings.map(function (x, i) { var gp = x.w + x.l; return "<tr><td class='rank'>" + (i + 1) + "</td><td class='l team'>" + esc(tn(x.id)) + "</td><td>" + x.w + "</td><td>" + x.l + "</td><td>" + (gp ? (x.w / gp).toFixed(3).replace(/^0/, "") : ".000") + "</td><td>" + gp + "</td></tr>"; }).join("") + "</tbody></table></div>";
        el.innerHTML = tog + tb + '<p class="muted">Final ' + SEASON + ' regular-season standings (wins and losses).</p>';
        return;
      }
      var rows = compute(archGames(), ARCH.standingsOrder);
      var ord = {}; ARCH.standingsOrder.forEach(function (id, i) { ord[id] = i; });
      rows.sort(function (a, b) { return ord[a.id] - ord[b.id]; });
      el.innerHTML = tog + table(rows, function (x, i) { return i + 1; }, false) + '<p class="muted">Final ' + SEASON + ' regular-season standings, in the order published by the league. Three teams finished 5-1.</p>';
      return;
    }
    var r = standings2027(), any = r.some(function (x) { return x.gp; });
    var tied = {}; r.forEach(function (x) { var k = pctStr(x); tied[k] = (tied[k] || 0) + 1; });
    var first = {}; r.forEach(function (x, i) { var k = pctStr(x); if (first[k] == null) first[k] = i + 1; });
    el.innerHTML = tog + table(r, function (x) { var k = pctStr(x); return any ? (tied[k] > 1 ? "T-" : "") + first[k] : "&ndash;"; }, true) +
      (any ? '<p class="muted">&ldquo;T&rdquo; marks teams tied on winning percentage; ties are separated by the tiebreakers below.</p>' : '<p class="muted">Standings begin after the first games are final. Teams are listed alphabetically until then. Teams play 4 to 6 league games, so winning percentage decides the order.</p>');
  }
  function renderMiniStandings(el) {
    var r = standings2027(), any = r.some(function (x) { return x.gp; });
    el.innerHTML = '<div class="table-wrap"><table><thead><tr><th class="l">Team</th><th>W-L</th></tr></thead><tbody>' + r.map(function (x) { return "<tr><td class='l team'>" + esc(x.name) + "</td><td>" + x.w + "-" + x.l + "</td></tr>"; }).join("") + "</tbody></table></div>" + (any ? "" : '<p class="muted" style="margin:8px 0 0">Season opens April 3, 2027.</p>');
  }

  /* ---------- schedule ---------- */
  function gameHtml(g) {
    var fin = done(g) || !!g.res, w1 = fin && g.s1 > g.s2, w2 = fin && g.s2 > g.s1;
    var meta = (fin ? "Final" + (g.ot ? " (OT)" : "") : "Scheduled") + (g.field ? " &middot; Field " + g.field : "") + (g.note ? " &middot; " + esc(g.note) : "");
    return '<div class="game"><div class="t time">' + esc(g.time || "") + '</div><div class="t a' + (w1 ? " w" : "") + '">' + esc(tn(g.t1)) + '</div><div class="sc">' + (done(g) ? g.s1 + " &ndash; " + g.s2 : g.res ? g.res : '<span class="vs">VS</span>') + '</div><div class="t' + (w2 ? " w" : "") + '">' + esc(tn(g.t2)) + "</div>" + '<div class="meta">' + meta + "</div></div>";
  }
  function timeKey(t) { var m = /(\d+):(\d+) (AM|PM)/.exec(t || ""); if (!m) return 0; var h = +m[1] % 12 + (m[3] === "PM" ? 12 : 0); return h * 60 + +m[2]; }
  function renderSchedule(el) {
    var team = Q.get("team") || "", tog = seasonToggle("schedule.html");
    if (SEASON !== "2027" && ARCH) {
      el.innerHTML = tog + (ARCH.partial ? '<div class="note">' + esc(ARCH.partial) + "</div>" : "") + ARCH.weeks.map(function (w) {
        return '<div class="day"><h3>' + esc(w.label) + '</h3><span class="muted">' + (w.date ? fmt(w.date) : "") + (w.host ? " &middot; Hosted by " + esc(tn(w.host)) : "") + (w.where ? " &middot; " + esc(w.where) : "") + "</span></div>" + w.games.map(gameHtml).join("");
      }).join("");
      return;
    }
    var sel = '<div class="bar"><label>Team <select id="tsel"><option value="">All teams</option>' + teams.map(function (t) { return '<option value="' + t.id + '"' + (t.id === team ? " selected" : "") + ">" + esc(t.name) + "</option>"; }).join("") + "</select></label></div>";
    var banner = D.scheduleStatus === "draft" ? '<div class="note"><b>Draft schedule.</b> Dates, sites and times are subject to change until the schedule is finalized.</div>' : "";
    var list = games.filter(function (g) { return !team || g.t1 === team || g.t2 === team; });
    list.sort(function (a, b) { return a.date.localeCompare(b.date) || String(a.site).localeCompare(String(b.site)) || timeKey(a.time) - timeKey(b.time) || (a.field || 0) - (b.field || 0); });
    var body = "";
    if (!list.length) body = '<div class="empty"><b>Game-by-game schedule coming soon.</b></div>';
    else {
      var cd = "", cs = "";
      list.forEach(function (g) {
        if (g.date !== cd) { cd = g.date; cs = ""; body += '<div class="day" id="d-' + g.date + '"><h3>' + fmt(g.date) + "</h3></div>"; }
        if (g.site !== cs) { cs = g.site; var n = ((D.hosts || {})[g.date] || {})[g.site]; body += '<h4 class="site">' + (n ? "Site " + n + " &middot; " : "") + "Hosted by " + esc(g.site) + "</h4>"; }
        body += gameHtml(g);
      });
    }
    var vt = team && byId[team] && byId[team].program === "Varsity" ? '<div class="note">Varsity program: also plays two non-conference midweek games (date and site to be determined). Those count toward overall record only, not league standings or seeding.</div>' : "";
    el.innerHTML = tog + banner + sel + vt + body;
    $("#tsel", el).addEventListener("change", function (e) { var u = new URL(location.href); e.target.value ? u.searchParams.set("team", e.target.value) : u.searchParams.delete("team"); location.href = u.toString(); });
  }
  function renderKeyDates(el) {
    el.innerHTML = (D.keyDates || []).map(function (k) { return "<li><b>" + fmt(k.date) + "</b><span>" + esc(k.title) + (k.where ? " &middot; " + esc(k.where) : "") + "</span></li>"; }).join("");
  }
  function renderUpcoming(el) {
    el.innerHTML = (D.keyDates || []).map(function (k) { return "<li><b>" + fmtShort(k.date) + "</b><span>" + esc(k.title) + (k.where ? " &middot; " + esc(k.where) : "") + "</span></li>"; }).join("");
  }

  /* ---------- stats ---------- */
  function renderStats(el) {
    var cats = D.statCategories || {}, st = D.stats || {}, keys = Object.keys(cats), cur = keys[0];
    function draw() {
      var c = cats[cur], rows = (st[cur] || []).slice();
      var sk = c.cols.filter(function (x) { return x[0] === "yds" || x[0] === "flags"; })[0]; sk = sk ? sk[0] : c.cols[1][0];
      rows.sort(function (a, b) { return (b[sk] || 0) - (a[sk] || 0); });
      var h = '<div class="tabs" role="group" aria-label="Stat category">' + keys.map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === cur) + '">' + esc(cats[k].label) + "</button>"; }).join("") + "</div>";
      if (!rows.length) h += '<div class="empty"><b>' + esc(c.label) + ' leaders will appear here once teams submit stats.</b><br>League leaders are updated weekly during the season.</div>';
      else h += '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th class="l">Player</th><th class="l">Team</th>' + c.cols.map(function (x) { return "<th>" + esc(x[1]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        rows.map(function (r, i) { return "<tr><td class='rank'>" + (i + 1) + "</td><td class='l team'>" + esc(r.player) + "</td><td class='l'>" + esc(tn(r.team)) + "</td>" + c.cols.map(function (x) { return "<td>" + esc(r[x[0]] == null ? "" : r[x[0]]) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      el.innerHTML = h;
      $$("button[data-k]", el).forEach(function (b) { b.addEventListener("click", function () { cur = b.getAttribute("data-k"); draw(); }); });
    }
    draw();
  }

  /* ---------- teams ---------- */
  function renderTeams(el) {
    var st = {}; standings2027().forEach(function (x) { st[x.id] = x; });
    el.innerHTML = '<div class="grid g3">' + teams.map(function (t) {
      var s = st[t.id] || { w: 0, l: 0 };
      return '<div class="card team-card">' + badge(t) + "<div><h3 style='margin:0'>" + esc(t.name) + '</h3><div class="muted">' + esc(t.program || "") + " program &middot; " + s.w + "-" + s.l + "</div>" +
        '<a href="schedule.html?team=' + t.id + '">Schedule</a>' + (t.site ? ' &middot; <a href="' + esc(t.site) + '" rel="noopener">Team site</a>' : "") + "</div></div>";
    }).join("") + "</div>";
  }

  /* ---------- news ---------- */
  function renderNews(el) {
    var n = +(el.getAttribute("data-limit") || 0), list = (D.news || []).slice(0, n || 999);
    el.innerHTML = list.map(function (x) {
      return '<div class="news-item"><div><span class="tag">' + esc(x.tag || "News") + '</span><br><a class="t" href="' + esc(x.url) + '" rel="noopener" target="_blank">' + esc(x.title) + '</a><div class="src">' + esc(x.source || "") + (x.date ? " &middot; " + fmt(x.date) : "") + "</div></div></div>";
    }).join("");
  }

  /* ---------- awards ---------- */
  function renderAwards(el) {
    var a = D.awards || {}, h = "";
    h += '<h2 id="champions">Tournament Champions</h2><ul class="tl">' + (a.champions || []).map(function (c) { return "<li><b>" + c.year + "</b><span><strong>" + esc(c.team) + "</strong><br><span class='muted'>" + esc(c.note || "") + "</span></span></li>"; }).join("") + "</ul>";
    (a.allLeague || []).forEach(function (c) {
      h += '<h2 id="all-league">' + esc(c.label) + "</h2>";
      if (c.players && c.players.length) h += '<div class="table-wrap"><table><thead><tr><th class="l">Name</th><th class="l">School</th><th>No.</th><th>Pos.</th><th>Year</th><th class="l">Hometown</th></tr></thead><tbody>' + c.players.map(function (p) { return "<tr><td class='l team'>" + esc(p.first + " " + p.last) + "</td><td class='l'>" + esc(tn(p.team)) + "</td><td>" + esc(p.no) + "</td><td>" + esc(p.pos) + "</td><td>" + esc(p.year || "\u2014") + "</td><td class='l'>" + esc(p.hometown || "\u2014") + "</td></tr>"; }).join("") + "</tbody></table></div>";
      if (c.url) h += '<p><a href="' + esc(c.url) + '" target="_blank" rel="noopener">Official team sheet (PDF) &rarr;</a></p>';
    });
    h += '<h2 id="player-of-the-week">Player of the Week</h2>';
    h += (a.playerOfWeek || []).length ? '<div class="table-wrap"><table><thead><tr><th class="l">Week</th><th class="l">Award</th><th class="l">Player</th><th class="l">Team</th></tr></thead><tbody>' + a.playerOfWeek.map(function (p) { return "<tr><td class='l'>" + esc(p.week) + "</td><td class='l'>" + esc(p.award || "") + "</td><td class='l team'>" + esc(p.player) + "</td><td class='l'>" + esc(tn(p.team)) + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<div class="empty">Weekly honors will be listed here during the 2027 season.</div>';
    el.innerHTML = h;
  }

  /* ---------- gallery ---------- */
  function renderGallery(el) {
    var g = D.gallery || [];
    el.innerHTML = g.length ? '<div class="gal">' + g.map(function (p) { return "<figure><img loading='lazy' src='" + esc(p.src) + "' alt='" + esc(p.caption || "MWCFL photo") + "'><figcaption>" + esc(p.caption || "") + (p.credit ? " &middot; " + esc(p.credit) : "") + "</figcaption></figure>"; }).join("") + "</div>" :
      '<div class="empty"><b>Photos coming soon.</b><br>2026 championship tournament photos are on the <a href="' + esc((D.links || {}).vikingsPage) + '" target="_blank" rel="noopener">Vikings league page</a>.</div>';
  }

  /* ---------- countdown ---------- */
  function renderCount(el) {
    var tgt = new Date(2027, 3, 3, 10, 0, 0);
    function tick() {
      var ms = tgt - new Date();
      if (ms <= 0) { el.innerHTML = "<b>The 2027 season is underway.</b>"; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      el.innerHTML = [[d, "Days"], [h, "Hours"], [m, "Min"]].map(function (x) { return "<div><b>" + x[0] + "</b><small>" + x[1] + "</small></div>"; }).join("");
    }
    tick(); setInterval(tick, 30000);
  }

  var R = { keydates: renderKeyDates, standings: renderStandings, ministandings: renderMiniStandings, schedule: renderSchedule, upcoming: renderUpcoming, stats: renderStats, teams: renderTeams, news: renderNews, awards: renderAwards, gallery: renderGallery, count: renderCount };
  $$("[data-render]").forEach(function (el) { var f = R[el.getAttribute("data-render")]; if (f) f(el); });
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
  var mb = $(".menu-btn"), nav = $("#nav");
  if (mb) mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
})();
