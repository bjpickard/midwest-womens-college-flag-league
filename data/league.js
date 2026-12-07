/* ==========================================================================
   MWCFL — LEAGUE DATA  (edit this file; every page reads from it)
   Only add confirmed facts. Standings, team records and the home page
   calculate automatically from game scores.
   ========================================================================== */
window.MWCFL = window.MWCFL || {};

MWCFL.season = { year: 2027, label: "2027 Season" };

/* "draft" shows a "Draft schedule - subject to change" banner. Set to "final" when confirmed. */
MWCFL.scheduleStatus = "draft";

/* Teams (alphabetical). program: "Club" or "Varsity". logo: optional path e.g. "assets/teams/bethel.png". site: team athletics/club page (shown as "Team site") */
MWCFL.teams = [
  { id: "aug", logo: "assets/logo-aug.png", abbr: "AUG", name: "Augsburg", program: "Club", site: "https://athletics.augsburg.edu/sports/flagfootball" },
  { id: "augs", photo: "assets/team-augs.jpg", photoPos: "0%", logo: "assets/logo-augs.png", abbr: "AUS", name: "Augustana", program: "Club", site: "https://www.augie.edu/student-affairs/recreational-services/club-sports/womens-flag-football" },
  { id: "bet", photo: "assets/team-bet.jpg", photoPos: "8%", logo: "assets/logo-bet.png", abbr: "BU", name: "Bethel", program: "Club" },
  { id: "con", photo: "assets/team-con.jpg", photoPos: "5%", logo: "assets/logo-con.png", abbr: "CC", name: "Concordia", program: "Club", site: "https://concordiamn.prestosports.com/sports/flagfball/index" },
  { id: "gus", logo: "assets/logo-gus.png", abbr: "GAC", name: "Gustavus", program: "Club", site: "https://gogusties.com/sports/womens-flag-football" },
  { id: "ham", logo: "assets/logo-ham.png", abbr: "HU", name: "Hamline", program: "Club" },
  { id: "nw", photo: "assets/team-nw.jpg", photoPos: "20%", logo: "assets/logo-nw.png", abbr: "UNW", name: "Northwestern", program: "Club" },
  { id: "sb", photo: "assets/team-sb.jpg", photoPos: "25%", photoH: "500px", logo: "assets/logo-sb.png", abbr: "CSB", name: "Saint Benedict", program: "Varsity", site: "https://gobennies.com/sports/flagfootball" },
  { id: "sc", logo: "assets/logo-sc.png", abbr: "SCU", name: "St. Catherine", program: "Varsity", site: "https://stkatesathletics.com/sports/flag-football" },
  { id: "so", photo: "assets/team-so.jpg", photoPos: "28%", logo: "assets/logo-so.png", abbr: "STO", name: "St. Olaf", program: "Club" },
  { id: "sw", logo: "assets/logo-sw.png", abbr: "SMSU", name: "Southwest Minnesota State", program: "Club" },
  { id: "uwrf", logo: "assets/logo-uwrf.png", abbr: "UWRF", name: "UW-River Falls", program: "Club" },
  { id: "stout", logo: "assets/logo-stout.png", photo: "assets/team-stout.jpg", photoPos: "14%", abbr: "UWS", name: "UW-Stout", program: "Varsity", site: "https://stoutbluedevils.com/sports/flag" }
];

/* Key dates */
MWCFL.keyDates = [
  { date: "2027-04-03", title: "Jamboree 1" },
  { date: "2027-04-10", title: "Jamboree 2" },
  { date: "2027-04-17", title: "Jamboree 3" },
  { date: "2027-04-24", title: "Championship Tournament" }
];

/* Hosts by date (site number -> host team id) */
MWCFL.hosts = {
  "2027-04-03": { "Saint Benedict": 1, "UW-Stout": 2 },
  "2027-04-10": { "Northwestern": 1, "UW-River Falls": 2 },
  "2027-04-17": { "Gustavus": 1, "St. Olaf": 2 }
};

/* 2027 games. t1/t2 = the two teams (listed as in the league schedule), s1/s2 = scores (add when final).
   type: omit for Saturday league games. site = host name, field = 1 or 2.
   To enter a result: add s1:12, s2:6 (and ot:true if overtime).  */
MWCFL.games = [
  {"date":"2027-04-03","time":"10:00 AM","site":"Saint Benedict","field":1,"t1":"gus","t2":"sb"},
  {"date":"2027-04-03","time":"10:00 AM","site":"Saint Benedict","field":2,"t1":"aug","t2":"con"},
  {"date":"2027-04-03","time":"12:00 PM","site":"Saint Benedict","field":1,"t1":"augs","t2":"sb"},
  {"date":"2027-04-03","time":"12:00 PM","site":"Saint Benedict","field":2,"t1":"con","t2":"sw"},
  {"date":"2027-04-03","time":"2:00 PM","site":"Saint Benedict","field":1,"t1":"aug","t2":"augs"},
  {"date":"2027-04-03","time":"2:00 PM","site":"Saint Benedict","field":2,"t1":"gus","t2":"sw"},
  {"date":"2027-04-03","time":"10:00 AM","site":"UW-Stout","field":1,"t1":"ham","t2":"stout"},
  {"date":"2027-04-03","time":"10:00 AM","site":"UW-Stout","field":2,"t1":"bet","t2":"so"},
  {"date":"2027-04-03","time":"12:00 PM","site":"UW-Stout","field":1,"t1":"bet","t2":"stout"},
  {"date":"2027-04-03","time":"12:00 PM","site":"UW-Stout","field":2,"t1":"nw","t2":"sc"},
  {"date":"2027-04-03","time":"2:00 PM","site":"UW-Stout","field":1,"t1":"ham","t2":"nw"},
  {"date":"2027-04-03","time":"2:00 PM","site":"UW-Stout","field":2,"t1":"sc","t2":"so"},
  {"date":"2027-04-10","time":"10:00 AM","site":"Northwestern","field":1,"t1":"con","t2":"ham"},
  {"date":"2027-04-10","time":"12:00 PM","site":"Northwestern","field":1,"t1":"augs","t2":"ham"},
  {"date":"2027-04-10","time":"2:00 PM","site":"Northwestern","field":1,"t1":"bet","t2":"con"},
  {"date":"2027-04-10","time":"4:00 PM","site":"Northwestern","field":1,"t1":"augs","t2":"nw"},
  {"date":"2027-04-10","time":"6:00 PM","site":"Northwestern","field":1,"t1":"bet","t2":"nw"},
  {"date":"2027-04-10","time":"10:00 AM","site":"UW-River Falls","field":1,"t1":"so","t2":"uwrf"},
  {"date":"2027-04-10","time":"10:00 AM","site":"UW-River Falls","field":2,"t1":"aug","t2":"gus"},
  {"date":"2027-04-10","time":"12:00 PM","site":"UW-River Falls","field":1,"t1":"aug","t2":"uwrf"},
  {"date":"2027-04-10","time":"12:00 PM","site":"UW-River Falls","field":2,"t1":"gus","t2":"so"},
  {"date":"2027-04-10","time":"2:00 PM","site":"UW-River Falls","field":1,"t1":"sb","t2":"stout"},
  {"date":"2027-04-10","time":"2:00 PM","site":"UW-River Falls","field":2,"t1":"sc","t2":"sw"},
  {"date":"2027-04-10","time":"4:00 PM","site":"UW-River Falls","field":1,"t1":"sw","t2":"stout"},
  {"date":"2027-04-10","time":"4:00 PM","site":"UW-River Falls","field":2,"t1":"sb","t2":"sc"},
  {"date":"2027-04-17","time":"10:00 AM","site":"Gustavus","field":1,"t1":"con","t2":"sb"},
  {"date":"2027-04-17","time":"10:00 AM","site":"Gustavus","field":2,"t1":"nw","t2":"sw"},
  {"date":"2027-04-17","time":"12:00 PM","site":"Gustavus","field":1,"t1":"augs","t2":"gus"},
  {"date":"2027-04-17","time":"12:00 PM","site":"Gustavus","field":2,"t1":"sb","t2":"sw"},
  {"date":"2027-04-17","time":"2:00 PM","site":"Gustavus","field":1,"t1":"gus","t2":"nw"},
  {"date":"2027-04-17","time":"2:00 PM","site":"Gustavus","field":2,"t1":"augs","t2":"con"},
  {"date":"2027-04-17","time":"10:00 AM","site":"St. Olaf","field":1,"t1":"aug","t2":"so"},
  {"date":"2027-04-17","time":"10:00 AM","site":"St. Olaf","field":2,"t1":"bet","t2":"uwrf"},
  {"date":"2027-04-17","time":"12:00 PM","site":"St. Olaf","field":1,"t1":"ham","t2":"so"},
  {"date":"2027-04-17","time":"12:00 PM","site":"St. Olaf","field":2,"t1":"bet","t2":"sc"},
  {"date":"2027-04-17","time":"2:00 PM","site":"St. Olaf","field":1,"t1":"aug","t2":"stout"},
  {"date":"2027-04-17","time":"2:00 PM","site":"St. Olaf","field":2,"t1":"ham","t2":"uwrf"},
  {"date":"2027-04-17","time":"4:00 PM","site":"St. Olaf","field":1,"t1":"sc","t2":"stout"}
];

/* Archive of past seasons (shown with ?season=2026 on Standings and Schedule). */
MWCFL.archive = {
  2026: {
    partial: "Championship tournament results are those posted on team sites; some tournament games are not yet available.",
    standingsOrder: ["con","sb","so","bet","stout","augs","gus","nw","aug"],
    weeks: [
      { label: "Week 1", date: "2026-04-11", host: "sb", games: [{"t1":"con","t2":"bet","s1":20,"s2":18},{"t1":"augs","t2":"so","s1":14,"s2":30},{"t1":"nw","t2":"bet","s1":7,"s2":25},{"t1":"aug","t2":"augs","s1":12,"s2":40},{"t1":"bet","t2":"so","s1":0,"s2":12},{"t1":"gus","t2":"sb","s1":12,"s2":39},{"t1":"sb","t2":"con","s1":13,"s2":6},{"t1":"sb","t2":"aug","s1":26,"s2":7},{"t1":"stout","t2":"con","s1":25,"s2":32},{"t1":"aug","t2":"nw","s1":6,"s2":24},{"t1":"gus","t2":"stout","s1":6,"s2":19},{"t1":"augs","t2":"stout","s1":40,"s2":46,"ot":true},{"t1":"so","t2":"gus","s1":32,"s2":0}] },
      { label: "Week 2", date: "2026-04-18", host: "nw", games: [{"t1":"aug","t2":"bet","s1":0,"s2":38},{"t1":"augs","t2":"sb","s1":27,"s2":25},{"t1":"bet","t2":"augs","s1":33,"s2":31},{"t1":"augs","t2":"con","s1":18,"s2":41},{"t1":"so","t2":"aug","s1":38,"s2":0},{"t1":"nw","t2":"gus","s1":12,"s2":36},{"t1":"nw","t2":"so","s1":7,"s2":20},{"t1":"gus","t2":"aug","s1":32,"s2":0},{"t1":"nw","t2":"sb","s1":0,"s2":40},{"t1":"con","t2":"nw","s1":45,"s2":0},{"t1":"sb","t2":"stout","s1":20,"s2":13},{"t1":"con","t2":"gus","s1":41,"s2":0},{"t1":"stout","t2":"so","s1":24,"s2":19},{"t1":"bet","t2":"stout","s1":26,"s2":6}] },
      { label: "Championship Tournament", tournament: true, date: "2026-04-25", where: "TCO Stadium, Eagan, Minn.", games: [{"t1": "nw", "t2": "aug", "s1": 30, "s2": 7, "time": "11:00 AM"}, {"t1": "gus", "t2": "aug", "s1": 30, "s2": 12, "time": "12:15 PM"}, {"t1": "stout", "t2": "nw", "s1": 36, "s2": 6, "time": "12:15 PM"}, {"t1": "stout", "t2": "augs", "s1": 34, "s2": 28, "time": "1:30 PM"}, {"t1": "stout", "t2": "bet", "s1": 33, "s2": 13, "time": "2:45 PM"}, {"t1": "con", "t2": "stout", "s1": 35, "s2": 13, "time": "4:00 PM", "note": "Semifinals"}, {"t1": "so", "t2": "augs", "s1": 40, "s2": 27, "time": "4:00 PM"}, {"t1": "sb", "t2": "so", "s1": 13, "s2": 12, "time": "5:15 PM", "note": "Semifinals"}, {"t1": "so", "t2": "stout", "s1": 33, "s2": 27, "time": "6:30 PM", "note": "Third Place"}, {"t1": "sb", "t2": "con", "s1": 26, "s2": 20, "time": "6:30 PM", "note": "Championship"}] }
    ]
  }
};

/* 2025 (first season): standings are W-L as published; game results are UW-Stout and Augsburg games for now. */
MWCFL.archive[2025] = {
  partial: "Results shown are for UW-Stout and Augsburg. The complete 2025 results will be added.",
  standings: [
      {"id":"aug","w":5,"l":1,"pf":190,"pa":107},
      {"id":"bet","w":4,"l":2},
      {"id":"con","w":4,"l":2},
      {"id":"stout","w":4,"l":2,"pf":204,"pa":97},
      {"id":"augs","w":3,"l":3},
      {"id":"nw","w":1,"l":5},
      {"id":"gus","w":0,"l":6}
  ],
  weeks: [
    {"label":"Jamboree 1","date":"2025-04-05","host":"nw","where":"Reynolds Field, St. Paul, Minn.","games":[{"t1":"stout","t2":"nw","s1":42,"s2":8,"time":"12:00 PM"},{"t1":"stout","t2":"gus","s1":61,"s2":0,"time":"1:30 PM"},{"t1":"aug","t2":"nw","s1":39,"s2":0},{"t1":"aug","t2":"augs","s1":32,"s2":25},{"t1":"aug","t2":"con","s1":24,"s2":19}]},
    {"label":"Jamboree 2","date":"2025-04-12","host":"stout","where":"Williams Stadium, Menomonie, Wis.","games":[{"t1":"stout","t2":"bet","s1":26,"s2":35,"time":"12:00 PM"},{"t1":"stout","t2":"augs","s1":36,"s2":32,"time":"12:45 PM"},{"t1":"stout","t2":"con","s1":6,"s2":14,"time":"2:15 PM"},{"t1":"stout","t2":"aug","s1":33,"s2":8,"time":"3:45 PM"},{"t1":"aug","t2":"gus","s1":51,"s2":8},{"t1":"aug","t2":"bet","s1":36,"s2":22}]},
    {"label":"Championship Tournament","tournament":true,"date":"2025-04-26","where":"TCO Performance Center, Eagan, Minn.","games":[{"t1":"stout","t2":"augs","s1":41,"s2":36,"time":"1:00 PM","note":"Round 1"},{"t1":"stout","t2":"aug","s1":34,"s2":31,"time":"2:00 PM","note":"Round 2"},{"t1":"stout","t2":"con","res":"W","time":"4:00 PM","note":"Semifinals (score not listed)"},{"t1":"stout","t2":"augs","s1":41,"s2":42,"time":"6:00 PM","note":"Championship"},{"t1":"stout","t2":"augs","s1":46,"s2":31,"time":"7:00 PM","note":"Championship"}]}
  ]
};

/* Stat leaders are computed automatically from the box scores in data/boxscores.js.
   To override a season's leaders by hand (2027 only), fill rows here, e.g.
   passing: [{ player:"First Last", team:"sb", gp:3, comp:20, att:30, pct:"66.7%", yds:210, ypg:"70.0", td:3, int:1 }] */
MWCFL.stats = { passing: [], receiving: [], rushing: [], defense: [] };

/* Awards */
MWCFL.awards = {
  champions: [
    { year: 2026, team: "College of St. Benedict", photo: "assets/champ-2026-saint-benedict.jpg", photoAlt: "The College of Saint Benedict team kneeling and standing around the 2026 MWCFL championship trophy at TCO Stadium", note: "Winner, 2026 Midwest College Women's Flag Championship Tournament (April 25, 2026, TCO Stadium)" },
    { year: 2025, team: "UW-Stout", photo: "assets/champ-2025-uw-stout.jpg", photoAlt: "The UW-Stout team and coaches around the 2025 championship trophy at TCO Stadium", note: "Winner, 2025 Midwest College Women's Flag League Championship (April 26, 2025, Eagan, Minn.)" }
  ],
  allLeague: [
    { year: 2025, label: "2025 College Women's Flag All-League Team",
      note: "Partial list. Additional 2025 honorees will be added.",
      players: [
        {"first":"Evelyn","last":"Perkins","team":"aug","no":"20"}
      ] },
    { year: 2026, label: "2026 College Women's Flag All-League Team",
      url: "https://static.clubs.nfl.com/image/upload/vikings/euoojvdyjpvyubrje2pu.pdf",
      players: [
        {"first":"Drew","last":"Buslee","team":"sb","no":"14","pos":"WR/S","year":"Sophomore","hometown":"Eagan, MN"},
        {"first":"Avary","last":"White","team":"sb","no":"25","pos":"C/S","year":"First Year","hometown":"Stillwater, MN"},
        {"first":"Lily","last":"Ryan","team":"sb","no":"21","pos":"WR/CB","year":"First Year","hometown":"Mounds View, MN"},
        {"first":"Nora","last":"Schmidt","team":"sb","no":"11","pos":"QB/LB","year":"First Year","hometown":"Mounds View, MN"},
        {"first":"Ashlyn","last":"Thompson","team":"con","no":"1","pos":"QB","year":"Senior","hometown":"Thatcher, AZ"},
        {"first":"Emily","last":"Larsen","team":"con","no":"7","pos":"DB","year":"Senior","hometown":"West Fargo, ND"},
        {"first":"Emma","last":"Sheflo","team":"con","no":"19","pos":"WR","year":"Junior","hometown":"Brainerd, MN"},
        {"first":"Mya","last":"Karsten","team":"so","no":"25","pos":"QB","year":"First Year","hometown":"Fridley, MN"},
        {"first":"Joy","last":"Brandenstein","team":"so","no":"11","pos":"CB","year":"Junior","hometown":"Shoreline, WA"},
        {"first":"Claire","last":"Olson","team":"stout","no":"13","pos":"DB/WR","year":"Junior","hometown":""},
        {"first":"Rosella","last":"Wille","team":"stout","no":"22","pos":"WR","year":"Senior","hometown":"Stewartville, MN"},
        {"first":"Alaina","last":"Bonacquista","team":"bet","no":"33","pos":"WR","year":"Senior","hometown":"Cannon Falls, MN"},
        {"first":"Brooklyn","last":"Sturm","team":"augs","no":"1","pos":"QB","year":"Sophomore","hometown":"Sanborn, MN"},
        {"first":"Abby","last":"Rathmann","team":"gus","no":"25","pos":"C,QB","year":"","hometown":""},
        {"first":"Maddie","last":"Strole","team":"nw","no":"13","pos":"WR","year":"First Year","hometown":"Saint Paul, MN"}
      ] }
  ],
  /* { week:"Week 1", player:"", team:"sb", award:"Offensive Player of the Week" } */
  playerOfWeek: []
};

/* News / links (newest first). date optional. */
MWCFL.news = [
  { title: "Buslee's One-Handed Catch Lifts CSB Flag Football to MWCFL Title",
    source: "Saint Benedict Athletics", url: "https://gobennies.com/news/2026/4/25/in-historic-year-saint-benedict-wins-midwest-womens-flag-football-league-championship.aspx", tag: "Team News", team: "sb", date: "2026-04-25" },
  { title: "Joe Bartos named to lead the inaugural CSB Flag Football program",
    source: "Saint Benedict Athletics", url: "https://gobennies.com/news/2026/2/3/joe-bartos-named-to-lead-the-inaugural-csb-flag-football-program.aspx", tag: "Team News", team: "sb", date: "2026-02-03" },
  { title: "CSB to add flag football this spring",
    source: "Saint Benedict Athletics", url: "https://gobennies.com/news/2025/10/20/flag-football-csb-to-add-flag-football-this-spring.aspx", tag: "Team News", team: "sb", date: "2025-10-20" },
  { title: "Michele Braun named women's flag football coach",
    source: "Augsburg Athletics", url: "https://athletics.augsburg.edu/news/2026/2/17/gen021726.aspx", tag: "Team News", team: "aug", date: "2026-02-17" },
  { title: "Praetz named inaugural Flag Football Head Coach",
    source: "St. Catherine Athletics", url: "https://stkatesathletics.com/news/2026/6/16/praetz-named-inaugral-flag-football-head-coach.aspx", tag: "Team News", team: "sc", date: "2026-06-16" },
  { title: "LaVoise McCoy to Lead Flag Football, Coach Defensive Backs for Blue Devils",
    source: "UW-Stout Athletics", url: "https://stoutbluedevils.com/news/2026/4/15/lavoise-mccoy-to-lead-flag-football-coach-defensive-backs-for-blue-devils.aspx", tag: "Team News", team: "stout", date: "2026-04-15" },
  { title: "Blue Devils Win Inaugural Midwest College Women's Flag Football League Championship",
    source: "UW-Stout Athletics", url: "https://stoutbluedevils.com/news/2025/4/29/blue-devils-win-inaugural-midwest-college-womens-flag-football-league-championship.aspx", tag: "Team News", team: "stout", date: "2025-04-29" },
  { title: "Flag football leagues coming to Minnesota, with Vikings investing in high school girls, colleges",
    source: "Star Tribune", url: "https://varsity.startribune.com/minnesota-vikings-flag-football-leagues-girls-women/601230282", tag: "Media", date: "2025-03-03" },
  { title: "Minnesota Vikings and NFL team up with 6 NCAA schools for new women's flag football league",
    source: "USA Today High School Sports", url: "https://www.usatodayhss.com/story/sports/high-school/flag-football/2025/03/03/minnesota-vikings-nfl-ncaa-schools-new-flag-football-league/81168486007/", tag: "Media", date: "2025-03-03" },
  { title: "Women's flag football grows on college campuses, from startup clubs to varsity teams with NFL boost",
    source: "AP News", url: "https://apnews.com/article/womens-college-flag-football-b34e0b3d48077bba281f732e71b77c8e", tag: "Media", date: "2025-04-21" },
  { title: "Minnesota Vikings, NFL help launch collegiate women's flag football league",
    source: "CBS News Minnesota", url: "https://www.cbsnews.com/minnesota/news/minnesota-vikings-nfl-launch-womens-flag-football-league/", tag: "Media", date: "2025-03-03" }
];

/* Gallery: { src:"assets/gallery/photo1.jpg", caption:"", credit:"" } */
MWCFL.photoCredit = "Images courtesy of the Minnesota Vikings";
MWCFL.gallery = [
  { src: "assets/champ-2026-saint-benedict.jpg", caption: "College of Saint Benedict, 2026 league champions", alt: "The College of Saint Benedict team around the 2026 MWCFL championship trophy" },
  { src: "assets/champ-2025-uw-stout.jpg", caption: "UW-Stout, 2025 league champions", alt: "The UW-Stout team and coaches around the 2025 championship trophy" }
];

MWCFL.links = {
  vikingsPage: "https://www.vikings.com/community/youth-football/girls-flag/collegiate-womens-flag"
};


/* Campus locations for the membership map (city-level, approximate). */
MWCFL.locations = {
  aug: { city: "Minneapolis, MN", lat: 44.9778, lon: -93.265 },
  augs: { city: "Sioux Falls, SD", lat: 43.5446, lon: -96.7311 },
  bet: { city: "St. Paul, MN", lat: 45.05, lon: -93.16 },
  con: { city: "Moorhead, MN", lat: 46.8737, lon: -96.7676 },
  gus: { city: "St. Peter, MN", lat: 44.3236, lon: -93.9569 },
  ham: { city: "St. Paul, MN", lat: 44.9663, lon: -93.167 },
  nw: { city: "St. Paul, MN", lat: 44.998, lon: -93.165 },
  sb: { city: "St. Joseph, MN", lat: 45.565, lon: -94.318 },
  sc: { city: "St. Paul, MN", lat: 44.934, lon: -93.189 },
  so: { city: "Northfield, MN", lat: 44.4583, lon: -93.1616 },
  sw: { city: "Marshall, MN", lat: 44.4469, lon: -95.7886 },
  uwrf: { city: "River Falls, WI", lat: 44.8613, lon: -92.6238 },
  stout: { city: "Menomonie, WI", lat: 44.8755, lon: -91.9193 }
};

/* Streaming links by host site. Add a url (and optional label) once a host posts its stream, e.g.
   "Saint Benedict": { url: "https://...", label: "Watch Site 1" }. Only hosts with a url show a Watch button. */
MWCFL.streams = {
  "Saint Benedict": { url: "https://miacsportsnetwork.com/saintbenedict/", label: "Watch" },
  "UW-Stout": { url: "https://wiacnetwork.com/stout/", label: "Watch" },
  "Northwestern": { url: "https://umacsportsnetwork.com/unorthwesterneagles/", label: "Watch" },
  "UW-River Falls": { url: "https://wiacnetwork.com/riverfalls/", label: "Watch" },
  "Gustavus": { url: "https://miacsportsnetwork.com/gustavus/", label: "Watch" },
  "St. Olaf": { url: "https://miacsportsnetwork.com/stolaf/", label: "Watch" }
};
MWCFL.streamNote = "Each host site streams its own games. Watch links will be posted here as hosts publish them.";
