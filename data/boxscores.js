/* MWCFL box scores. One entry per game, keyed by the same id used on the game in league.js.
   Source for every entry below: official game box scores supplied by the league (PDF), April 12, 2025.
   Numbers are transcribed exactly as published.
   Player rows:
     passing   [no, name, comp, att, yds, long, td, int]
     rushing   [no, name, att, net yds, long, td]
     receiving [no, name, rec, yds, long, td]
     defense   [no, name, tackles, sacks, int, pass breakups]
     punting   [no, name, punts, yds, long]
   participants: [no, name] for every player listed in the box score (used for GP and rosters).
   Note: in the UW-Stout vs Augsburg box score the receiving yards (191) do not sum to the team passing
   yards (173); both are shown as published. */
(function () {
  var M = window.MWCFL;

  var STOUT = [[1,"Halle Maki-Waller"],[2,"Sam Schaeffer"],[3,"Anna Odisho"],[6,"Kay Hein"],[9,"Emma Balsley"],[10,"Mackenzie Bautch"],[11,"Allison Letcher"],[12,"Amanda Giesen"],[13,"Tessa Pagel"],[15,"Ann Moss"],[19,"Adalyn Lehman"],[21,"Mia Brunelli"],[22,"Claire Olson"],[23,"Anna Mutch"],[24,"Gabrielle Winstead"],[25,"Angelina Luedtke"],[26,"Adeline Lund"],[28,"Kate Holst"],[30,"Lindsey Redepenning"],[31,"Cassie Santelman"],[32,"Mia Schmoll"],[33,"Andrea Smith"],[34,"Jayla Stauffer"],[35,"Kati Brillhart"]];

  var SRC = "Official box score";

  M.boxscores = {

    /* ---------- UW-Stout vs Bethel, 12:00 PM ---------- */
    "2025-04-12-stout-bet": {
      season: 2025, label: "Jamboree 2", date: "2025-04-12", time: "12:00 PM", where: "Williams Stadium, Menomonie, Wis.",
      t1: "stout", t2: "bet", s1: 26, s2: 35,
      periods: { labels: ["1", "2"], t1: [20, 6], t2: [22, 13] },
      scoring: [
        [1, "14:00", "stout", "Touchdown (1 pt conversion pass by Halle Maki-Waller failed). 3 plays, 45 yards.", "0-6"],
        [1, "07:30", "bet", "Touchdown (2 pt conversion pass by Kenzie Lundeen is good). 3 plays, 29 yards.", "8-6"],
        [1, "07:00", "stout", "Touchdown (2 pt conversion pass by Halle Maki-Waller is good). 1 play, 45 yards.", "8-14"],
        [1, "04:00", "bet", "Touchdown (2 pt conversion pass by Ashlee Mortenson failed). 4 plays, 45 yards.", "14-14"],
        [1, "02:20", "stout", "Touchdown (1 pt conversion pass by Halle Maki-Waller failed). 3 plays, 45 yards.", "14-20"],
        [1, "00:30", "bet", "Touchdown (2 pt conversion pass by Ashlee Mortenson is good). 5 plays, 45 yards.", "22-20"],
        [2, "12:00", "stout", "Touchdown (1 pt conversion pass by Allison Letcher failed). 3 plays, 28 yards.", "22-26"],
        [2, "10:30", "bet", "Touchdown (1 pt conversion pass by Ashlee Mortenson failed). 3 plays, 45 yards.", "28-26"],
        [2, "04:40", "bet", "Touchdown (1 pt conversion pass by Ashlee Mortenson is good). 1 play, 45 yards.", "35-26"]
      ],
      team: [
        ["Total Offense (yds)", "210", "278"], ["Offensive Plays", "26", "31"], ["Passing Yards", "169", "210"],
        ["Completions-Attempts", "9-19", "12-17"], ["Rushing Yards", "41", "68"], ["Rushing Attempts", "7", "14"],
        ["First Downs", "1", "3"], ["Penalties-Yards", "0-0", "0-0"], ["Punts-Yards", "2-43", "1-31"], ["Interceptions Thrown", "0", "0"]
      ],
      players: {
        stout: {
          passing: [[11, "Allison Letcher", 6, 11, 143, 45, 3, 0], [1, "Halle Maki-Waller", 3, 8, 26, 12, 1, 0]],
          rushing: [[28, "Kate Holst", 4, 24, 10, 0], [19, "Adalyn Lehman", 3, 17, 11, 0]],
          receiving: [[2, "Sam Schaeffer", 3, 59, 45, 1], [12, "Amanda Giesen", 2, 53, 40, 2], [3, "Anna Odisho", 1, 23, 23, 0], [26, "Adeline Lund", 1, 13, 13, 0], [23, "Anna Mutch", 1, 12, 12, 1], [32, "Mia Schmoll", 1, 9, 9, 0]],
          defense: [[21, "Mia Brunelli", 3.5, 0, 0, 0], [24, "Gabrielle Winstead", 3, 0, 0, 0], [15, "Ann Moss", 2.5, 0, 0, 0], [13, "Tessa Pagel", 2, 0, 0, 0], [31, "Cassie Santelman", 2, 0, 0, 0], [9, "Emma Balsley", 1.5, 0, 0, 0], [6, "Kay Hein", 1, 0, 0, 0], [12, "Amanda Giesen", 1, 0, 0, 0], [34, "Jayla Stauffer", 1, 0, 0, 0], [35, "Kati Brillhart", 1, 0, 0, 0], [30, "Lindsey Redepenning", 0.5, 0, 0, 0]],
          punting: []
        },
        bet: {
          passing: [[5, "Ashlee Mortenson", 12, 17, 210, 45, 4, 0]],
          rushing: [[34, "Kenzie Lundeen", 5, 24, 14, 0], [5, "Ashlee Mortenson", 4, 18, 16, 0], [4, "Maddie Tinkle", 2, 14, 7, 0], [33, "Alaina Bonaquist", 1, 12, 12, 1], [19, "Sophie Osmundson", 1, 0, 0, 0], [31, "Cadee Becker", 1, 0, 0, 0]],
          receiving: [[33, "Alaina Bonaquist", 6, 136, 45, 3], [34, "Kenzie Lundeen", 4, 58, 28, 0], [35, "Elsie Broersma", 1, 15, 15, 1], [4, "Maddie Tinkle", 1, 1, 1, 0]],
          defense: [[14, "Cada Scott", 4, 0, 0, 0], [13, "Jenna Sprik", 3.5, 0, 0, 2], [21, "Hannah Baas", 3, 0, 0, 0], [6, "Mild Du", 1.5, 0, 0, 0]],
          punting: [[5, "Ashlee Mortenson", 1, 31, 31]]
        }
      },
      participants: {
        stout: STOUT,
        bet: [[2,"Libby Thibodeau"],[3,"Emily Hagen"],[4,"Maddie Tinkle"],[5,"Ashlee Mortenson"],[6,"Mild Du"],[7,"Sophie Meyer"],[9,"Clara Larson"],[11,"MJ Crenshaw"],[12,"Cayla Paumen"],[13,"Jenna Sprik"],[14,"Cada Scott"],[19,"Sophie Osmundson"],[20,"Abby Bogott"],[21,"Hannah Baas"],[22,"Dahlia Sandberg"],[23,"Carli Bauman"],[31,"Cadee Becker"],[33,"Alaina Bonaquist"],[34,"Kenzie Lundeen"],[35,"Elsie Broersma"],[36,"Taylor Hanson"]]
      }
    },

    /* ---------- UW-Stout vs Augustana, 12:45 PM ---------- */
    "2025-04-12-stout-augs": {
      season: 2025, label: "Jamboree 2", date: "2025-04-12", time: "12:45 PM", where: "Williams Stadium, Menomonie, Wis.",
      t1: "stout", t2: "augs", s1: 36, s2: 32,
      periods: { labels: ["1", "2"], t1: [14, 22], t2: [7, 25] },
      team: [
        ["Total Offense (yds)", "288", "338"], ["Offensive Plays", "25", "30"], ["Passing Yards", "204", "229"],
        ["Completions-Attempts", "9-16", "10-23"], ["Rushing Yards", "84", "109"], ["Rushing Attempts", "9", "7"],
        ["First Downs", "8", "9"], ["Penalties-Yards", "1-0", "0-0"], ["Punts-Yards", "2-87", "2-48"], ["Interceptions Thrown", "0", "0"]
      ],
      players: {
        stout: {
          passing: [[11, "Allison Letcher", 6, 9, 133, 37, 2, 0], [1, "Halle Maki-Waller", 3, 7, 71, 47, 1, 0]],
          rushing: [[28, "Kate Holst", 1, 7, 7, 0], [19, "Adalyn Lehman", 6, 68, 29, 2], [3, "Anna Odisho", 2, 9, 6, 0]],
          receiving: [[10, "Mackenzie Bautch", 1, 1, 1, 1], [23, "Anna Mutch", 4, 118, 47, 2], [25, "Angelina Luedtke", 1, 37, 37, 0], [26, "Adeline Lund", 1, 7, 7, 0], [3, "Anna Odisho", 1, 18, 18, 0], [2, "Sam Schaeffer", 1, 23, 23, 0]],
          defense: [[12, "Amanda Giesen", 5, 0, 0, 1], [11, "Allison Letcher", 1, 0, 0, 0], [30, "Lindsey Redepenning", 2, 0, 0, 0], [21, "Mia Brunelli", 1, 0, 0, 0], [32, "Mia Schmoll", 2, 0, 0, 0]],
          punting: [[24, "Gabrielle Winstead", 2, 87, 47]]
        },
        augs: {
          passing: [[1, "Brooklyn Strum", 10, 23, 229, 55, 5, 0]],
          rushing: [[23, "Haylee Erickson", 3, 51, 44, 0], [1, "Brooklyn Strum", 4, 58, 19, 0]],
          receiving: [[23, "Haylee Erickson", 3, 86, 55, 2], [3, "Avery Heinz", 6, 135, 33, 3], [19, "Gabrielle Rebelein", 0, 0, 0, 0], [22, "Olivia Klumper", 0, 0, 0, 0], [17, "Mattie Duffy", 1, 8, 8, 0]],
          defense: [[10, "Emma Knott", 3, 0, 0, 0], [13, "Jaden Matkins", 2, 0, 0, 1], [3, "Avery Heinz", 1, 0, 0, 0], [19, "Gabrielle Rebelein", 1, 0, 0, 0], [24, "Boyi Lual", 3, 0, 0, 0]],
          punting: [[6, "Mia Fank", 1, 42, 42], [5, "Lucianna Posso", 1, 6, 6]]
        }
      },
      participants: {
        stout: STOUT,
        augs: [[1,"Brooklyn Strum"],[2,"Bailey Vitek"],[3,"Avery Heinz"],[4,"Anabel Hilstrom"],[5,"Lucianna Posso"],[6,"Mia Fank"],[9,"Georgia Noble"],[10,"Emma Knott"],[11,"Simone De La cruz Gonzalez"],[12,"Sydney Allen"],[13,"Jaden Matkins"],[15,"Taylen Jorgenson"],[16,"Maddy Van Keulen"],[17,"Mattie Duffy"],[18,"Kayl Johnson"],[19,"Gabrielle Rebelein"],[20,"May Moe Thu Han"],[22,"Olivia Klumper"],[23,"Haylee Erickson"],[24,"Boyi Lual"]]
      }
    },

    /* ---------- UW-Stout vs Concordia (Minn.), 2:15 PM ---------- */
    "2025-04-12-stout-con": {
      season: 2025, label: "Jamboree 2", date: "2025-04-12", time: "2:15 PM", where: "Williams Stadium, Menomonie, Wis.",
      t1: "stout", t2: "con", s1: 6, s2: 14,
      periods: { labels: ["1", "2"], t1: [0, 6], t2: [8, 6] },
      team: [
        ["Total Offense (yds)", "248", "155"], ["Offensive Plays", "40", "27"], ["Passing Yards", "215", "44"],
        ["Completions-Attempts", "17-34", "5-16"], ["Rushing Yards", "33", "111"], ["Rushing Attempts", "6", "11"],
        ["First Downs", "9", "5"], ["Penalties-Yards", "2-5", "1-6"], ["Punts-Yards", "3-108", "4-174"], ["Interceptions Thrown", "2", "2"]
      ],
      players: {
        stout: {
          passing: [[23, "Anna Mutch", 0, 1, 0, 0, 0, 0], [11, "Allison Letcher", 9, 16, 102, 26, 0, 2], [1, "Halle Maki-Waller", 8, 16, 113, 55, 1, 0], [3, "Anna Odisho", 0, 1, 0, 0, 0, 0]],
          rushing: [[11, "Allison Letcher", 1, 7, 7, 0], [26, "Adeline Lund", 1, 6, 6, 0], [19, "Adalyn Lehman", 3, 16, 11, 0], [3, "Anna Odisho", 1, 4, 4, 0]],
          receiving: [[10, "Mackenzie Bautch", 3, 22, 10, 0], [34, "Jayla Stauffer", 1, 6, 6, 0], [23, "Anna Mutch", 2, 17, 9, 0], [31, "Cassie Santelman", 0, 0, 0, 0], [24, "Gabrielle Winstead", 0, 0, 0, 0], [28, "Kate Holst", 1, 55, 55, 1], [6, "Kay Hein", 0, 0, 0, 0], [26, "Adeline Lund", 1, 17, 17, 0], [9, "Emma Balsley", 1, 9, 9, 0], [19, "Adalyn Lehman", 1, 8, 8, 0], [3, "Anna Odisho", 2, 10, 7, 0], [2, "Sam Schaeffer", 5, 71, 26, 0]],
          defense: [[34, "Jayla Stauffer", 1, 0, 0, 0], [23, "Anna Mutch", 1, 0, 0, 0], [12, "Amanda Giesen", 1, 0, 1, 0], [25, "Angelina Luedtke", 2, 0, 0, 0], [31, "Cassie Santelman", 1, 0, 0, 0], [30, "Lindsey Redepenning", 2, 0, 0, 2], [21, "Mia Brunelli", 2, 0, 1, 0], [35, "Kati Brillhart", 1, 0, 0, 0], [32, "Mia Schmoll", 1, 0, 0, 0], [9, "Emma Balsley", 1, 0, 0, 0], [19, "Adalyn Lehman", 1, 0, 0, 0]],
          punting: [[25, "Angelina Luedtke", 1, 33, 33], [9, "Emma Balsley", 1, 43, 43], [3, "Anna Odisho", 1, 32, 32]]
        },
        con: {
          passing: [[1, "Ashlyn Thompson", 4, 15, 42, 15, 1, 2], [18, "Jordyn Kahler", 1, 1, 2, 2, 0, 0]],
          rushing: [[19, "Emma Sheflo", 5, 66, 55, 1], [1, "Ashlyn Thompson", 2, 25, 25, 0], [18, "Jordyn Kahler", 3, 22, 12, 0], [10, "Bailey Quern", 1, -2, 0, 0]],
          receiving: [[19, "Emma Sheflo", 2, 9, 7, 1], [18, "Jordyn Kahler", 3, 35, 15, 0], [14, "Cailey Schlosser", 0, 0, 0, 0], [10, "Bailey Quern", 0, 0, 0, 0], [6, "Mia Rodriguez", 0, 0, 0, 0]],
          defense: [[19, "Emma Sheflo", 3, 0, 0, 0], [22, "Ella Thorvilson", 10, 0, 0, 2], [14, "Cailey Schlosser", 1, 0, 0, 0], [3, "Maggie Baker", 2, 0, 0, 1], [24, "Darby Hannan", 1, 0, 2, 0], [4, "Ava Sylvester", 1, 0, 0, 2], [7, "Emily Larsen", 3, 0, 0, 0]],
          punting: [[7, "Emily Larsen", 2, 81, 50], [6, "Mia Rodriguez", 1, 46, 46], [8, "Anna Hartung", 1, 47, 47]]
        }
      },
      participants: {
        stout: STOUT,
        con: [[1,"Ashlyn Thompson"],[3,"Maggie Baker"],[4,"Ava Sylvester"],[5,"Katelynn Marquardt"],[6,"Mia Rodriguez"],[7,"Emily Larsen"],[8,"Anna Hartung"],[9,"Jennifer Kubwimana"],[10,"Bailey Quern"],[11,"Brianna Kelly"],[14,"Cailey Schlosser"],[15,"Akeelah Christian"],[18,"Jordyn Kahler"],[19,"Emma Sheflo"],[22,"Ella Thorvilson"],[23,"Casper Miller"],[24,"Darby Hannan"],[30,"Makaela Zierden"]]
      }
    },

    /* ---------- UW-Stout vs Augsburg, 3:45 PM ---------- */
    "2025-04-12-stout-aug": {
      season: 2025, label: "Jamboree 2", date: "2025-04-12", time: "3:45 PM", where: "Williams Stadium, Menomonie, Wis.",
      t1: "stout", t2: "aug", s1: 33, s2: 8,
      periods: { labels: ["1", "2"], t1: [21, 12], t2: [0, 8] },
      team: [
        ["Total Offense (yds)", "167", "157"], ["Offensive Plays", "23", "36"], ["Passing Yards", "173", "79"],
        ["Completions-Attempts", "12-20", "8-26"], ["Rushing Yards", "-6", "78"], ["Rushing Attempts", "3", "10"],
        ["First Downs", "7", "9"], ["Penalties-Yards", "2-1", "2-2"], ["Punts-Yards", "0-0", "0-0"], ["Interceptions Thrown", "0", "3"]
      ],
      players: {
        stout: {
          passing: [[23, "Anna Mutch", 0, 1, 0, 0, 0, 0], [11, "Allison Letcher", 10, 15, 156, 36, 5, 0], [1, "Halle Maki-Waller", 2, 4, 17, 15, 0, 0]],
          rushing: [[11, "Allison Letcher", 1, -15, 0, 0], [1, "Halle Maki-Waller", 1, 10, 10, 0], [19, "Adalyn Lehman", 1, -1, 0, 0]],
          receiving: [[10, "Mackenzie Bautch", 0, 0, 0, 0], [23, "Anna Mutch", 1, 21, 21, 1], [25, "Angelina Luedtke", 1, 18, 18, 0], [31, "Cassie Santelman", 1, 15, 15, 0], [28, "Kate Holst", 0, 0, 0, 0], [19, "Adalyn Lehman", 3, 40, 23, 1], [3, "Anna Odisho", 1, 9, 9, 1], [2, "Sam Schaeffer", 5, 88, 36, 2]],
          defense: [[10, "Mackenzie Bautch", 0, 0, 1, 0], [12, "Amanda Giesen", 1, 0, 2, 0], [25, "Angelina Luedtke", 0, 0, 0, 1], [30, "Lindsey Redepenning", 2, 0, 0, 0], [24, "Gabrielle Winstead", 2, 0, 0, 0], [21, "Mia Brunelli", 3, 0, 0, 0], [35, "Kati Brillhart", 1, 0, 0, 1], [32, "Mia Schmoll", 4, 0, 0, 1], [15, "Ann Moss", 1, 0, 0, 0], [9, "Emma Balsley", 1, 0, 0, 1]],
          punting: []
        },
        aug: {
          passing: [[14, "Claire Smothers", 2, 4, 25, 18, 0, 1], [30, "Kayla Simonson", 2, 13, 30, 28, 1, 2], [5, "Cassie Thorvig", 4, 9, 24, 11, 0, 0]],
          rushing: [[14, "Claire Smothers", 1, -1, 0, 0], [30, "Kayla Simonson", 1, 5, 5, 0], [13, "Avery Rich", 7, 67, 20, 0], [5, "Cassie Thorvig", 1, 7, 7, 0]],
          receiving: [[14, "Claire Smothers", 3, 19, 11, 1], [30, "Kayla Simonson", 1, 7, 7, 0], [13, "Avery Rich", 2, 22, 18, 0], [5, "Cassie Thorvig", 1, 28, 28, 0], [17, "Maddie Horn", 1, 3, 3, 0]],
          defense: [[10, "Phoebe Alva Rosa", 1, 0, 0, 1], [9, "Amalia Lee", 1, 0, 0, 0], [20, "Evelyn Perkins", 1, 0, 0, 0], [14, "Claire Smothers", 1, 0, 0, 0], [30, "Kayla Simonson", 1, 0, 0, 0], [25, "Jada Stanford", 1, 0, 0, 0], [7, "Clara Fesemyer", 1, 0, 0, 0], [24, "Piper Jarombek", 1, 0, 0, 0], [11, "Jayla Ponce", 4, 1, 0, 2], [12, "Laura Chavez", 1, 0, 0, 0]],
          punting: []
        }
      },
      participants: {
        stout: STOUT,
        aug: [[3,"Lali Harris"],[5,"Cassie Thorvig"],[7,"Clara Fesemyer"],[8,"Michelle Kulah"],[9,"Amalia Lee"],[10,"Phoebe Alva Rosa"],[11,"Jayla Ponce"],[12,"Laura Chavez"],[13,"Avery Rich"],[14,"Claire Smothers"],[15,"Saylor Gallagher"],[17,"Maddie Horn"],[18,"Renelle Chesson"],[20,"Evelyn Perkins"],[24,"Piper Jarombek"],[25,"Jada Stanford"],[30,"Kayla Simonson"],[40,"Elizabeth Timothy"],[44,"Noemi Richardson"]]
      }
    }
  };

  /* Link the four games to their box scores. */
  var wk = (M.archive[2025] || {}).weeks || [];
  wk.forEach(function (w) {
    w.games.forEach(function (g) {
      var id = w.date + "-" + g.t1 + "-" + g.t2;
      if (M.boxscores[id] && w.label === "Jamboree 2") g.id = id;
    });
  });
})();
