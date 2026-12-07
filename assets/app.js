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
  function badge(t) { return '<span class="badge">' + (t.logo ? '<img src="' + esc(t.logo) + '" alt="">' : esc(t.abbr || initials(t.name))) + "</span>"; }
  function pd(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function fmt(s) { var d = pd(s); return DAYS[d.getDay()] + ", " + MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  function fmtShort(s) { var d = pd(s); return MON[d.getMonth()].slice(0, 3) + " " + d.getDate(); }
  function done(g) { return g.s1 != null && g.s2 != null; }
  var BOX = D.boxscores || {};
  function fmtLong(s) { var d = pd(s); return MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  var Q = new URLSearchParams(location.search), SEASON = String(Q.get("season") || "2027");
  if (SEASON !== "2027" && !(D.archive || {})[SEASON]) SEASON = "2027";
  var ARCH = (D.archive || {})[SEASON];
  function archGames() { var a = []; ((ARCH || {}).weeks || []).forEach(function (w) { if (w.tournament) return; w.games.forEach(function (g) { a.push(g); }); }); return a; }

  function seasonToggle(page) {
    return '<div class="tabs" role="group" aria-label="Season">' + ["2027", "2026", "2025"].map(function (y) {
      return '<a class="chip' + (y === SEASON ? " on" : "") + '" style="text-decoration:none" href="' + page + (y === "2027" ? "" : "?season=" + y) + '">' + y + " Season</a>";
    }).join("") + "</div>";
  }

  function tournamentHtml() {
    var out = "";
    ((ARCH || {}).weeks || []).forEach(function (w) {
      if (!w.tournament) return;
      out += '<h2 id="tournament">' + SEASON + " Championship Tournament</h2><p class=\"muted\">" + esc(fmtLong(w.date)) + (w.where ? " &middot; " + esc(w.where) : "") + "</p>";
      out += '<div class="table-wrap"><table><thead><tr><th class="l">Time</th><th class="l">Game</th><th class="l">Round</th></tr></thead><tbody>' + w.games.map(function (g) {
        var hasS = g.s1 != null && g.s2 != null, w1 = hasS ? g.s1 > g.s2 : g.res === "W";
        var a = '<b>' + esc(tn(g.t1)) + "</b>", b = esc(tn(g.t2));
        var txt = hasS ? a + " " + g.s1 + ", " + b + " " + g.s2 : (g.res === "W" ? a + " def. " + b + " (score not listed)" : esc(tn(g.t1)) + " and " + b);
        return "<tr><td class='l'>" + esc(g.time || "") + "</td><td class='l'>" + txt + "</td><td class='l'>" + esc(g.note || "") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    });
    return out;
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
        var hasPf = ARCH.standings.some(function (x) { return x.pf != null; }); var tb = '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th class="l">Team</th><th>W</th><th>L</th><th>Pct</th><th>GP</th>'+(hasPf?'<th>PF</th><th>PA</th>':'')+'</tr></thead><tbody>' + ARCH.standings.map(function (x, i) { var gp = x.w + x.l; return "<tr><td class='rank'>" + (i + 1) + "</td><td class='l team'>" + esc(tn(x.id)) + "</td><td>" + x.w + "</td><td>" + x.l + "</td><td>" + (gp ? (x.w / gp).toFixed(3).replace(/^0/, "") : ".000") + "</td><td>" + gp + "</td>" + (hasPf ? "<td>" + (x.pf != null ? x.pf : "&mdash;") + "</td><td>" + (x.pa != null ? x.pa : "&mdash;") + "</td>" : "") + "</tr>"; }).join("") + "</tbody></table></div>";
        el.innerHTML = tog + tb + '<p class="muted">Final ' + SEASON + ' regular-season standings (wins and losses). Points for and against are shown only where confirmed from game results.</p>' + tournamentHtml();
        return;
      }
      var rows = compute(archGames(), ARCH.standingsOrder);
      var ord = {}; ARCH.standingsOrder.forEach(function (id, i) { ord[id] = i; });
      rows.sort(function (a, b) { return ord[a.id] - ord[b.id]; });
      el.innerHTML = tog + table(rows, function (x, i) { return i + 1; }, false) + '<p class="muted">Final ' + SEASON + ' regular-season standings, in the order published by the league. Three teams finished 5-1.</p>' + tournamentHtml();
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
  function fin(g) { return done(g) || !!g.res; }
  function teamLink(id, label) { return '<a href="team.html?team=' + esc(id) + (SEASON !== "2027" ? "&season=" + SEASON : "") + '">' + esc(label || tn(id)) + "</a>"; }
  function boxLink(g) { return g.id && BOX[g.id] ? ' &middot; <a href="game.html?id=' + esc(g.id) + '">Box score</a>' : ""; }
  function gameHtml(g) {
    var f = fin(g), w1 = done(g) ? g.s1 > g.s2 : g.res === "W", w2 = done(g) ? g.s2 > g.s1 : g.res === "L";
    var meta = (f ? "Final" + (g.ot ? " (OT)" : "") : "Scheduled") + (g.field ? " &middot; Field " + g.field : "") + (g.note ? " &middot; " + esc(g.note) : "") + boxLink(g) + ' &middot; <a href="h2h.html?a=' + esc(g.t1) + "&b=" + esc(g.t2) + '">History</a>';
    return '<div class="game' + (f ? " fin" : "") + '"><div class="t time">' + esc(g.time || "") + '</div><div class="t a' + (w1 ? " w" : "") + '">' + teamLink(g.t1) + '</div><div class="sc">' + (done(g) ? g.s1 + " &ndash; " + g.s2 : g.res ? g.res : '<span class="vs">VS</span>') + '</div><div class="t' + (w2 ? " w" : "") + '">' + teamLink(g.t2) + "</div>" + '<div class="meta">' + meta + "</div></div>";
  }
  function timeKey(t) { var m = /(\d+):(\d+) (AM|PM)/.exec(t || ""); if (!m) return 0; var h = +m[1] % 12 + (m[3] === "PM" ? 12 : 0); return h * 60 + +m[2]; }
  function pageUrl(page, changes) {
    var u = new URL(page, location.href);
    Q.forEach(function (v, k) { u.searchParams.set(k, v); });
    Object.keys(changes).forEach(function (k) { if (changes[k]) u.searchParams.set(k, changes[k]); else u.searchParams.delete(k); });
    return page + u.search;
  }
  function jamLabel(d) { var k = (D.keyDates || []).filter(function (x) { return x.date === d; })[0]; return k ? esc(k.title) : ""; }
  function streamHtml(site) {
    var st = (D.streams || {})[site];
    return st && st.url ? ' <a class="watch" href="' + esc(st.url) + '" rel="noopener" target="_blank">&#9654; ' + esc(st.label || "Watch") + "</a>" : ' <span class="watch off">Streaming link to be posted</span>';
  }
  function jamChips() {
    var ds = {}; games.forEach(function (g) { ds[g.date] = 1; });
    var ks = (D.keyDates || []).filter(function (k) { return ds[k.date]; });
    if (!ks.length) return "";
    return '<div class="tabs jam" role="group" aria-label="Jump to jamboree">' + ks.map(function (k) { return '<a class="chip" style="text-decoration:none" href="#d-' + k.date + '">' + esc(k.title) + " &middot; " + fmtShort(k.date) + "</a>"; }).join("") + "</div>";
  }
  function renderSchedule(el) {
    var team = Q.get("team") || "", show = Q.get("show") || "all", arch = SEASON !== "2027" && ARCH, tog = seasonToggle("schedule.html"), rows = [];
    if (arch) ARCH.weeks.forEach(function (w) { w.games.forEach(function (g) { rows.push({ g: g, date: w.date, label: w.label, host: w.host, where: w.where }); }); });
    else games.forEach(function (g) { rows.push({ g: g, date: g.date, site: g.site }); });
    var inSeason = {}; rows.forEach(function (r) { inSeason[r.g.t1] = 1; inSeason[r.g.t2] = 1; });
    var tl = rows.filter(function (r) { return !team || r.g.t1 === team || r.g.t2 === team; });
    var nDone = tl.filter(function (r) { return fin(r.g); }).length;
    var list = tl.filter(function (r) { return show === "all" || (show === "completed" ? fin(r.g) : !fin(r.g)); });
    var chips = '<div class="tabs" role="group" aria-label="Game status">' + [["all", "All", tl.length], ["upcoming", "Upcoming", tl.length - nDone], ["completed", "Completed", nDone]].map(function (c) {
      return '<a class="chip' + (c[0] === show ? " on" : "") + '" style="text-decoration:none" href="' + pageUrl("schedule.html", { show: c[0] === "all" ? "" : c[0] }) + '">' + c[1] + " (" + c[2] + ")</a>";
    }).join("") + "</div>";
    var sel = '<div class="bar"><label>Team <select id="tsel"><option value="">All teams</option>' + teams.filter(function (t) { return inSeason[t.id]; }).map(function (t) { return '<option value="' + t.id + '"' + (t.id === team ? " selected" : "") + ">" + esc(t.name) + "</option>"; }).join("") + "</select></label></div>";
    var note = arch ? (ARCH.partial ? '<div class="note">' + esc(ARCH.partial) + "</div>" : "") : (D.scheduleStatus === "draft" ? '<div class="note"><b>Draft schedule.</b> Dates, sites and times are subject to change until the schedule is finalized.</div>' : "");
    var vt = !arch && team && byId[team] && byId[team].program === "Varsity" ? '<div class="note">Varsity program: also plays two non-conference midweek games (date and site to be determined). Those count toward overall record only, not league standings or seeding.</div>' : "";
    var body = "";
    if (!list.length) body = '<div class="empty"><b>' + (rows.length ? "No games match this filter." : "Game-by-game schedule coming soon.") + "</b></div>";
    else if (arch) {
      var cl = null;
      list.forEach(function (r) {
        if (r.label !== cl) { cl = r.label; body += '<div class="day"><h3>' + esc(r.label) + '</h3><span class="muted">' + (r.date ? fmt(r.date) : "") + (r.host ? " &middot; Hosted by " + esc(tn(r.host)) : "") + (r.where ? " &middot; " + esc(r.where) : "") + "</span></div>"; }
        body += gameHtml(r.g);
      });
    } else {
      list.sort(function (a, b) { return a.date.localeCompare(b.date) || String(a.site).localeCompare(String(b.site)) || timeKey(a.g.time) - timeKey(b.g.time) || (a.g.field || 0) - (b.g.field || 0); });
      var cd = "", cs = "";
      list.forEach(function (r) {
        var g = r.g;
        if (g.date !== cd) { cd = g.date; cs = ""; body += '<div class="day" id="d-' + g.date + '"><h3>' + fmt(g.date) + "</h3><span class=\"muted\">" + jamLabel(g.date) + "</span></div>"; }
        if (g.site !== cs) { cs = g.site; var n = ((D.hosts || {})[g.date] || {})[g.site]; body += '<h4 class="site">' + (n ? "Site " + n + " &middot; " : "") + "Hosted by " + esc(g.site) + streamHtml(g.site) + "</h4>"; }
        body += gameHtml(g);
      });
    }
    el.innerHTML = tog + note + (!arch ? jamChips() : "") + chips + sel + vt + (!arch && D.streamNote ? '<div class="note">' + esc(D.streamNote) + "</div>" : "") + body;
    $("#tsel", el).addEventListener("change", function (e) { var u = new URL(location.href); e.target.value ? u.searchParams.set("team", e.target.value) : u.searchParams.delete("team"); location.href = u.toString(); });
  }
  function renderKeyDates(el) {
    el.innerHTML = (D.keyDates || []).map(function (k) { return "<li><b>" + fmt(k.date) + "</b><span>" + esc(k.title) + (k.where ? " &middot; " + esc(k.where) : "") + "</span></li>"; }).join("");
  }
  function renderUpcoming(el) {
    el.innerHTML = (D.keyDates || []).map(function (k) { return "<li><b>" + fmtShort(k.date) + "</b><span>" + esc(k.title) + (k.where ? " &middot; " + esc(k.where) : "") + "</span></li>"; }).join("");
  }

  /* ---------- player stats (computed from box scores) ---------- */
  var CATS = [
    ["passing", "Passing", [["gp", "GP"], ["comp", "Comp"], ["att", "Att"], ["pct", "Pct"], ["yds", "Yds"], ["ypg", "Yds/G"], ["td", "TD"], ["int", "Int"]], "yds"],
    ["rushing", "Rushing", [["gp", "GP"], ["att", "Att"], ["yds", "Yds"], ["avg", "Avg"], ["ypg", "Yds/G"], ["td", "TD"]], "yds"],
    ["receiving", "Receiving", [["gp", "GP"], ["rec", "Rec"], ["yds", "Yds"], ["avg", "Avg"], ["ypg", "Yds/G"], ["td", "TD"]], "yds"],
    ["defense", "Defense", [["gp", "GP"], ["tkl", "Tkl"], ["sck", "Sck"], ["int", "Int"], ["brup", "BrUp"]], "tkl"]
  ];
  var FIELDS = { passing: ["comp", "att", "yds", "long", "td", "int"], rushing: ["att", "yds", "long", "td"], receiving: ["rec", "yds", "long", "td"], defense: ["tkl", "sck", "int", "brup"] };
  function active(c, o) { return c === "passing" ? o.att > 0 : c === "rushing" ? o.att > 0 : c === "receiving" ? o.rec > 0 : (o.tkl > 0 || o.sck > 0 || o.int > 0 || o.brup > 0); }
  function boxesIn(season) { return Object.keys(BOX).filter(function (k) { return String(BOX[k].season) === String(season); }); }
  function aggregate(season) {
    var out = {}, gp = {};
    CATS.forEach(function (c) { out[c[0]] = {}; });
    boxesIn(season).forEach(function (id) {
      var b = BOX[id];
      Object.keys(b.players || {}).forEach(function (t) {
        CATS.forEach(function (c) {
          ((b.players[t] || {})[c[0]] || []).forEach(function (r) {
            var k = t + "|" + r[1], o = out[c[0]][k] || (out[c[0]][k] = { player: r[1], team: t, no: r[0] });
            FIELDS[c[0]].forEach(function (f, i) { var v = +r[2 + i] || 0; o[f] = f === "long" ? Math.max(o[f] || 0, v) : (o[f] || 0) + v; });
          });
        });
      });
      Object.keys(b.participants || {}).forEach(function (t) {
        var seen = {};
        b.participants[t].forEach(function (p) { if (!seen[p[1]]) { seen[p[1]] = 1; gp[t + "|" + p[1]] = (gp[t + "|" + p[1]] || 0) + 1; } });
      });
    });
    var res = {};
    CATS.forEach(function (c) {
      res[c[0]] = Object.keys(out[c[0]]).map(function (k) {
        var o = out[c[0]][k]; o.gp = gp[k] || 1;
        if (o.yds != null) o.ypg = (o.yds / o.gp).toFixed(1);
        if (c[0] === "passing") o.pct = o.att ? (100 * o.comp / o.att).toFixed(1) + "%" : "-";
        if (c[0] === "rushing") o.avg = o.att ? (o.yds / o.att).toFixed(1) : "-";
        if (c[0] === "receiving") o.avg = o.rec ? (o.yds / o.rec).toFixed(1) : "-";
        return o;
      }).filter(function (o) { return active(c[0], o); });
    });
    return res;
  }
  function leaders(season) {
    var L = aggregate(season), man = D.stats || {};
    if (String(season) === "2027") CATS.forEach(function (c) { if ((man[c[0]] || []).length) L[c[0]] = man[c[0]].slice(); });
    CATS.forEach(function (c) { L[c[0]].sort(function (a, b) { return (b[c[3]] || 0) - (a[c[3]] || 0) || String(a.player).localeCompare(b.player); }); });
    return L;
  }
  function statTable(rows, c, withTeam) {
    return '<div class="table-wrap"><table><thead><tr><th class="rank">#</th><th class="l">Player</th>' + (withTeam ? '<th class="l">Team</th>' : "") + c[2].map(function (x) { return "<th>" + esc(x[1]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r, i) { return "<tr><td class='rank'>" + (i + 1) + "</td><td class='l team'>" + (r.no != null ? "<span class='muted'>#" + esc(r.no) + "</span> " : "") + esc(r.player) + "</td>" + (withTeam ? "<td class='l'>" + teamLink(r.team) + "</td>" : "") + c[2].map(function (x) { return "<td>" + esc(r[x[0]] == null ? "" : r[x[0]]) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  function renderStats(el) {
    var L = leaders(SEASON), any = CATS.some(function (c) { return L[c[0]].length; }), nb = boxesIn(SEASON).length;
    var h = seasonToggle("stats.html");
    if (any && SEASON !== "2027") h += '<div class="note"><b>Partial stats.</b> Leaders are totals from the ' + nb + " box score" + (nb === 1 ? "" : "s") + " on file for " + SEASON + ". More games will be added as box scores are received.</div>";
    if (!any) {
      el.innerHTML = h + '<div class="empty"><b>' + (SEASON === "2027" ? "Stat leaders will appear here once games are played." : "No player stats are on file for the " + SEASON + " season yet.") + "</b><br>Leaders are updated weekly during the season.</div>";
      return;
    }
    h += '<div class="tabs">' + CATS.map(function (c) { return '<a class="chip" style="text-decoration:none" href="#' + c[0] + '">' + c[1] + "</a>"; }).join("") + "</div>";
    CATS.forEach(function (c) {
      var rows = L[c[0]];
      h += '<h2 id="' + c[0] + '">' + c[1] + " Leaders</h2><hr class='rule'>";
      if (!rows.length) { h += '<div class="empty">No ' + c[1].toLowerCase() + " stats on file.</div>"; return; }
      h += '<div class="lead-tbl" data-cat="' + c[0] + '">' + statTable(rows.slice(0, 10), c, true) + "</div>";
      if (rows.length > 10) h += '<p><button type="button" class="chip" data-more="' + c[0] + '">Show all ' + rows.length + "</button></p>";
    });
    el.innerHTML = h;
    $$("button[data-more]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-more"), c = CATS.filter(function (x) { return x[0] === k; })[0], box = $('.lead-tbl[data-cat="' + k + '"]', el), open = b.getAttribute("data-open") === "1";
        box.innerHTML = statTable(open ? L[k].slice(0, 10) : L[k], c, true); b.setAttribute("data-open", open ? "0" : "1"); b.textContent = open ? "Show all " + L[k].length : "Show top 10";
      });
    });
  }

  /* ---------- rosters ---------- */
  function roster(id) {
    var R = (D.rosters || {})[SEASON];
    if (R && R[id] && R[id].length) return { list: R[id].slice().sort(function (a, b) { return (+a.no || 999) - (+b.no || 999); }), derived: false };
    var m = {};
    boxesIn(SEASON).forEach(function (k) { ((BOX[k].participants || {})[id] || []).forEach(function (p) { m[p[1]] = p[0]; }); });
    var list = Object.keys(m).map(function (n) { return { no: m[n], name: n }; });
    list.sort(function (a, b) { return a.no - b.no; });
    return { list: list, derived: true };
  }
  /* ---------- teams ---------- */
  function jamboreeOf(id) {
    var out = {}, t = byId[id];
    games.forEach(function (g) { if (g.t1 === id || g.t2 === id) out[g.date] = g.site; });
    return Object.keys(out).sort().map(function (d) { return '<div class="muted">' + esc(jamLabel(d) || fmtShort(d)) + " &middot; " + fmtShort(d) + " at " + esc(out[d]) + "</div>"; }).join("");
  }
  function teamCard(t, st) {
    var s = st[t.id] || { w: 0, l: 0 };
    return '<div class="card team-card" data-name="' + esc((t.name + " " + (t.abbr || "") + " " + ((D.locations || {})[t.id] || {}).city).toLowerCase()) + '">' + badge(t) + "<div><h3 style='margin:0'><a href='team.html?team=" + t.id + "' style='color:inherit;text-decoration:none'>" + esc(t.name) + '</a></h3><div class="muted">' + esc(((D.locations || {})[t.id] || {}).city || "") + "</div>" + jamboreeOf(t.id) +
      '<a href="team.html?team=' + t.id + '">Schedule &amp; roster</a>' + (t.site ? ' &middot; <a href="' + esc(t.site) + '" rel="noopener">Team site</a>' : "") + "</div></div>";
  }
  function mapHtml() {
    var L = D.locations || {}, ids = teams.filter(function (t) { return L[t.id]; });
    if (!ids.length) return "";
    var W = 640, H = 560, lo0 = -97.8, lo1 = -90.2, la0 = 43.1, la1 = 47.3, k = Math.cos(45 * Math.PI / 180);
    var sx = W / ((lo1 - lo0) * k), sy = H / (la1 - la0), sc = Math.min(sx, sy), ox = (W - (lo1 - lo0) * k * sc) / 2;
    function X(lo) { return ox + (lo - lo0) * k * sc; } function Y(la) { return (la1 - la) * sc; }
    var grid = "";
    for (var lo = -97; lo <= -92; lo++) grid += '<line x1="' + X(lo) + '" y1="0" x2="' + X(lo) + '" y2="' + H + '" class="g"/>';
    for (var la = 44; la <= 47; la++) grid += '<line x1="0" y1="' + Y(la) + '" x2="' + W + '" y2="' + Y(la) + '" class="g"/>';
    var pts = ids.map(function (t, i) { var l = L[t.id]; return { t: t, n: i + 1, x: X(l.lon), y: Y(l.lat), l: l }; });
    for (var it = 0; it < 80; it++) pts.forEach(function (a) { pts.forEach(function (b) { if (a === b) return; var dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01; if (d < 26) { var m = (26 - d) / 2 / d; a.x += dx * m; a.y += dy * m; b.x -= dx * m; b.y -= dy * m; } }); });
    var geo = (D.mapGeo || []).map(function (g) { return '<path d="' + g.d + '" class="st' + (g.id === "Minnesota" || g.id === "Wisconsin" || g.id === "South Dakota" ? " mem" : "") + '"/>'; }).join("");
    var lab = [["MINNESOTA", -94.6, 46.35], ["WISCONSIN", -90.9, 45.3], ["SOUTH DAKOTA", -97.0, 44.2], ["IOWA", -94.5, 43.35], ["NORTH DAKOTA", -97.1, 47.05]].map(function (l) { return '<text x="' + X(l[1]).toFixed(0) + '" y="' + Y(l[2]).toFixed(0) + '" class="sl">' + l[0] + "</text>"; }).join("");
    var dots = pts.map(function (p) { return '<a href="team.html?team=' + p.t.id + '"><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="11" class="d ' + (p.t.program === "Varsity" ? "v" : "c") + '"/><text x="' + p.x.toFixed(1) + '" y="' + (p.y + 4).toFixed(1) + '" text-anchor="middle" class="n">' + p.n + "</text><title>" + esc(p.t.name + " \u2013 " + p.l.city) + "</title></a>"; }).join("");
    var leg = pts.map(function (p) { return '<li><b class="num ' + (p.t.program === "Varsity" ? "v" : "c") + '">' + p.n + '</b><a href="team.html?team=' + p.t.id + '">' + esc(p.t.name) + '</a><span class="muted"> &middot; ' + esc(p.l.city) + "</span></li>"; }).join("");
    return '<h2 id="map" style="margin-top:34px">Membership Map</h2><hr class="rule"><div class="mapwrap"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Map of MWCFL member campuses">' + geo + lab + dots + '</svg><div><ol class="maplist">' + leg + '</ol><p class="muted"><span class="key v"></span> Varsity <span class="key c"></span> Club &middot; Approximate campus-city locations.</p></div></div>';
  }
  function renderTeams(el) {
    var st = {}; standings2027().forEach(function (x) { st[x.id] = x; });
    var grp = [["Varsity", "Varsity Programs"], ["Club", "Club Programs"]], html = '<div class="tabs"><a class="chip on" style="text-decoration:none" href="teams.html">Teams</a><a class="chip" style="text-decoration:none" href="h2h.html">Head-to-Head</a><a class="chip" style="text-decoration:none" href="#map">Map</a></div>' +
      '<div class="bar"><label>Search <input type="search" id="tq" placeholder="Team or city" autocomplete="off"></label></div>';
    grp.forEach(function (g) {
      var ts = teams.filter(function (t) { return (t.program || "Club") === g[0]; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (ts.length) html += '<div class="tgroup"><h2 style="margin-top:22px">' + g[1] + ' <span class="muted">(' + ts.length + ')</span></h2><hr class="rule"><div class="grid g3">' + ts.map(function (t) { return teamCard(t, st); }).join("") + "</div></div>";
    });
    html += '<div class="empty" id="tnone" hidden><b>No teams match your search.</b></div>' + mapHtml();
    el.innerHTML = html;
    $("#tq", el).addEventListener("input", function (e) {
      var q = e.target.value.trim().toLowerCase(), any = 0;
      el.querySelectorAll(".tgroup").forEach(function (gr) {
        var n = 0; gr.querySelectorAll(".team-card").forEach(function (c) { var m = !q || c.getAttribute("data-name").indexOf(q) > -1; c.hidden = !m; if (m) n++; });
        gr.hidden = !n; any += n;
      });
      $("#tnone", el).hidden = !!any;
    });
  }
  function renderH2H(el) {
    var all = []; // {a,b,sa,sb,date,season,label}
    [["2025", "2025"], ["2026", "2026"]].forEach(function (y) {
      var A = (D.archive || {})[y[0]]; if (!A) return;
      A.weeks.forEach(function (w) { w.games.forEach(function (g) { if (g.s1 == null || g.s2 == null) return; all.push({ t1: g.t1, t2: g.t2, s1: g.s1, s2: g.s2, ot: g.ot, season: y[0], label: w.label, date: w.date, tour: !!w.tournament }); }); });
    });
    var qa = Q.get("a") || "", qb = Q.get("b") || "", ids = {}; all.forEach(function (g) { ids[g.t1] = 1; ids[g.t2] = 1; });
    var opts = function (sel) { return '<option value="">Select team</option>' + teams.filter(function (t) { return ids[t.id]; }).map(function (t) { return '<option value="' + t.id + '"' + (t.id === sel ? " selected" : "") + ">" + esc(t.name) + "</option>"; }).join(""); };
    var out = '<div class="tabs"><a class="chip" style="text-decoration:none" href="teams.html">Teams</a><a class="chip on" style="text-decoration:none" href="h2h.html">Head-to-Head</a><a class="chip" style="text-decoration:none" href="teams.html#map">Map</a></div>' +
      '<div class="bar"><label>Team <select id="ha">' + opts(qa) + '</select></label><label>vs. <select id="hb">' + opts(qb) + "</select></label></div>";
    function series(a, b) {
      var r = { w: 0, l: 0, pf: 0, pa: 0, g: [] };
      all.forEach(function (g) {
        var x = null; if (g.t1 === a && g.t2 === b) x = [g.s1, g.s2]; else if (g.t2 === a && g.t1 === b) x = [g.s2, g.s1];
        if (!x) return; if (x[0] > x[1]) r.w++; else if (x[1] > x[0]) r.l++; r.pf += x[0]; r.pa += x[1]; r.g.push({ g: g, x: x });
      });
      return r;
    }
    out += '<div class="note">Results from the 2025 and 2026 seasons (regular season and championship tournament games with a posted score). Records are wins-losses from the first team\'s perspective.</div>';
    if (qa && qb && qa !== qb) {
      var r = series(qa, qb);
      out += "<h2>" + esc(tn(qa)) + " vs. " + esc(tn(qb)) + "</h2><hr class=\"rule\">";
      if (!r.g.length) out += '<div class="empty"><b>These teams have not played each other in a recorded game.</b></div>';
      else {
        r.g.sort(function (p, q) { return (q.g.date || "").localeCompare(p.g.date || ""); });
        var lw = r.g[0].x[0] > r.g[0].x[1] ? tn(qa) : r.g[0].x[1] > r.g[0].x[0] ? tn(qb) : "";
        out += '<p><b>' + esc(tn(qa)) + " " + r.w + "-" + r.l + "</b> &middot; Points " + r.pf + "&ndash;" + r.pa + " &middot; Last meeting: " + esc(r.g[0].g.season) + (lw ? " (" + esc(lw) + " won)" : "") + "</p>";
        r.g.forEach(function (e) {
          out += '<div class="game fin"><div class="t time">' + esc(e.g.season) + '</div><div class="t a' + (e.x[0] > e.x[1] ? " w" : "") + '">' + esc(tn(qa)) + '</div><div class="sc">' + e.x[0] + " &ndash; " + e.x[1] + '</div><div class="t' + (e.x[1] > e.x[0] ? " w" : "") + '">' + esc(tn(qb)) + '</div><div class="meta">' + esc(e.g.label) + (e.g.date ? " &middot; " + fmtShort(e.g.date) : "") + (e.g.ot ? " &middot; OT" : "") + "</div></div>";
        });
      }
    } else {
      var rows = [], seen = {};
      Object.keys(ids).forEach(function (a) { Object.keys(ids).forEach(function (b) { if (a >= b) return; var r = series(a, b); if (r.g.length) rows.push({ a: a, b: b, r: r }); }); });
      rows.sort(function (p, q) { return q.r.g.length - p.r.g.length || tn(p.a).localeCompare(tn(q.a)); });
      out += '<h2>All Series</h2><hr class="rule"><div class="table-wrap"><table class="tbl"><thead><tr><th>Matchup</th><th>Record</th><th>Games</th><th>Points</th></tr></thead><tbody>' + rows.map(function (x) {
        var lead = x.r.w >= x.r.l ? [x.a, x.b, x.r.w, x.r.l, x.r.pf, x.r.pa] : [x.b, x.a, x.r.l, x.r.w, x.r.pa, x.r.pf];
        return '<tr><td><a href="h2h.html?a=' + x.a + "&b=" + x.b + '">' + esc(tn(lead[0])) + " vs. " + esc(tn(lead[1])) + "</a></td><td>" + esc(tn(lead[0])) + " leads " + lead[2] + "-" + lead[3] + "</td><td>" + x.r.g.length + "</td><td>" + lead[4] + "&ndash;" + lead[5] + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    }
    el.innerHTML = out;
    function go() { var u = new URL(location.href), a = $("#ha", el).value, b = $("#hb", el).value; a ? u.searchParams.set("a", a) : u.searchParams.delete("a"); b ? u.searchParams.set("b", b) : u.searchParams.delete("b"); location.href = u.toString(); }
    $("#ha", el).addEventListener("change", go); $("#hb", el).addEventListener("change", go);
  }

  /* ---------- team page ---------- */
  function teamRecord(id) {
    if (SEASON === "2027") { var x = standings2027().filter(function (r) { return r.id === id; })[0]; return x && x.gp ? x.w + "-" + x.l : "0-0"; }
    if (ARCH && ARCH.standings) { var y = ARCH.standings.filter(function (r) { return r.id === id; })[0]; return y ? y.w + "-" + y.l : ""; }
    if (ARCH && ARCH.standingsOrder) { var z = compute(archGames(), ARCH.standingsOrder).filter(function (r) { return r.id === id; })[0]; return z ? z.w + "-" + z.l : ""; }
    return "";
  }
  function teamGames(id) {
    var out = [];
    if (SEASON !== "2027" && ARCH) ARCH.weeks.forEach(function (w) { w.games.forEach(function (g) { if (g.t1 === id || g.t2 === id) out.push({ g: g, date: w.date, where: w.where, label: w.label }); }); });
    else games.forEach(function (g) { if (g.t1 === id || g.t2 === id) out.push({ g: g, date: g.date, where: g.site ? "Hosted by " + g.site : "", label: "" }); });
    out.sort(function (a, b) { return a.date.localeCompare(b.date) || timeKey(a.g.time) - timeKey(b.g.time); });
    return out;
  }
  function teamGameRow(id, r) {
    var g = r.g, me1 = g.t1 === id, opp = me1 ? g.t2 : g.t1, d = pd(r.date), res = "";
    if (done(g)) { var my = me1 ? g.s1 : g.s2, th = me1 ? g.s2 : g.s1, k = my > th ? "w" : my < th ? "l" : "t"; res = '<span class="res ' + k + '">' + k.toUpperCase() + " " + my + "&ndash;" + th + "</span>"; }
    else if (g.res) res = '<span class="res ' + ((g.res === "W") === me1 ? "w" : "l") + '">' + (me1 ? g.res : g.res === "W" ? "L" : "W") + "</span>";
    else res = '<span class="res up">Scheduled</span>';
    var meta = [g.time, r.label, g.note, r.where, g.field ? "Field " + g.field : ""].filter(Boolean).map(esc).join(" &middot; ");
    var inner = '<div class="dateblock"><small>' + MON[d.getMonth()].slice(0, 3).toUpperCase() + "</small><b>" + d.getDate() + '</b></div><div class="gi"><div class="opp"><span class="vs">vs</span> ' + esc(tn(opp)) + '</div><div class="muted">' + meta + "</div></div>" + res + (g.id && BOX[g.id] ? '<span class="bx">Box score &rarr;</span>' : "");
    return g.id && BOX[g.id] ? '<a class="trow" href="game.html?id=' + esc(g.id) + '">' + inner + "</a>" : '<div class="trow">' + inner + "</div>";
  }
  function playedIn(id, y) {
    var src = y === "2027" ? [{ games: games }] : (((D.archive || {})[y] || {}).weeks || []);
    return src.some(function (w) { return w.games.some(function (g) { return g.t1 === id || g.t2 === id; }); });
  }
  function renderTeam(el) {
    var id = Q.get("team"), t = byId[id];
    if (!t) { el.innerHTML = '<div class="empty"><b>Team not found.</b> <a href="teams.html">See all teams</a></div>'; return; }
    document.title = t.name + " | Midwest Women's College Flag League";
    var rec = teamRecord(id), cur = Q.get("tab") || "schedule", L = leaders(SEASON), ro = roster(id), gl = teamGames(id);
    var seasons = '<div class="tabs" role="group" aria-label="Season">' + ["2027", "2026", "2025"].filter(function (y) { return y === SEASON || playedIn(id, y); }).map(function (y) { return '<a class="chip' + (y === SEASON ? " on" : "") + '" style="text-decoration:none" href="team.html?team=' + id + (y === "2027" ? "" : "&season=" + y) + '">' + y + "</a>"; }).join("") + "</div>";
    var hero = '<p><a href="teams.html">&larr; All teams</a></p><div class="team-hero">' + badge(t) + '<div class="th"><h2>' + esc(t.name) + '</h2><div>' + esc(t.program || "") + " program" + (t.site ? ' &middot; <a href="' + esc(t.site) + '" rel="noopener" target="_blank">Team site</a>' : "") + '</div><div class="rec"><b>' + esc(rec || "—") + "</b> " + SEASON + " record</div></div>" + seasons + "</div>";
    if (t.photo) hero += '<img class="team-photo" style="object-position:center ' + esc(t.photoPos || "20%") + (t.photoH ? ";max-height:" + esc(t.photoH) : "") + '" src="' + esc(t.photo) + '" alt="' + esc(t.name) + ' flag football in action"><div class="muted" style="font-size:.85rem;margin-bottom:6px">' + esc(D.photoCredit || "") + "</div>";
    var tabs = [["schedule", "Schedule", gl.length], ["stats", "Stats", null], ["roster", "Roster", ro.list.length]];
    var bar = '<div class="tabs" role="tablist">' + tabs.map(function (x) { return '<button type="button" data-tab="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + (x[2] != null ? " (" + x[2] + ")" : "") + "</button>"; }).join("") + "</div>";
    el.innerHTML = hero + bar + '<div id="tabbody"></div>';
    function draw() {
      var h = "";
      if (cur === "schedule") {
        h = '<h3>' + SEASON + " Season Schedule</h3>" + (SEASON !== "2027" && ARCH && ARCH.partial ? '<div class="note">' + esc(ARCH.partial) + "</div>" : "") + (SEASON === "2027" && D.scheduleStatus === "draft" ? '<div class="note"><b>Draft schedule.</b> Dates, sites and times are subject to change.</div>' : "");
        h += gl.length ? gl.map(function (r) { return teamGameRow(id, r); }).join("") : '<div class="empty">No games on file for ' + SEASON + ".</div>";
      } else if (cur === "stats") {
        var any = false;
        CATS.forEach(function (c) { var rows = L[c[0]].filter(function (r) { return r.team === id; }); if (rows.length) { any = true; h += '<div class="sec-h">' + c[1] + "</div>" + statTable(rows, c, false); } });
        h = any ? '<h3>' + SEASON + " Player Stats</h3>" + '<p class="muted">Totals from the box scores on file for this season.</p>' + h : '<div class="empty">' + (SEASON === "2027" ? "No completed games yet for the 2027 season. Stats appear once results are entered." : "No player stats on file for this team in " + SEASON + ".") + "</div>";
      } else {
        h = "<h3>" + SEASON + " Roster</h3>";
        if (!ro.list.length) h += '<div class="empty"><b>Roster not yet available.</b></div>';
        else {
          var hasPos = ro.list.some(function (p) { return p.pos; }), hasYr = ro.list.some(function (p) { return p.year; }), hasHt = ro.list.some(function (p) { return p.hometown; });
          var rn = ((D.rosterNote || {})[SEASON] || {})[id], rs = ((D.rosterSource || {})[SEASON] || {})[id];
          if (!ro.derived && rn) h += '<div class="note">' + esc(rn) + "</div>";
          if (ro.derived) h += '<div class="note">This list shows players who appear in the box scores on file for ' + SEASON + ". It is not a complete team roster.</div>";
          h += '<div class="table-wrap"><table><thead><tr><th class="rank">No.</th><th class="l">Name</th>' + (hasPos ? "<th>Pos.</th>" : "") + (hasYr ? "<th>Year</th>" : "") + (hasHt ? '<th class="l">Hometown</th>' : "") + "</tr></thead><tbody>" +
            ro.list.map(function (p) { return "<tr><td class='rank'>" + esc(p.no == null ? "" : p.no) + "</td><td class='l team'>" + esc(p.name) + "</td>" + (hasPos ? "<td>" + esc(p.pos || "") + "</td>" : "") + (hasYr ? "<td>" + esc(p.year || "") + "</td>" : "") + (hasHt ? "<td class='l'>" + esc(p.hometown || "") + "</td>" : "") + "</tr>"; }).join("") + "</tbody></table></div>";
          if (!ro.derived && rs) h += '<p class="muted">Source: <a href="' + esc(rs) + '" rel="noopener" target="_blank">team roster page</a></p>';
        }
      }
      $("#tabbody", el).innerHTML = h;
      $$("button[data-tab]", el).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-tab") === cur); });
    }
    $$("button[data-tab]", el).forEach(function (b) { b.addEventListener("click", function () { cur = b.getAttribute("data-tab"); draw(); }); });
    draw();
  }

  /* ---------- box score page ---------- */
  function dash(v) { return v === 0 || v === "0" ? "-" : v; }
  function renderGame(el) {
    var id = Q.get("id"), b = BOX[id];
    if (!b) { el.innerHTML = '<div class="empty"><b>Box score not found.</b> <a href="schedule.html">Back to schedule</a></div>'; return; }
    SEASON = String(b.season); ARCH = (D.archive || {})[SEASON];
    var t1 = byId[b.t1] || { name: b.t1 }, t2 = byId[b.t2] || { name: b.t2 }, w1 = b.s1 > b.s2, w2 = b.s2 > b.s1;
    document.title = tn(b.t1) + " vs " + tn(b.t2) + " | Box Score | Midwest Women's College Flag League";
    var h = '<p><a href="schedule.html' + (SEASON === "2027" ? "" : "?season=" + SEASON) + '">&larr; ' + SEASON + ' Schedule</a></p>';
    h += '<div class="sb"><div class="tm' + (w1 ? " win" : "") + '">' + badge(t1) + "<span>" + teamLink(b.t1) + '</span></div><div class="pts">' + b.s1 + " &ndash; " + b.s2 + '</div><div class="tm r' + (w2 ? " win" : "") + '"><span>' + teamLink(b.t2) + "</span>" + badge(t2) + "</div></div>";
    h += '<p class="muted" style="text-align:center;margin:10px 0 18px">Final &middot; ' + fmt(b.date) + (b.time ? " &middot; " + esc(b.time) : "") + (b.where ? " &middot; " + esc(b.where) : "") + (b.label ? " &middot; " + esc(b.label) : "") + "</p>";
    var P = b.periods;
    h += '<div class="table-wrap"><table><thead><tr><th class="l">Team</th>' + P.labels.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "<th>T</th></tr></thead><tbody>" +
      [["t1", b.t1, b.s1], ["t2", b.t2, b.s2]].map(function (r) { return "<tr><td class='l team'>" + esc(tn(r[1])) + "</td>" + P[r[0]].map(function (v) { return "<td>" + v + "</td>"; }).join("") + "<td><b>" + r[2] + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
    if (b.scoring && b.scoring.length) {
      h += '<div class="sec-h">Scoring Summary</div><div class="table-wrap"><table><thead><tr><th>Qtr</th><th>Time</th><th class="l">Team</th><th class="l">Play</th><th>' + esc(tn(b.t2)) + " &ndash; " + esc(tn(b.t1)) + "</th></tr></thead><tbody>" +
        b.scoring.map(function (s) { return "<tr><td>" + s[0] + "</td><td>" + esc(s[1]) + "</td><td class='l team'>" + esc(tn(s[2])) + "</td><td class='l' style='white-space:normal'>" + esc(s[3]) + "</td><td>" + esc(s[4]) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    }
    h += '<div class="sec-h">Team Statistics</div><div class="table-wrap"><table class="mid"><thead><tr><th>' + esc(tn(b.t1)) + '</th><th>Statistic</th><th>' + esc(tn(b.t2)) + "</th></tr></thead><tbody>" +
      b.team.map(function (r) { return "<tr><td><b>" + esc(r[1]) + "</b></td><td class='lbl'>" + esc(r[0]) + "</td><td><b>" + esc(r[2]) + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
    [b.t1, b.t2].forEach(function (t) {
      var pl = (b.players || {})[t] || {};
      h += '<div class="sec-h big">' + esc(tn(t)) + " &ndash; Individual Statistics</div>";
      var defs = [
        ["passing", "Passing", ["No.", "Player", "Comp", "Att", "Yds", "Long", "TD", "Int"]],
        ["rushing", "Rushing", ["No.", "Player", "Att", "Yds", "Long", "TD"]],
        ["receiving", "Receiving", ["No.", "Player", "Rec", "Yds", "Long", "TD"]],
        ["defense", "Defense", ["No.", "Player", "Tkl", "Sck", "Int", "BrUp"]],
        ["punting", "Punting", ["No.", "Player", "Punts", "Yds", "Long"]]
      ];
      defs.forEach(function (d) {
        var rows = pl[d[0]] || []; if (!rows.length) return;
        h += '<div class="sec-h">' + d[1] + '</div><div class="table-wrap"><table><thead><tr>' + d[2].map(function (x, i) { return "<th" + (i === 1 ? ' class="l"' : "") + ">" + x + "</th>"; }).join("") + "</tr></thead><tbody>" +
          rows.map(function (r) { return "<tr>" + r.map(function (v, i) { return i === 1 ? "<td class='l team'>" + esc(v) + "</td>" : "<td>" + esc(i === 0 ? v : dash(v)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      });
    });
    h += '<p class="muted" style="margin-top:20px">Source: official game box score, as published. <a href="stats.html' + (SEASON === "2027" ? "" : "?season=" + SEASON) + '">Season stat leaders &rarr;</a></p>';
    el.innerHTML = h;
  }

  /* ---------- news ---------- */
  function renderNews(el) {
    var n = +(el.getAttribute("data-limit") || 0), list = (D.news || []).map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { var da = a.x.date || "9999", db = b.x.date || "9999"; return da < db ? 1 : da > db ? -1 : a.i - b.i; }).map(function (o) { return o.x; }).slice(0, n || 999);
    el.innerHTML = list.map(function (x) {
      return '<div class="news-item"><div><span class="tag">' + esc(x.tag || "News") + '</span><br><a class="t" href="' + esc(x.url) + '" rel="noopener" target="_blank">' + esc(x.title) + '</a><div class="src">' + esc(x.source || "") + (x.date ? " &middot; " + fmtLong(x.date) : "") + "</div></div></div>";
    }).join("");
  }

  /* ---------- awards ---------- */
  function renderChampions(el) {
    var a = D.awards || {}, h = "";
    h += '<h2 id="champions">Tournament Champions</h2><ul class="tl">' + (a.champions || []).map(function (c) { return "<li><b>" + c.year + "</b><span><strong>" + esc(c.team) + "</strong><br><span class='muted'>" + esc(c.note || "") + "</span>" + (c.photo ? "<img class='champ' loading='lazy' src='" + esc(c.photo) + "' alt='" + esc(c.photoAlt || c.team) + "'>" + (D.photoCredit ? "<span class='muted' style='display:block;font-size:.85rem'>" + esc(D.photoCredit) + "</span>" : "") : "") + "</span></li>"; }).join("") + "</ul>";
    el.innerHTML = h;
  }
  function renderAwards(el) {
    var a = D.awards || {}, h = "";
    (a.allLeague || []).slice().sort(function (x, y) { return y.year - x.year; }).forEach(function (c) {
      h += '<h2 id="all-league">' + esc(c.label) + "</h2>"; if (c.note) h += '<p class="muted">' + esc(c.note) + "</p>";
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
    el.innerHTML = g.length ? '<div class="gal">' + g.map(function (p) { return "<figure><img loading='lazy' src='" + esc(p.src) + "' alt='" + esc(p.alt || p.caption || "MWCFL photo") + "'><figcaption>" + esc(p.caption || "") + (p.credit ? " &middot; " + esc(p.credit) : "") + "</figcaption></figure>"; }).join("") + "</div>" :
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

  var R = { keydates: renderKeyDates, standings: renderStandings, ministandings: renderMiniStandings, schedule: renderSchedule, upcoming: renderUpcoming, stats: renderStats, teams: renderTeams, h2h: renderH2H, news: renderNews, awards: renderAwards, champions: renderChampions, gallery: renderGallery, count: renderCount, team: renderTeam, game: renderGame };
  $$("[data-render]").forEach(function (el) { var f = R[el.getAttribute("data-render")]; if (f) f(el); });
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
  var mb = $(".menu-btn"), nav = $("#nav");
  if (mb) mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
})();
