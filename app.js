// =============================================
// GOAT Lab Football — app.js
// Soccer / Association Football version
// =============================================

// ===== ATTRIBUTES =====
const attributes = [
  { key: "pace",        label: "Pace",        short: "PAC", body: "Speed" },
  { key: "shooting",    label: "Shooting",    short: "SHT", body: "Right foot" },
  { key: "passing",     label: "Passing",     short: "PAS", body: "Vision" },
  { key: "dribbling",   label: "Dribbling",   short: "DRB", body: "Touch" },
  { key: "defending",   label: "Defending",   short: "DEF", body: "Tackle" },
  { key: "physicality", label: "Physicality", short: "PHY", body: "Strength" },
  { key: "heading",     label: "Heading",     short: "HED", body: "Aerial" },
  { key: "vision",      label: "Vision",      short: "VIS", body: "Mind" },
  { key: "mentality",   label: "Mentality",   short: "MNT", body: "Heart" },
];

// ===== PLAYER HELPER =====
function player(name, number, ratings) {
  return { name, number, ratings };
}

// ===== CLUB-ERA ROSTERS =====
const teamEras = [
  // ─────────────────────────────────────────────────────────────
  // REAL MADRID
  // ─────────────────────────────────────────────────────────────
  {
    era: "2000s",
    team: "Real Madrid",
    note: "The Galácticos era — the most star-studded squad ever assembled.",
    players: [
      player("Zinedine Zidane",   5,  { pace: 74, shooting: 87, passing: 95, dribbling: 96, defending: 60, physicality: 78, heading: 88, vision: 99, mentality: 94 }),
      player("Ronaldo Nazário",   9,  { pace: 98, shooting: 100, passing: 78, dribbling: 99, defending: 38, physicality: 82, heading: 78, vision: 88, mentality: 94 }),
      player("Luís Figo",         10, { pace: 82, shooting: 84, passing: 90, dribbling: 94, defending: 62, physicality: 76, heading: 75, vision: 92, mentality: 88 }),
      player("Roberto Carlos",    3,  { pace: 90, shooting: 80, passing: 82, dribbling: 80, defending: 82, physicality: 82, heading: 66, vision: 80, mentality: 84 }),
      player("Raúl",              7,  { pace: 76, shooting: 88, passing: 80, dribbling: 82, defending: 52, physicality: 72, heading: 80, vision: 86, mentality: 96 }),
      player("David Beckham",     23, { pace: 74, shooting: 82, passing: 96, dribbling: 80, defending: 66, physicality: 72, heading: 74, vision: 94, mentality: 90 }),
      player("Michael Owen",      11, { pace: 96, shooting: 90, passing: 72, dribbling: 80, defending: 42, physicality: 68, heading: 74, vision: 76, mentality: 88 }),
      player("Iker Casillas",     1,  { pace: 62, shooting: 20, passing: 62, dribbling: 30, defending: 94, physicality: 76, heading: 84, vision: 88, mentality: 96 }),
      player("Fernando Hierro",   6,  { pace: 60, shooting: 78, passing: 78, dribbling: 62, defending: 90, physicality: 88, heading: 90, vision: 78, mentality: 92 }),
      player("Michel Salgado",    2,  { pace: 82, shooting: 62, passing: 72, dribbling: 72, defending: 82, physicality: 78, heading: 72, vision: 70, mentality: 80 }),
      player("Ivan Helguera",     15, { pace: 66, shooting: 66, passing: 72, dribbling: 60, defending: 84, physicality: 86, heading: 86, vision: 70, mentality: 82 }),
      player("Guti",              14, { pace: 72, shooting: 76, passing: 88, dribbling: 84, defending: 52, physicality: 62, heading: 64, vision: 90, mentality: 78 }),
      player("Santiago Solari",   20, { pace: 82, shooting: 74, passing: 74, dribbling: 82, defending: 60, physicality: 70, heading: 66, vision: 72, mentality: 76 }),
      player("Steve McManaman",   8,  { pace: 84, shooting: 72, passing: 76, dribbling: 84, defending: 56, physicality: 66, heading: 62, vision: 76, mentality: 76 }),
      player("Ronaldo Morientes", 19, { pace: 72, shooting: 88, passing: 72, dribbling: 76, defending: 42, physicality: 78, heading: 88, vision: 76, mentality: 86 }),
    ],
  },
  {
    era: "2010s",
    team: "Real Madrid",
    note: "Cristiano's Madrid — four Champions Leagues in five years with CR7 at his absolute peak.",
    players: [
      player("Cristiano Ronaldo", 7,  { pace: 96, shooting: 100, passing: 82, dribbling: 96, defending: 54, physicality: 90, heading: 90, vision: 86, mentality: 100 }),
      player("Karim Benzema",     9,  { pace: 78, shooting: 90, passing: 84, dribbling: 86, defending: 50, physicality: 80, heading: 80, vision: 90, mentality: 90 }),
      player("Sergio Ramos",      4,  { pace: 76, shooting: 72, passing: 78, dribbling: 72, defending: 96, physicality: 92, heading: 94, vision: 80, mentality: 98 }),
      player("Luka Modrić",       10, { pace: 76, shooting: 80, passing: 96, dribbling: 92, defending: 74, physicality: 66, heading: 62, vision: 96, mentality: 94 }),
      player("Toni Kroos",        8,  { pace: 60, shooting: 80, passing: 98, dribbling: 80, defending: 68, physicality: 68, heading: 68, vision: 98, mentality: 90 }),
      player("Gareth Bale",       11, { pace: 100, shooting: 88, passing: 78, dribbling: 88, defending: 54, physicality: 80, heading: 82, vision: 78, mentality: 82 }),
      player("Marcelo",           12, { pace: 82, shooting: 72, passing: 84, dribbling: 88, defending: 74, physicality: 74, heading: 66, vision: 80, mentality: 84 }),
      player("Isco",              22, { pace: 72, shooting: 76, passing: 88, dribbling: 92, defending: 52, physicality: 62, heading: 60, vision: 90, mentality: 82 }),
      player("Casemiro",          14, { pace: 66, shooting: 72, passing: 78, dribbling: 70, defending: 92, physicality: 94, heading: 88, vision: 74, mentality: 92 }),
      player("James Rodríguez",   16, { pace: 72, shooting: 84, passing: 92, dribbling: 84, defending: 52, physicality: 64, heading: 68, vision: 92, mentality: 80 }),
      player("Raphaël Varane",    5,  { pace: 84, shooting: 52, passing: 76, dribbling: 66, defending: 92, physicality: 84, heading: 88, vision: 74, mentality: 88 }),
      player("Keylor Navas",      1,  { pace: 66, shooting: 20, passing: 58, dribbling: 28, defending: 92, physicality: 74, heading: 82, vision: 82, mentality: 92 }),
      player("Dani Carvajal",     2,  { pace: 82, shooting: 62, passing: 76, dribbling: 76, defending: 86, physicality: 74, heading: 70, vision: 74, mentality: 86 }),
      player("Álvaro Morata",     9,  { pace: 82, shooting: 80, passing: 68, dribbling: 76, defending: 44, physicality: 80, heading: 86, vision: 72, mentality: 76 }),
      player("Nacho Fernández",   6,  { pace: 74, shooting: 60, passing: 72, dribbling: 66, defending: 84, physicality: 80, heading: 82, vision: 68, mentality: 86 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // BARCELONA
  // ─────────────────────────────────────────────────────────────
  {
    era: "2009s",
    team: "Barcelona",
    note: "Pep Guardiola's Barça — the most dominant club side ever, the tiki-taka machine.",
    players: [
      player("Lionel Messi",      10, { pace: 92, shooting: 98, passing: 94, dribbling: 100, defending: 44, physicality: 68, heading: 72, vision: 100, mentality: 98 }),
      player("Xavi Hernández",    6,  { pace: 66, shooting: 76, passing: 100, dribbling: 88, defending: 72, physicality: 60, heading: 60, vision: 98, mentality: 94 }),
      player("Andrés Iniesta",    8,  { pace: 76, shooting: 80, passing: 92, dribbling: 96, defending: 64, physicality: 62, heading: 58, vision: 96, mentality: 96 }),
      player("Ronaldinho",        10, { pace: 84, shooting: 90, passing: 90, dribbling: 100, defending: 42, physicality: 70, heading: 68, vision: 94, mentality: 86 }),
      player("Samuel Eto'o",      9,  { pace: 96, shooting: 92, passing: 74, dribbling: 88, defending: 46, physicality: 80, heading: 76, vision: 80, mentality: 88 }),
      player("Thierry Henry",     14, { pace: 96, shooting: 92, passing: 78, dribbling: 88, defending: 44, physicality: 72, heading: 76, vision: 84, mentality: 86 }),
      player("Carles Puyol",      5,  { pace: 72, shooting: 50, passing: 70, dribbling: 60, defending: 96, physicality: 92, heading: 92, vision: 74, mentality: 100 }),
      player("Gerard Piqué",      3,  { pace: 76, shooting: 62, passing: 80, dribbling: 72, defending: 92, physicality: 86, heading: 92, vision: 82, mentality: 88 }),
      player("Dani Alves",        2,  { pace: 90, shooting: 72, passing: 84, dribbling: 88, defending: 84, physicality: 74, heading: 68, vision: 82, mentality: 90 }),
      player("Eric Abidal",       22, { pace: 82, shooting: 44, passing: 72, dribbling: 70, defending: 88, physicality: 78, heading: 78, vision: 72, mentality: 86 }),
      player("Victor Valdés",     1,  { pace: 62, shooting: 16, passing: 60, dribbling: 24, defending: 90, physicality: 72, heading: 80, vision: 84, mentality: 88 }),
      player("Seydou Keita",      14, { pace: 80, shooting: 74, passing: 82, dribbling: 82, defending: 72, physicality: 74, heading: 68, vision: 80, mentality: 82 }),
      player("Pedro Rodríguez",   17, { pace: 88, shooting: 82, passing: 74, dribbling: 82, defending: 56, physicality: 68, heading: 70, vision: 76, mentality: 82 }),
      player("Yaya Touré",        24, { pace: 72, shooting: 78, passing: 80, dribbling: 80, defending: 76, physicality: 92, heading: 80, vision: 80, mentality: 86 }),
      player("Ibrahim Affelay",   18, { pace: 82, shooting: 74, passing: 80, dribbling: 84, defending: 52, physicality: 62, heading: 60, vision: 78, mentality: 76 }),
    ],
  },
  {
    era: "2015s",
    team: "Barcelona",
    note: "MSN — the most lethal attacking trio in football history.",
    players: [
      player("Lionel Messi",      10, { pace: 90, shooting: 100, passing: 92, dribbling: 100, defending: 42, physicality: 68, heading: 72, vision: 100, mentality: 98 }),
      player("Neymar",            11, { pace: 96, shooting: 88, passing: 86, dribbling: 98, defending: 38, physicality: 64, heading: 64, vision: 86, mentality: 86 }),
      player("Luis Suárez",       9,  { pace: 86, shooting: 96, passing: 80, dribbling: 88, defending: 44, physicality: 80, heading: 82, vision: 84, mentality: 90 }),
      player("Andrés Iniesta",    8,  { pace: 72, shooting: 76, passing: 94, dribbling: 94, defending: 62, physicality: 60, heading: 56, vision: 96, mentality: 96 }),
      player("Ivan Rakitić",      4,  { pace: 68, shooting: 82, passing: 86, dribbling: 80, defending: 76, physicality: 72, heading: 72, vision: 84, mentality: 88 }),
      player("Sergio Busquets",   5,  { pace: 60, shooting: 62, passing: 90, dribbling: 76, defending: 88, physicality: 72, heading: 72, vision: 94, mentality: 92 }),
      player("Gerard Piqué",      3,  { pace: 74, shooting: 58, passing: 80, dribbling: 70, defending: 94, physicality: 86, heading: 92, vision: 80, mentality: 88 }),
      player("Jordi Alba",        18, { pace: 92, shooting: 62, passing: 80, dribbling: 78, defending: 80, physicality: 68, heading: 60, vision: 76, mentality: 84 }),
      player("Marc-André ter Stegen", 1, { pace: 64, shooting: 18, passing: 74, dribbling: 28, defending: 90, physicality: 74, heading: 82, vision: 88, mentality: 90 }),
      player("Dani Alves",        2,  { pace: 88, shooting: 68, passing: 82, dribbling: 84, defending: 82, physicality: 70, heading: 64, vision: 80, mentality: 88 }),
      player("Jérémy Mathieu",    24, { pace: 64, shooting: 54, passing: 72, dribbling: 62, defending: 86, physicality: 82, heading: 88, vision: 68, mentality: 80 }),
      player("Xavi Hernández",    6,  { pace: 60, shooting: 70, passing: 98, dribbling: 84, defending: 70, physicality: 56, heading: 56, vision: 98, mentality: 92 }),
      player("Pedro Rodríguez",   17, { pace: 86, shooting: 80, passing: 72, dribbling: 80, defending: 54, physicality: 66, heading: 68, vision: 74, mentality: 82 }),
      player("Rafinha",           12, { pace: 82, shooting: 72, passing: 78, dribbling: 82, defending: 52, physicality: 68, heading: 62, vision: 78, mentality: 76 }),
      player("Douglas",           20, { pace: 86, shooting: 58, passing: 70, dribbling: 76, defending: 72, physicality: 66, heading: 58, vision: 68, mentality: 72 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // MANCHESTER UNITED
  // ─────────────────────────────────────────────────────────────
  {
    era: "1999s",
    team: "Man United",
    note: "Fergie's Treble winners — the greatest English club achievement ever.",
    players: [
      player("Roy Keane",         16, { pace: 72, shooting: 72, passing: 80, dribbling: 72, defending: 94, physicality: 92, heading: 80, vision: 84, mentality: 100 }),
      player("Peter Schmeichel",  1,  { pace: 62, shooting: 18, passing: 62, dribbling: 24, defending: 98, physicality: 82, heading: 88, vision: 88, mentality: 96 }),
      player("Andy Cole",         9,  { pace: 92, shooting: 90, passing: 66, dribbling: 82, defending: 38, physicality: 74, heading: 80, vision: 76, mentality: 84 }),
      player("Dwight Yorke",      19, { pace: 86, shooting: 88, passing: 74, dribbling: 82, defending: 40, physicality: 72, heading: 78, vision: 80, mentality: 88 }),
      player("Ole Gunnar Solskjær", 20, { pace: 84, shooting: 90, passing: 68, dribbling: 78, defending: 36, physicality: 62, heading: 70, vision: 78, mentality: 94 }),
      player("Teddy Sheringham",  10, { pace: 66, shooting: 84, passing: 78, dribbling: 72, defending: 44, physicality: 68, heading: 82, vision: 86, mentality: 92 }),
      player("David Beckham",     7,  { pace: 74, shooting: 80, passing: 94, dribbling: 80, defending: 68, physicality: 70, heading: 72, vision: 92, mentality: 90 }),
      player("Ryan Giggs",        11, { pace: 92, shooting: 80, passing: 86, dribbling: 92, defending: 56, physicality: 70, heading: 60, vision: 86, mentality: 92 }),
      player("Jaap Stam",         6,  { pace: 78, shooting: 44, passing: 72, dribbling: 62, defending: 96, physicality: 92, heading: 90, vision: 72, mentality: 90 }),
      player("Ronny Johnsen",     5,  { pace: 76, shooting: 52, passing: 70, dribbling: 62, defending: 86, physicality: 82, heading: 86, vision: 68, mentality: 82 }),
      player("Gary Neville",      2,  { pace: 72, shooting: 54, passing: 72, dribbling: 68, defending: 88, physicality: 76, heading: 72, vision: 74, mentality: 90 }),
      player("Denis Irwin",       3,  { pace: 76, shooting: 68, passing: 76, dribbling: 72, defending: 88, physicality: 72, heading: 68, vision: 76, mentality: 88 }),
      player("Nicky Butt",        8,  { pace: 68, shooting: 68, passing: 76, dribbling: 68, defending: 84, physicality: 84, heading: 72, vision: 72, mentality: 86 }),
      player("Paul Scholes",      18, { pace: 64, shooting: 84, passing: 90, dribbling: 76, defending: 70, physicality: 72, heading: 66, vision: 90, mentality: 90 }),
      player("Jesper Blomqvist",  15, { pace: 88, shooting: 68, passing: 72, dribbling: 82, defending: 52, physicality: 64, heading: 58, vision: 70, mentality: 74 }),
    ],
  },
  {
    era: "2007s",
    team: "Man United",
    note: "Young Ronaldo's Manchester — a Premier League and Champions League double.",
    players: [
      player("Cristiano Ronaldo", 7,  { pace: 96, shooting: 90, passing: 76, dribbling: 96, defending: 44, physicality: 84, heading: 80, vision: 80, mentality: 92 }),
      player("Wayne Rooney",      10, { pace: 82, shooting: 90, passing: 78, dribbling: 84, defending: 50, physicality: 86, heading: 78, vision: 80, mentality: 90 }),
      player("Carlos Tevez",      32, { pace: 84, shooting: 84, passing: 72, dribbling: 88, defending: 56, physicality: 80, heading: 68, vision: 76, mentality: 94 }),
      player("Paul Scholes",      18, { pace: 60, shooting: 86, passing: 94, dribbling: 76, defending: 70, physicality: 70, heading: 64, vision: 92, mentality: 92 }),
      player("Rio Ferdinand",     5,  { pace: 78, shooting: 44, passing: 78, dribbling: 68, defending: 94, physicality: 82, heading: 88, vision: 78, mentality: 90 }),
      player("Nemanja Vidić",     15, { pace: 72, shooting: 50, passing: 68, dribbling: 58, defending: 96, physicality: 94, heading: 96, vision: 70, mentality: 94 }),
      player("Ryan Giggs",        11, { pace: 84, shooting: 76, passing: 88, dribbling: 88, defending: 58, physicality: 68, heading: 58, vision: 88, mentality: 94 }),
      player("Edwin van der Sar", 1,  { pace: 60, shooting: 14, passing: 60, dribbling: 22, defending: 94, physicality: 76, heading: 86, vision: 86, mentality: 94 }),
      player("Patrice Evra",      3,  { pace: 88, shooting: 58, passing: 76, dribbling: 78, defending: 86, physicality: 78, heading: 66, vision: 74, mentality: 90 }),
      player("Michael Carrick",   16, { pace: 58, shooting: 68, passing: 88, dribbling: 72, defending: 74, physicality: 68, heading: 68, vision: 88, mentality: 86 }),
      player("Owen Hargreaves",   4,  { pace: 76, shooting: 68, passing: 76, dribbling: 70, defending: 88, physicality: 80, heading: 72, vision: 76, mentality: 84 }),
      player("Louis Saha",        9,  { pace: 88, shooting: 82, passing: 64, dribbling: 80, defending: 38, physicality: 72, heading: 76, vision: 70, mentality: 76 }),
      player("Gary Neville",      2,  { pace: 68, shooting: 50, passing: 70, dribbling: 64, defending: 86, physicality: 72, heading: 68, vision: 72, mentality: 90 }),
      player("Anderson",          8,  { pace: 78, shooting: 68, passing: 78, dribbling: 80, defending: 70, physicality: 82, heading: 64, vision: 74, mentality: 76 }),
      player("Ji-sung Park",      13, { pace: 84, shooting: 70, passing: 72, dribbling: 74, defending: 78, physicality: 76, heading: 66, vision: 72, mentality: 90 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // LIVERPOOL
  // ─────────────────────────────────────────────────────────────
  {
    era: "2019s",
    team: "Liverpool",
    note: "Klopp's Reds — Premier League champions, European champions, unstoppable high press.",
    players: [
      player("Mohamed Salah",     11, { pace: 96, shooting: 96, passing: 80, dribbling: 90, defending: 44, physicality: 76, heading: 68, vision: 86, mentality: 90 }),
      player("Sadio Mané",        10, { pace: 96, shooting: 88, passing: 78, dribbling: 92, defending: 48, physicality: 76, heading: 70, vision: 82, mentality: 90 }),
      player("Roberto Firmino",   9,  { pace: 82, shooting: 82, passing: 84, dribbling: 84, defending: 66, physicality: 74, heading: 72, vision: 88, mentality: 90 }),
      player("Virgil van Dijk",   4,  { pace: 80, shooting: 60, passing: 82, dribbling: 72, defending: 98, physicality: 92, heading: 96, vision: 82, mentality: 96 }),
      player("Alisson Becker",    1,  { pace: 64, shooting: 14, passing: 66, dribbling: 26, defending: 94, physicality: 76, heading: 84, vision: 88, mentality: 94 }),
      player("Trent Alexander-Arnold", 66, { pace: 84, shooting: 74, passing: 94, dribbling: 80, defending: 78, physicality: 68, heading: 66, vision: 94, mentality: 84 }),
      player("Andrew Robertson",  26, { pace: 88, shooting: 62, passing: 82, dribbling: 78, defending: 86, physicality: 72, heading: 68, vision: 78, mentality: 90 }),
      player("Jordan Henderson",  14, { pace: 72, shooting: 70, passing: 84, dribbling: 72, defending: 80, physicality: 80, heading: 74, vision: 82, mentality: 94 }),
      player("Georginio Wijnaldum", 5, { pace: 78, shooting: 74, passing: 82, dribbling: 82, defending: 72, physicality: 78, heading: 80, vision: 80, mentality: 88 }),
      player("Fabinho",           3,  { pace: 68, shooting: 66, passing: 82, dribbling: 72, defending: 92, physicality: 84, heading: 84, vision: 80, mentality: 90 }),
      player("Joel Matip",        32, { pace: 72, shooting: 48, passing: 74, dribbling: 64, defending: 88, physicality: 84, heading: 88, vision: 72, mentality: 84 }),
      player("James Milner",      7,  { pace: 72, shooting: 72, passing: 80, dribbling: 70, defending: 76, physicality: 76, heading: 68, vision: 78, mentality: 94 }),
      player("Divock Origi",      27, { pace: 82, shooting: 76, passing: 64, dribbling: 72, defending: 40, physicality: 72, heading: 74, vision: 66, mentality: 82 }),
      player("Alex Oxlade-Chamberlain", 15, { pace: 88, shooting: 76, passing: 76, dribbling: 80, defending: 60, physicality: 74, heading: 64, vision: 74, mentality: 80 }),
      player("Xherdan Shaqiri",   23, { pace: 82, shooting: 80, passing: 78, dribbling: 84, defending: 48, physicality: 72, heading: 64, vision: 78, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // JUVENTUS
  // ─────────────────────────────────────────────────────────────
  {
    era: "2013s",
    team: "Juventus",
    note: "Conte's Juve dominated Serie A — Pirlo, Vidal, Marchisio in the engine room.",
    players: [
      player("Andrea Pirlo",      21, { pace: 54, shooting: 80, passing: 98, dribbling: 78, defending: 70, physicality: 62, heading: 68, vision: 100, mentality: 94 }),
      player("Arturo Vidal",      8,  { pace: 76, shooting: 82, passing: 82, dribbling: 78, defending: 80, physicality: 90, heading: 84, vision: 80, mentality: 96 }),
      player("Giorgio Chiellini", 3,  { pace: 68, shooting: 48, passing: 68, dribbling: 56, defending: 96, physicality: 92, heading: 90, vision: 72, mentality: 98 }),
      player("Leonardo Bonucci",  19, { pace: 68, shooting: 62, passing: 88, dribbling: 72, defending: 94, physicality: 82, heading: 88, vision: 88, mentality: 92 }),
      player("Carlos Tevez",      10, { pace: 82, shooting: 88, passing: 72, dribbling: 88, defending: 54, physicality: 80, heading: 68, vision: 78, mentality: 94 }),
      player("Claudio Marchisio", 8,  { pace: 78, shooting: 78, passing: 86, dribbling: 80, defending: 78, physicality: 74, heading: 72, vision: 84, mentality: 88 }),
      player("Stephan Lichtsteiner", 26, { pace: 82, shooting: 56, passing: 72, dribbling: 70, defending: 84, physicality: 78, heading: 72, vision: 68, mentality: 88 }),
      player("Mirko Vucinic",     9,  { pace: 80, shooting: 82, passing: 70, dribbling: 78, defending: 36, physicality: 72, heading: 78, vision: 74, mentality: 80 }),
      player("Gianluigi Buffon",  1,  { pace: 58, shooting: 14, passing: 60, dribbling: 20, defending: 98, physicality: 80, heading: 88, vision: 92, mentality: 100 }),
      player("Patrice Evra",      33, { pace: 84, shooting: 54, passing: 74, dribbling: 76, defending: 84, physicality: 76, heading: 62, vision: 72, mentality: 90 }),
      player("Fernando Llorente", 18, { pace: 64, shooting: 82, passing: 60, dribbling: 58, defending: 46, physicality: 86, heading: 94, vision: 66, mentality: 82 }),
      player("Simone Padoin",     15, { pace: 74, shooting: 60, passing: 70, dribbling: 64, defending: 78, physicality: 74, heading: 68, vision: 66, mentality: 80 }),
      player("Andrea Barzagli",   15, { pace: 66, shooting: 44, passing: 70, dribbling: 58, defending: 92, physicality: 82, heading: 86, vision: 70, mentality: 88 }),
      player("Emanuele Giaccherini", 7, { pace: 80, shooting: 68, passing: 74, dribbling: 76, defending: 56, physicality: 68, heading: 64, vision: 70, mentality: 76 }),
      player("Mauricio Isla",     4,  { pace: 84, shooting: 58, passing: 70, dribbling: 72, defending: 80, physicality: 74, heading: 66, vision: 66, mentality: 76 }),
    ],
  },
  {
    era: "2018s",
    team: "Juventus",
    note: "CR7's Juventus era — Ronaldo's Italian adventure with a world-class squad.",
    players: [
      player("Cristiano Ronaldo", 7,  { pace: 90, shooting: 98, passing: 78, dribbling: 90, defending: 50, physicality: 88, heading: 90, vision: 84, mentality: 100 }),
      player("Paulo Dybala",      10, { pace: 80, shooting: 90, passing: 84, dribbling: 92, defending: 36, physicality: 64, heading: 68, vision: 86, mentality: 82 }),
      player("Giorgio Chiellini", 3,  { pace: 62, shooting: 44, passing: 66, dribbling: 52, defending: 96, physicality: 90, heading: 90, vision: 70, mentality: 98 }),
      player("Leonardo Bonucci",  19, { pace: 62, shooting: 58, passing: 86, dribbling: 68, defending: 92, physicality: 80, heading: 88, vision: 86, mentality: 90 }),
      player("Miralem Pjanić",    5,  { pace: 66, shooting: 78, passing: 92, dribbling: 80, defending: 66, physicality: 64, heading: 64, vision: 90, mentality: 84 }),
      player("Gianluigi Buffon",  1,  { pace: 54, shooting: 12, passing: 58, dribbling: 18, defending: 94, physicality: 76, heading: 86, vision: 90, mentality: 100 }),
      player("Alex Sandro",       12, { pace: 84, shooting: 60, passing: 78, dribbling: 78, defending: 82, physicality: 74, heading: 64, vision: 74, mentality: 84 }),
      player("Juan Cuadrado",     11, { pace: 92, shooting: 74, passing: 78, dribbling: 88, defending: 60, physicality: 64, heading: 62, vision: 74, mentality: 80 }),
      player("Wojciech Szczęsny", 1,  { pace: 62, shooting: 14, passing: 62, dribbling: 24, defending: 90, physicality: 74, heading: 82, vision: 86, mentality: 88 }),
      player("Rodrigo Bentancur", 30, { pace: 74, shooting: 68, passing: 80, dribbling: 78, defending: 78, physicality: 76, heading: 72, vision: 78, mentality: 80 }),
      player("Blaise Matuidi",    14, { pace: 78, shooting: 66, passing: 76, dribbling: 72, defending: 82, physicality: 82, heading: 76, vision: 72, mentality: 90 }),
      player("Douglas Costa",     11, { pace: 96, shooting: 72, passing: 76, dribbling: 90, defending: 42, physicality: 58, heading: 52, vision: 76, mentality: 74 }),
      player("Mario Mandžukić",   17, { pace: 74, shooting: 82, passing: 64, dribbling: 70, defending: 52, physicality: 84, heading: 90, vision: 68, mentality: 90 }),
      player("Daniele Rugani",    24, { pace: 66, shooting: 44, passing: 68, dribbling: 58, defending: 86, physicality: 78, heading: 84, vision: 66, mentality: 80 }),
      player("Federico Bernardeschi", 33, { pace: 80, shooting: 74, passing: 76, dribbling: 82, defending: 48, physicality: 68, heading: 62, vision: 74, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // BRAZIL NATIONAL TEAM
  // ─────────────────────────────────────────────────────────────
  {
    era: "1970s",
    team: "Brazil",
    note: "The 1970 World Cup squad — the most beautiful team to ever play football.",
    players: [
      player("Pelé",              10, { pace: 86, shooting: 100, passing: 88, dribbling: 96, defending: 50, physicality: 78, heading: 88, vision: 96, mentality: 100 }),
      player("Jairzinho",         7,  { pace: 94, shooting: 92, passing: 74, dribbling: 90, defending: 48, physicality: 78, heading: 72, vision: 78, mentality: 88 }),
      player("Rivellino",         11, { pace: 74, shooting: 88, passing: 90, dribbling: 92, defending: 52, physicality: 70, heading: 70, vision: 88, mentality: 86 }),
      player("Tostão",            9,  { pace: 76, shooting: 88, passing: 86, dribbling: 88, defending: 46, physicality: 68, heading: 76, vision: 90, mentality: 88 }),
      player("Gérson",            8,  { pace: 64, shooting: 78, passing: 94, dribbling: 80, defending: 68, physicality: 66, heading: 66, vision: 94, mentality: 88 }),
      player("Carlos Alberto",    2,  { pace: 82, shooting: 76, passing: 78, dribbling: 76, defending: 84, physicality: 78, heading: 72, vision: 76, mentality: 86 }),
      player("Félix",             1,  { pace: 60, shooting: 14, passing: 58, dribbling: 22, defending: 84, physicality: 68, heading: 78, vision: 76, mentality: 80 }),
      player("Wilson Piazza",     5,  { pace: 66, shooting: 52, passing: 72, dribbling: 62, defending: 84, physicality: 78, heading: 80, vision: 70, mentality: 82 }),
      player("Clodoaldo",         4,  { pace: 70, shooting: 66, passing: 80, dribbling: 78, defending: 80, physicality: 72, heading: 70, vision: 78, mentality: 82 }),
      player("Brito",             6,  { pace: 68, shooting: 46, passing: 66, dribbling: 58, defending: 86, physicality: 80, heading: 86, vision: 66, mentality: 82 }),
      player("Everaldo",          3,  { pace: 80, shooting: 56, passing: 68, dribbling: 70, defending: 80, physicality: 72, heading: 64, vision: 68, mentality: 78 }),
      player("Paulo César",       14, { pace: 86, shooting: 76, passing: 72, dribbling: 82, defending: 46, physicality: 68, heading: 62, vision: 74, mentality: 78 }),
      player("Edu",               18, { pace: 76, shooting: 76, passing: 74, dribbling: 78, defending: 48, physicality: 68, heading: 66, vision: 72, mentality: 78 }),
      player("Dadá Maravilha",    17, { pace: 80, shooting: 82, passing: 62, dribbling: 72, defending: 42, physicality: 74, heading: 80, vision: 66, mentality: 80 }),
      player("Marco Antônio",     15, { pace: 78, shooting: 68, passing: 74, dribbling: 76, defending: 56, physicality: 68, heading: 62, vision: 72, mentality: 76 }),
    ],
  },
  {
    era: "2002s",
    team: "Brazil",
    note: "5-time world champions — Ronaldo Nazário, Ronaldinho, and Rivaldo at the peak.",
    players: [
      player("Ronaldo Nazário",   9,  { pace: 94, shooting: 100, passing: 76, dribbling: 98, defending: 36, physicality: 80, heading: 80, vision: 86, mentality: 94 }),
      player("Ronaldinho",        10, { pace: 86, shooting: 84, passing: 86, dribbling: 100, defending: 42, physicality: 66, heading: 64, vision: 92, mentality: 86 }),
      player("Rivaldo",           11, { pace: 80, shooting: 92, passing: 84, dribbling: 90, defending: 42, physicality: 66, heading: 80, vision: 88, mentality: 90 }),
      player("Roberto Carlos",    6,  { pace: 90, shooting: 82, passing: 80, dribbling: 80, defending: 82, physicality: 80, heading: 64, vision: 78, mentality: 86 }),
      player("Cafu",              2,  { pace: 88, shooting: 64, passing: 78, dribbling: 76, defending: 84, physicality: 76, heading: 68, vision: 74, mentality: 90 }),
      player("Lucio",             3,  { pace: 78, shooting: 52, passing: 72, dribbling: 64, defending: 90, physicality: 86, heading: 88, vision: 70, mentality: 88 }),
      player("Roque Júnior",      5,  { pace: 72, shooting: 46, passing: 68, dribbling: 60, defending: 86, physicality: 82, heading: 86, vision: 66, mentality: 82 }),
      player("Gilberto Silva",    16, { pace: 68, shooting: 62, passing: 76, dribbling: 66, defending: 90, physicality: 82, heading: 76, vision: 76, mentality: 88 }),
      player("Kléberson",         19, { pace: 74, shooting: 66, passing: 78, dribbling: 72, defending: 74, physicality: 70, heading: 64, vision: 74, mentality: 78 }),
      player("Marcos",            1,  { pace: 58, shooting: 12, passing: 56, dribbling: 20, defending: 88, physicality: 70, heading: 78, vision: 78, mentality: 88 }),
      player("Edmilson",          17, { pace: 72, shooting: 58, passing: 74, dribbling: 66, defending: 84, physicality: 76, heading: 78, vision: 70, mentality: 80 }),
      player("Denílson",          7,  { pace: 90, shooting: 70, passing: 72, dribbling: 92, defending: 40, physicality: 62, heading: 56, vision: 74, mentality: 72 }),
      player("Edílson",           11, { pace: 88, shooting: 76, passing: 68, dribbling: 84, defending: 40, physicality: 68, heading: 62, vision: 70, mentality: 74 }),
      player("Juninho Pernambucano", 8, { pace: 66, shooting: 86, passing: 84, dribbling: 72, defending: 62, physicality: 66, heading: 62, vision: 82, mentality: 82 }),
      player("Vampeta",           18, { pace: 66, shooting: 64, passing: 74, dribbling: 66, defending: 80, physicality: 76, heading: 68, vision: 72, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // ARGENTINA NATIONAL TEAM
  // ─────────────────────────────────────────────────────────────
  {
    era: "1986s",
    team: "Argentina",
    note: "Maradona's 1986 World Cup side — one man carrying a nation to glory.",
    players: [
      player("Diego Maradona",    10, { pace: 86, shooting: 90, passing: 90, dribbling: 100, defending: 48, physicality: 72, heading: 72, vision: 98, mentality: 100 }),
      player("Jorge Valdano",     11, { pace: 80, shooting: 82, passing: 74, dribbling: 78, defending: 44, physicality: 72, heading: 78, vision: 78, mentality: 84 }),
      player("Oscar Ruggeri",     6,  { pace: 70, shooting: 52, passing: 66, dribbling: 58, defending: 90, physicality: 86, heading: 90, vision: 68, mentality: 90 }),
      player("José Luis Brown",   5,  { pace: 68, shooting: 50, passing: 68, dribbling: 60, defending: 86, physicality: 80, heading: 88, vision: 68, mentality: 88 }),
      player("Jorge Burruchaga",  7,  { pace: 82, shooting: 80, passing: 82, dribbling: 80, defending: 52, physicality: 66, heading: 68, vision: 80, mentality: 86 }),
      player("Héctor Enrique",    16, { pace: 70, shooting: 68, passing: 76, dribbling: 72, defending: 70, physicality: 72, heading: 68, vision: 74, mentality: 80 }),
      player("Nery Pumpido",      1,  { pace: 58, shooting: 12, passing: 56, dribbling: 18, defending: 88, physicality: 70, heading: 80, vision: 80, mentality: 86 }),
      player("Julio Olarticoechea", 3, { pace: 78, shooting: 54, passing: 70, dribbling: 68, defending: 84, physicality: 74, heading: 70, vision: 68, mentality: 80 }),
      player("Ricardo Giusti",    4,  { pace: 68, shooting: 62, passing: 72, dribbling: 64, defending: 80, physicality: 76, heading: 70, vision: 68, mentality: 82 }),
      player("Sergio Batista",    18, { pace: 66, shooting: 58, passing: 74, dribbling: 68, defending: 76, physicality: 70, heading: 64, vision: 72, mentality: 78 }),
      player("Claudio Borghi",    14, { pace: 72, shooting: 70, passing: 78, dribbling: 76, defending: 54, physicality: 62, heading: 62, vision: 78, mentality: 76 }),
      player("Pedro Pasculli",    17, { pace: 78, shooting: 76, passing: 66, dribbling: 74, defending: 40, physicality: 66, heading: 70, vision: 68, mentality: 76 }),
      player("Daniel Passarella", 9,  { pace: 66, shooting: 74, passing: 72, dribbling: 66, defending: 88, physicality: 82, heading: 90, vision: 74, mentality: 94 }),
      player("Carlos Tapia",      19, { pace: 74, shooting: 66, passing: 72, dribbling: 70, defending: 72, physicality: 72, heading: 66, vision: 68, mentality: 76 }),
      player("Abel Balbo",        20, { pace: 78, shooting: 76, passing: 64, dribbling: 74, defending: 38, physicality: 70, heading: 76, vision: 66, mentality: 78 }),
    ],
  },
  {
    era: "2014s",
    team: "Argentina",
    note: "Messi's 2014 World Cup final squad — so close to glory in Brazil.",
    players: [
      player("Lionel Messi",      10, { pace: 90, shooting: 98, passing: 90, dribbling: 100, defending: 40, physicality: 66, heading: 70, vision: 98, mentality: 96 }),
      player("Ángel Di María",    7,  { pace: 96, shooting: 82, passing: 84, dribbling: 88, defending: 48, physicality: 66, heading: 62, vision: 80, mentality: 80 }),
      player("Gonzalo Higuaín",   9,  { pace: 78, shooting: 88, passing: 68, dribbling: 76, defending: 36, physicality: 76, heading: 84, vision: 72, mentality: 76 }),
      player("Javier Mascherano", 14, { pace: 72, shooting: 58, passing: 76, dribbling: 68, defending: 90, physicality: 78, heading: 74, vision: 76, mentality: 94 }),
      player("Sergio Agüero",     11, { pace: 88, shooting: 92, passing: 72, dribbling: 86, defending: 36, physicality: 76, heading: 74, vision: 78, mentality: 84 }),
      player("Ezequiel Lavezzi",  22, { pace: 90, shooting: 76, passing: 74, dribbling: 86, defending: 44, physicality: 72, heading: 62, vision: 74, mentality: 78 }),
      player("Marcos Rojo",       16, { pace: 78, shooting: 52, passing: 66, dribbling: 62, defending: 84, physicality: 82, heading: 80, vision: 64, mentality: 84 }),
      player("Sergio Romero",     1,  { pace: 58, shooting: 12, passing: 56, dribbling: 18, defending: 86, physicality: 70, heading: 78, vision: 78, mentality: 88 }),
      player("Pablo Zabaleta",    4,  { pace: 82, shooting: 56, passing: 68, dribbling: 68, defending: 86, physicality: 76, heading: 70, vision: 66, mentality: 88 }),
      player("Martín Demichelis", 2,  { pace: 62, shooting: 48, passing: 70, dribbling: 58, defending: 84, physicality: 78, heading: 84, vision: 68, mentality: 82 }),
      player("Ezequiel Garay",    3,  { pace: 72, shooting: 48, passing: 68, dribbling: 60, defending: 86, physicality: 82, heading: 88, vision: 66, mentality: 82 }),
      player("Lucas Biglia",      5,  { pace: 64, shooting: 62, passing: 82, dribbling: 68, defending: 78, physicality: 68, heading: 66, vision: 80, mentality: 82 }),
      player("Rodrigo Palacio",   18, { pace: 82, shooting: 76, passing: 68, dribbling: 80, defending: 40, physicality: 66, heading: 68, vision: 72, mentality: 78 }),
      player("Maximiliano Rodríguez", 17, { pace: 80, shooting: 76, passing: 76, dribbling: 78, defending: 52, physicality: 68, heading: 66, vision: 74, mentality: 78 }),
      player("Fernando Gago",     8,  { pace: 64, shooting: 68, passing: 84, dribbling: 72, defending: 72, physicality: 64, heading: 60, vision: 82, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // AC MILAN
  // ─────────────────────────────────────────────────────────────
  {
    era: "2003s",
    team: "AC Milan",
    note: "Ancelotti's AC Milan — the Maldini-Shevchenko era and back-to-back Champions Leagues.",
    players: [
      player("Paolo Maldini",     3,  { pace: 76, shooting: 56, passing: 80, dribbling: 76, defending: 98, physicality: 84, heading: 84, vision: 86, mentality: 100 }),
      player("Andriy Shevchenko", 7,  { pace: 92, shooting: 96, passing: 72, dribbling: 88, defending: 40, physicality: 78, heading: 86, vision: 82, mentality: 90 }),
      player("Kaká",              22, { pace: 88, shooting: 86, passing: 86, dribbling: 90, defending: 44, physicality: 70, heading: 68, vision: 90, mentality: 88 }),
      player("Alessandro Nesta",  5,  { pace: 74, shooting: 46, passing: 74, dribbling: 66, defending: 96, physicality: 84, heading: 88, vision: 76, mentality: 92 }),
      player("Gennaro Gattuso",   8,  { pace: 72, shooting: 64, passing: 72, dribbling: 68, defending: 90, physicality: 92, heading: 74, vision: 68, mentality: 98 }),
      player("Andrea Pirlo",      21, { pace: 56, shooting: 78, passing: 98, dribbling: 78, defending: 68, physicality: 60, heading: 66, vision: 100, mentality: 92 }),
      player("Clarence Seedorf",  10, { pace: 74, shooting: 82, passing: 86, dribbling: 82, defending: 66, physicality: 76, heading: 70, vision: 86, mentality: 90 }),
      player("Filippo Inzaghi",   9,  { pace: 80, shooting: 90, passing: 60, dribbling: 72, defending: 36, physicality: 66, heading: 82, vision: 76, mentality: 96 }),
      player("Dida",              1,  { pace: 60, shooting: 14, passing: 58, dribbling: 20, defending: 92, physicality: 74, heading: 82, vision: 84, mentality: 88 }),
      player("Cafu",              2,  { pace: 86, shooting: 62, passing: 76, dribbling: 74, defending: 82, physicality: 74, heading: 66, vision: 72, mentality: 90 }),
      player("Alessandro Costacurta", 5, { pace: 64, shooting: 44, passing: 68, dribbling: 58, defending: 88, physicality: 78, heading: 88, vision: 70, mentality: 88 }),
      player("Jon Dahl Tomasson", 11, { pace: 78, shooting: 76, passing: 66, dribbling: 72, defending: 42, physicality: 68, heading: 76, vision: 70, mentality: 78 }),
      player("Manuel Rui Costa",  10, { pace: 62, shooting: 72, passing: 88, dribbling: 80, defending: 46, physicality: 58, heading: 58, vision: 92, mentality: 80 }),
      player("Rivaldo",           10, { pace: 74, shooting: 86, passing: 80, dribbling: 88, defending: 40, physicality: 62, heading: 76, vision: 84, mentality: 86 }),
      player("Zvonimir Boban",    19, { pace: 66, shooting: 72, passing: 82, dribbling: 76, defending: 74, physicality: 74, heading: 72, vision: 82, mentality: 86 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // AJAX / NETHERLANDS
  // ─────────────────────────────────────────────────────────────
  {
    era: "1995s",
    team: "Ajax",
    note: "Louis van Gaal's Ajax — Champions League winners built on pure talent.",
    players: [
      player("Patrick Kluivert",  9,  { pace: 92, shooting: 88, passing: 72, dribbling: 84, defending: 40, physicality: 76, heading: 84, vision: 78, mentality: 82 }),
      player("Marc Overmars",     11, { pace: 98, shooting: 80, passing: 78, dribbling: 92, defending: 50, physicality: 68, heading: 58, vision: 78, mentality: 82 }),
      player("Frank Rijkaard",    5,  { pace: 70, shooting: 72, passing: 82, dribbling: 72, defending: 88, physicality: 88, heading: 82, vision: 82, mentality: 90 }),
      player("Ronald de Boer",    8,  { pace: 76, shooting: 78, passing: 84, dribbling: 80, defending: 62, physicality: 68, heading: 72, vision: 84, mentality: 82 }),
      player("Frank de Boer",     4,  { pace: 74, shooting: 52, passing: 78, dribbling: 68, defending: 88, physicality: 78, heading: 86, vision: 78, mentality: 86 }),
      player("Clarence Seedorf",  10, { pace: 80, shooting: 76, passing: 84, dribbling: 84, defending: 62, physicality: 74, heading: 66, vision: 84, mentality: 86 }),
      player("Jari Litmanen",     10, { pace: 74, shooting: 84, passing: 84, dribbling: 84, defending: 44, physicality: 64, heading: 72, vision: 88, mentality: 88 }),
      player("Finidi George",     7,  { pace: 96, shooting: 76, passing: 70, dribbling: 88, defending: 44, physicality: 66, heading: 62, vision: 72, mentality: 76 }),
      player("Nwankwo Kanu",      25, { pace: 80, shooting: 80, passing: 76, dribbling: 86, defending: 38, physicality: 72, heading: 78, vision: 80, mentality: 80 }),
      player("Edwin van der Sar", 1,  { pace: 62, shooting: 12, passing: 60, dribbling: 22, defending: 90, physicality: 72, heading: 82, vision: 84, mentality: 90 }),
      player("Michael Reiziger",  2,  { pace: 86, shooting: 56, passing: 70, dribbling: 72, defending: 82, physicality: 70, heading: 66, vision: 68, mentality: 82 }),
      player("Danny Blind",       6,  { pace: 64, shooting: 48, passing: 70, dribbling: 60, defending: 86, physicality: 76, heading: 84, vision: 70, mentality: 84 }),
      player("Dani Blind",        15, { pace: 62, shooting: 54, passing: 76, dribbling: 64, defending: 82, physicality: 68, heading: 72, vision: 74, mentality: 80 }),
      player("Shota Arveladze",   17, { pace: 82, shooting: 76, passing: 64, dribbling: 74, defending: 38, physicality: 68, heading: 72, vision: 66, mentality: 74 }),
      player("Winston Bogarde",   3,  { pace: 72, shooting: 44, passing: 64, dribbling: 58, defending: 84, physicality: 82, heading: 80, vision: 60, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // GERMANY / FRANCE
  // ─────────────────────────────────────────────────────────────
  {
    era: "2014s",
    team: "Germany",
    note: "World Cup winners in Brazil — the most complete team in tournament football.",
    players: [
      player("Manuel Neuer",      1,  { pace: 68, shooting: 14, passing: 66, dribbling: 26, defending: 98, physicality: 78, heading: 88, vision: 92, mentality: 96 }),
      player("Thomas Müller",     13, { pace: 80, shooting: 84, passing: 82, dribbling: 76, defending: 54, physicality: 72, heading: 80, vision: 90, mentality: 94 }),
      player("Miroslav Klose",    11, { pace: 80, shooting: 90, passing: 68, dribbling: 72, defending: 38, physicality: 76, heading: 92, vision: 74, mentality: 92 }),
      player("Philipp Lahm",      16, { pace: 82, shooting: 62, passing: 86, dribbling: 82, defending: 90, physicality: 70, heading: 66, vision: 88, mentality: 96 }),
      player("Toni Kroos",        18, { pace: 62, shooting: 82, passing: 98, dribbling: 80, defending: 68, physicality: 66, heading: 66, vision: 98, mentality: 90 }),
      player("Mesut Özil",        8,  { pace: 76, shooting: 78, passing: 92, dribbling: 88, defending: 44, physicality: 56, heading: 58, vision: 96, mentality: 78 }),
      player("Mario Götze",       19, { pace: 78, shooting: 80, passing: 84, dribbling: 88, defending: 46, physicality: 62, heading: 62, vision: 88, mentality: 84 }),
      player("Bastian Schweinsteiger", 7, { pace: 66, shooting: 76, passing: 86, dribbling: 76, defending: 78, physicality: 78, heading: 72, vision: 86, mentality: 96 }),
      player("Per Mertesacker",   17, { pace: 52, shooting: 48, passing: 74, dribbling: 56, defending: 90, physicality: 84, heading: 96, vision: 74, mentality: 90 }),
      player("Jérôme Boateng",    20, { pace: 78, shooting: 52, passing: 76, dribbling: 68, defending: 92, physicality: 82, heading: 86, vision: 74, mentality: 86 }),
      player("Mats Hummels",      5,  { pace: 72, shooting: 54, passing: 82, dribbling: 70, defending: 94, physicality: 82, heading: 94, vision: 80, mentality: 92 }),
      player("Marco Reus",        21, { pace: 92, shooting: 82, passing: 80, dribbling: 88, defending: 44, physicality: 66, heading: 64, vision: 82, mentality: 82 }),
      player("André Schürrle",    9,  { pace: 90, shooting: 80, passing: 74, dribbling: 82, defending: 44, physicality: 72, heading: 70, vision: 74, mentality: 78 }),
      player("Benedikt Höwedes",  4,  { pace: 74, shooting: 48, passing: 68, dribbling: 60, defending: 86, physicality: 80, heading: 82, vision: 64, mentality: 84 }),
      player("Lukas Podolski",    10, { pace: 78, shooting: 84, passing: 72, dribbling: 76, defending: 40, physicality: 70, heading: 70, vision: 72, mentality: 82 }),
    ],
  },
  {
    era: "1998s",
    team: "France",
    note: "Zidane's 1998 World Cup France — Les Bleus at their greatest.",
    players: [
      player("Zinedine Zidane",   10, { pace: 76, shooting: 82, passing: 94, dribbling: 96, defending: 58, physicality: 76, heading: 86, vision: 98, mentality: 96 }),
      player("Thierry Henry",     12, { pace: 96, shooting: 88, passing: 76, dribbling: 86, defending: 42, physicality: 72, heading: 74, vision: 82, mentality: 86 }),
      player("Marcel Desailly",   6,  { pace: 74, shooting: 48, passing: 72, dribbling: 60, defending: 94, physicality: 92, heading: 90, vision: 72, mentality: 94 }),
      player("Laurent Blanc",     5,  { pace: 66, shooting: 56, passing: 76, dribbling: 64, defending: 92, physicality: 80, heading: 90, vision: 76, mentality: 92 }),
      player("Patrick Vieira",    4,  { pace: 80, shooting: 72, passing: 82, dribbling: 76, defending: 90, physicality: 92, heading: 82, vision: 80, mentality: 96 }),
      player("Emmanuel Petit",    17, { pace: 70, shooting: 72, passing: 82, dribbling: 68, defending: 84, physicality: 80, heading: 72, vision: 80, mentality: 88 }),
      player("Didier Deschamps",  11, { pace: 68, shooting: 62, passing: 80, dribbling: 66, defending: 84, physicality: 76, heading: 72, vision: 78, mentality: 98 }),
      player("Lilian Thuram",     15, { pace: 82, shooting: 58, passing: 74, dribbling: 70, defending: 92, physicality: 78, heading: 80, vision: 72, mentality: 92 }),
      player("Fabien Barthez",    1,  { pace: 62, shooting: 12, passing: 60, dribbling: 18, defending: 92, physicality: 70, heading: 82, vision: 86, mentality: 90 }),
      player("Youri Djorkaeff",   18, { pace: 80, shooting: 82, passing: 80, dribbling: 80, defending: 44, physicality: 66, heading: 66, vision: 82, mentality: 82 }),
      player("David Trezeguet",   20, { pace: 86, shooting: 90, passing: 64, dribbling: 78, defending: 34, physicality: 74, heading: 82, vision: 72, mentality: 84 }),
      player("Christophe Dugarry", 9, { pace: 82, shooting: 78, passing: 68, dribbling: 78, defending: 40, physicality: 72, heading: 74, vision: 70, mentality: 78 }),
      player("Bixente Lizarazu",  3,  { pace: 82, shooting: 54, passing: 74, dribbling: 72, defending: 84, physicality: 72, heading: 62, vision: 70, mentality: 86 }),
      player("Frank Leboeuf",     2,  { pace: 64, shooting: 60, passing: 70, dribbling: 60, defending: 84, physicality: 76, heading: 82, vision: 68, mentality: 84 }),
      player("Robert Pires",      7,  { pace: 82, shooting: 80, passing: 80, dribbling: 86, defending: 44, physicality: 62, heading: 60, vision: 84, mentality: 80 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // CHELSEA / MAN CITY (2000s–2020s)
  // ─────────────────────────────────────────────────────────────
  {
    era: "2005s",
    team: "Chelsea",
    note: "Mourinho's Special One era — the most dominant Premier League defence ever built.",
    players: [
      player("Frank Lampard",     8,  { pace: 68, shooting: 90, passing: 86, dribbling: 74, defending: 72, physicality: 78, heading: 78, vision: 90, mentality: 96 }),
      player("John Terry",        26, { pace: 64, shooting: 54, passing: 72, dribbling: 60, defending: 98, physicality: 90, heading: 96, vision: 74, mentality: 98 }),
      player("Didier Drogba",     11, { pace: 80, shooting: 92, passing: 68, dribbling: 80, defending: 40, physicality: 96, heading: 96, vision: 72, mentality: 92 }),
      player("Claude Makélélé",   7,  { pace: 68, shooting: 54, passing: 78, dribbling: 68, defending: 96, physicality: 80, heading: 66, vision: 80, mentality: 96 }),
      player("Joe Cole",          10, { pace: 84, shooting: 76, passing: 80, dribbling: 88, defending: 48, physicality: 64, heading: 60, vision: 78, mentality: 80 }),
      player("Damien Duff",       15, { pace: 92, shooting: 76, passing: 74, dribbling: 90, defending: 44, physicality: 64, heading: 56, vision: 72, mentality: 76 }),
      player("Arjen Robben",      18, { pace: 96, shooting: 86, passing: 76, dribbling: 96, defending: 40, physicality: 62, heading: 58, vision: 78, mentality: 80 }),
      player("William Gallas",    23, { pace: 80, shooting: 52, passing: 72, dribbling: 68, defending: 90, physicality: 80, heading: 84, vision: 70, mentality: 84 }),
      player("Eidur Gudjohnsen",  9,  { pace: 78, shooting: 82, passing: 74, dribbling: 78, defending: 44, physicality: 72, heading: 78, vision: 76, mentality: 80 }),
      player("Petr Čech",         1,  { pace: 60, shooting: 14, passing: 60, dribbling: 20, defending: 94, physicality: 76, heading: 86, vision: 88, mentality: 94 }),
      player("Ricardo Carvalho",  6,  { pace: 72, shooting: 46, passing: 70, dribbling: 60, defending: 92, physicality: 80, heading: 86, vision: 68, mentality: 88 }),
      player("Paulo Ferreira",    20, { pace: 78, shooting: 50, passing: 68, dribbling: 66, defending: 82, physicality: 72, heading: 66, vision: 64, mentality: 80 }),
      player("Geremi",            12, { pace: 80, shooting: 64, passing: 72, dribbling: 70, defending: 78, physicality: 74, heading: 64, vision: 66, mentality: 78 }),
      player("Tiago",             13, { pace: 70, shooting: 70, passing: 78, dribbling: 70, defending: 76, physicality: 72, heading: 66, vision: 76, mentality: 80 }),
      player("Scott Parker",      4,  { pace: 64, shooting: 62, passing: 72, dribbling: 64, defending: 78, physicality: 76, heading: 68, vision: 70, mentality: 84 }),
    ],
  },
  {
    era: "2021s",
    team: "Man City",
    note: "Pep's invincible City — Haaland era, the ultimate modern football machine.",
    players: [
      player("Kevin De Bruyne",   17, { pace: 78, shooting: 88, passing: 98, dribbling: 86, defending: 66, physicality: 76, heading: 70, vision: 100, mentality: 94 }),
      player("Erling Haaland",    9,  { pace: 96, shooting: 100, passing: 66, dribbling: 80, defending: 36, physicality: 92, heading: 90, vision: 76, mentality: 92 }),
      player("Bernardo Silva",    20, { pace: 82, shooting: 80, passing: 88, dribbling: 90, defending: 66, physicality: 66, heading: 62, vision: 88, mentality: 90 }),
      player("Phil Foden",        47, { pace: 84, shooting: 86, passing: 84, dribbling: 90, defending: 54, physicality: 68, heading: 62, vision: 86, mentality: 84 }),
      player("Rúben Dias",        3,  { pace: 74, shooting: 48, passing: 78, dribbling: 66, defending: 96, physicality: 86, heading: 90, vision: 76, mentality: 94 }),
      player("Rodri",             16, { pace: 60, shooting: 72, passing: 90, dribbling: 76, defending: 92, physicality: 82, heading: 84, vision: 90, mentality: 94 }),
      player("Ederson",           31, { pace: 70, shooting: 16, passing: 72, dribbling: 30, defending: 90, physicality: 78, heading: 82, vision: 90, mentality: 90 }),
      player("Jack Grealish",     10, { pace: 82, shooting: 76, passing: 82, dribbling: 90, defending: 48, physicality: 68, heading: 60, vision: 82, mentality: 80 }),
      player("Ilkay Gündoğan",    8,  { pace: 68, shooting: 80, passing: 88, dribbling: 80, defending: 72, physicality: 70, heading: 72, vision: 88, mentality: 90 }),
      player("John Stones",       5,  { pace: 74, shooting: 52, passing: 82, dribbling: 72, defending: 90, physicality: 80, heading: 84, vision: 78, mentality: 88 }),
      player("Kyle Walker",       2,  { pace: 98, shooting: 58, passing: 70, dribbling: 72, defending: 86, physicality: 80, heading: 70, vision: 70, mentality: 86 }),
      player("Joao Cancelo",      7,  { pace: 84, shooting: 66, passing: 84, dribbling: 84, defending: 82, physicality: 70, heading: 62, vision: 82, mentality: 82 }),
      player("Julián Álvarez",    19, { pace: 88, shooting: 86, passing: 74, dribbling: 84, defending: 52, physicality: 74, heading: 76, vision: 76, mentality: 88 }),
      player("Manuel Akanji",     25, { pace: 80, shooting: 46, passing: 76, dribbling: 66, defending: 90, physicality: 84, heading: 88, vision: 72, mentality: 86 }),
      player("Matheus Nunes",     27, { pace: 82, shooting: 68, passing: 80, dribbling: 82, defending: 62, physicality: 74, heading: 64, vision: 78, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // PARIS SAINT-GERMAIN
  // ─────────────────────────────────────────────────────────────
  {
    era: "2017s",
    team: "PSG",
    note: "Cavani's goals, Neymar's magic, and a teenage Mbappé exploding onto the scene.",
    players: [
      player("Neymar",            10, { pace: 94, shooting: 88, passing: 86, dribbling: 98, defending: 38, physicality: 66, heading: 64, vision: 88, mentality: 86 }),
      player("Kylian Mbappé",     7,  { pace: 97, shooting: 88, passing: 78, dribbling: 92, defending: 36, physicality: 76, heading: 70, vision: 80, mentality: 86 }),
      player("Edinson Cavani",    9,  { pace: 84, shooting: 92, passing: 68, dribbling: 78, defending: 42, physicality: 82, heading: 86, vision: 72, mentality: 90 }),
      player("Marco Verratti",    6,  { pace: 70, shooting: 68, passing: 92, dribbling: 88, defending: 70, physicality: 64, heading: 56, vision: 90, mentality: 86 }),
      player("Ángel Di María",    11, { pace: 92, shooting: 80, passing: 86, dribbling: 88, defending: 48, physicality: 66, heading: 62, vision: 84, mentality: 80 }),
      player("Thiago Silva",      2,  { pace: 68, shooting: 46, passing: 80, dribbling: 66, defending: 94, physicality: 82, heading: 88, vision: 80, mentality: 94 }),
      player("Marquinhos",        5,  { pace: 76, shooting: 48, passing: 78, dribbling: 68, defending: 90, physicality: 80, heading: 84, vision: 76, mentality: 88 }),
      player("Dani Alves",        32, { pace: 84, shooting: 66, passing: 82, dribbling: 82, defending: 78, physicality: 68, heading: 62, vision: 80, mentality: 86 }),
      player("Adrien Rabiot",     25, { pace: 74, shooting: 70, passing: 80, dribbling: 76, defending: 74, physicality: 76, heading: 68, vision: 78, mentality: 78 }),
      player("Presnel Kimpembe",  3,  { pace: 72, shooting: 44, passing: 74, dribbling: 62, defending: 88, physicality: 78, heading: 82, vision: 70, mentality: 82 }),
      player("Julian Draxler",    23, { pace: 76, shooting: 76, passing: 82, dribbling: 84, defending: 46, physicality: 66, heading: 60, vision: 82, mentality: 76 }),
      player("Layvin Kurzawa",    20, { pace: 84, shooting: 60, passing: 74, dribbling: 76, defending: 78, physicality: 70, heading: 62, vision: 70, mentality: 76 }),
      player("Alphonse Areola",   16, { pace: 60, shooting: 12, passing: 58, dribbling: 20, defending: 86, physicality: 78, heading: 78, vision: 76, mentality: 80 }),
      player("Thomas Meunier",    12, { pace: 82, shooting: 62, passing: 74, dribbling: 72, defending: 82, physicality: 78, heading: 70, vision: 70, mentality: 82 }),
      player("Giovani Lo Celso",  28, { pace: 76, shooting: 72, passing: 82, dribbling: 84, defending: 56, physicality: 62, heading: 56, vision: 82, mentality: 76 }),
    ],
  },
  {
    era: "2021s",
    team: "PSG",
    note: "Messi, Neymar, Mbappé — the most star-studded front three ever assembled on one team sheet.",
    players: [
      player("Lionel Messi",      30, { pace: 84, shooting: 92, passing: 90, dribbling: 96, defending: 34, physicality: 62, heading: 64, vision: 96, mentality: 92 }),
      player("Kylian Mbappé",     7,  { pace: 98, shooting: 92, passing: 80, dribbling: 94, defending: 36, physicality: 78, heading: 72, vision: 82, mentality: 90 }),
      player("Neymar",            10, { pace: 90, shooting: 86, passing: 88, dribbling: 96, defending: 36, physicality: 66, heading: 62, vision: 88, mentality: 84 }),
      player("Marco Verratti",    6,  { pace: 66, shooting: 66, passing: 92, dribbling: 86, defending: 72, physicality: 64, heading: 54, vision: 90, mentality: 86 }),
      player("Marquinhos",        5,  { pace: 74, shooting: 48, passing: 80, dribbling: 68, defending: 92, physicality: 82, heading: 86, vision: 78, mentality: 90 }),
      player("Achraf Hakimi",     2,  { pace: 96, shooting: 68, passing: 76, dribbling: 82, defending: 78, physicality: 76, heading: 62, vision: 74, mentality: 82 }),
      player("Gianluigi Donnarumma", 1, { pace: 60, shooting: 14, passing: 62, dribbling: 22, defending: 92, physicality: 82, heading: 80, vision: 82, mentality: 88 }),
      player("Sergio Ramos",      4,  { pace: 66, shooting: 68, passing: 76, dribbling: 68, defending: 92, physicality: 88, heading: 92, vision: 78, mentality: 94 }),
      player("Vitinha",           17, { pace: 74, shooting: 68, passing: 88, dribbling: 82, defending: 70, physicality: 62, heading: 54, vision: 86, mentality: 78 }),
      player("Nuno Mendes",       25, { pace: 88, shooting: 58, passing: 76, dribbling: 84, defending: 80, physicality: 70, heading: 60, vision: 74, mentality: 78 }),
      player("Danilo Pereira",    15, { pace: 68, shooting: 56, passing: 76, dribbling: 66, defending: 86, physicality: 84, heading: 82, vision: 72, mentality: 82 }),
      player("Ander Herrera",     21, { pace: 68, shooting: 66, passing: 78, dribbling: 72, defending: 76, physicality: 72, heading: 66, vision: 76, mentality: 82 }),
      player("Leandro Paredes",   8,  { pace: 62, shooting: 70, passing: 86, dribbling: 74, defending: 74, physicality: 70, heading: 64, vision: 84, mentality: 80 }),
      player("Ángel Di María",    11, { pace: 88, shooting: 78, passing: 84, dribbling: 84, defending: 46, physicality: 64, heading: 60, vision: 82, mentality: 82 }),
      player("Mauro Icardi",      9,  { pace: 76, shooting: 88, passing: 66, dribbling: 76, defending: 34, physicality: 76, heading: 84, vision: 68, mentality: 80 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // BAYERN MUNICH
  // ─────────────────────────────────────────────────────────────
  {
    era: "2013s",
    team: "Bayern Munich",
    note: "Heynckes' treble winners — Ribéry and Robben's wing wizardry demolished Europe.",
    players: [
      player("Franck Ribéry",     7,  { pace: 88, shooting: 82, passing: 82, dribbling: 92, defending: 46, physicality: 70, heading: 62, vision: 84, mentality: 88 }),
      player("Arjen Robben",      10, { pace: 92, shooting: 88, passing: 78, dribbling: 94, defending: 42, physicality: 66, heading: 60, vision: 80, mentality: 82 }),
      player("Thomas Müller",     25, { pace: 78, shooting: 82, passing: 80, dribbling: 74, defending: 52, physicality: 70, heading: 78, vision: 88, mentality: 92 }),
      player("Bastian Schweinsteiger", 31, { pace: 66, shooting: 76, passing: 88, dribbling: 78, defending: 80, physicality: 78, heading: 72, vision: 88, mentality: 96 }),
      player("Philipp Lahm",      21, { pace: 80, shooting: 60, passing: 86, dribbling: 80, defending: 90, physicality: 70, heading: 64, vision: 88, mentality: 96 }),
      player("Manuel Neuer",      1,  { pace: 66, shooting: 14, passing: 66, dribbling: 26, defending: 96, physicality: 78, heading: 86, vision: 90, mentality: 94 }),
      player("Javi Martínez",     8,  { pace: 68, shooting: 66, passing: 78, dribbling: 68, defending: 88, physicality: 88, heading: 84, vision: 74, mentality: 88 }),
      player("Dante",             4,  { pace: 72, shooting: 46, passing: 74, dribbling: 62, defending: 90, physicality: 84, heading: 88, vision: 72, mentality: 84 }),
      player("Jérôme Boateng",    17, { pace: 76, shooting: 50, passing: 76, dribbling: 66, defending: 90, physicality: 82, heading: 86, vision: 72, mentality: 84 }),
      player("David Alaba",       27, { pace: 84, shooting: 68, passing: 82, dribbling: 78, defending: 84, physicality: 74, heading: 70, vision: 80, mentality: 88 }),
      player("Mario Mandžukić",   9,  { pace: 76, shooting: 84, passing: 62, dribbling: 70, defending: 46, physicality: 86, heading: 90, vision: 68, mentality: 88 }),
      player("Toni Kroos",        39, { pace: 62, shooting: 78, passing: 96, dribbling: 78, defending: 66, physicality: 66, heading: 64, vision: 96, mentality: 88 }),
      player("Rafinha",           13, { pace: 78, shooting: 56, passing: 74, dribbling: 70, defending: 80, physicality: 74, heading: 66, vision: 68, mentality: 82 }),
      player("Anatoliy Tymoshchuk", 44, { pace: 60, shooting: 56, passing: 72, dribbling: 60, defending: 84, physicality: 78, heading: 74, vision: 70, mentality: 82 }),
      player("Mario Gómez",       33, { pace: 76, shooting: 86, passing: 62, dribbling: 70, defending: 34, physicality: 78, heading: 88, vision: 66, mentality: 80 }),
    ],
  },
  {
    era: "2020s",
    team: "Bayern Munich",
    note: "Flick's sextuple winners — Lewandowski's historic goal-scoring record and total dominance.",
    players: [
      player("Robert Lewandowski", 9, { pace: 82, shooting: 98, passing: 78, dribbling: 86, defending: 38, physicality: 84, heading: 90, vision: 82, mentality: 96 }),
      player("Thomas Müller",     25, { pace: 74, shooting: 82, passing: 84, dribbling: 76, defending: 56, physicality: 72, heading: 80, vision: 92, mentality: 94 }),
      player("Joshua Kimmich",    6,  { pace: 74, shooting: 78, passing: 94, dribbling: 82, defending: 82, physicality: 74, heading: 70, vision: 92, mentality: 92 }),
      player("Manuel Neuer",      1,  { pace: 62, shooting: 14, passing: 68, dribbling: 26, defending: 94, physicality: 78, heading: 84, vision: 90, mentality: 94 }),
      player("David Alaba",       27, { pace: 80, shooting: 66, passing: 84, dribbling: 78, defending: 88, physicality: 76, heading: 76, vision: 82, mentality: 88 }),
      player("Alphonso Davies",   19, { pace: 98, shooting: 62, passing: 74, dribbling: 84, defending: 80, physicality: 74, heading: 60, vision: 72, mentality: 82 }),
      player("Leon Goretzka",     8,  { pace: 80, shooting: 80, passing: 82, dribbling: 80, defending: 74, physicality: 88, heading: 78, vision: 82, mentality: 88 }),
      player("Serge Gnabry",      7,  { pace: 88, shooting: 86, passing: 76, dribbling: 86, defending: 42, physicality: 72, heading: 66, vision: 78, mentality: 82 }),
      player("Kingsley Coman",    11, { pace: 92, shooting: 80, passing: 74, dribbling: 88, defending: 40, physicality: 68, heading: 62, vision: 76, mentality: 80 }),
      player("Jérôme Boateng",    17, { pace: 70, shooting: 48, passing: 74, dribbling: 62, defending: 88, physicality: 80, heading: 84, vision: 70, mentality: 84 }),
      player("Niklas Süle",       4,  { pace: 74, shooting: 50, passing: 72, dribbling: 64, defending: 86, physicality: 86, heading: 84, vision: 68, mentality: 82 }),
      player("Thiago Alcântara",  6,  { pace: 68, shooting: 74, passing: 92, dribbling: 88, defending: 68, physicality: 62, heading: 58, vision: 92, mentality: 86 }),
      player("Javi Martínez",     8,  { pace: 62, shooting: 62, passing: 76, dribbling: 64, defending: 84, physicality: 84, heading: 80, vision: 72, mentality: 84 }),
      player("Corentin Tolisso",  24, { pace: 74, shooting: 74, passing: 80, dribbling: 76, defending: 68, physicality: 78, heading: 70, vision: 76, mentality: 78 }),
      player("Ivan Perišić",      14, { pace: 80, shooting: 78, passing: 78, dribbling: 80, defending: 58, physicality: 76, heading: 76, vision: 76, mentality: 84 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // ARSENAL
  // ─────────────────────────────────────────────────────────────
  {
    era: "2003s",
    team: "Arsenal",
    note: "The Invincibles — the only team to go unbeaten through a 38-game Premier League season.",
    players: [
      player("Thierry Henry",     14, { pace: 97, shooting: 94, passing: 80, dribbling: 90, defending: 42, physicality: 74, heading: 76, vision: 86, mentality: 92 }),
      player("Dennis Bergkamp",   10, { pace: 74, shooting: 84, passing: 90, dribbling: 90, defending: 42, physicality: 66, heading: 68, vision: 94, mentality: 88 }),
      player("Patrick Vieira",    4,  { pace: 78, shooting: 74, passing: 82, dribbling: 78, defending: 90, physicality: 92, heading: 82, vision: 82, mentality: 96 }),
      player("Robert Pires",      7,  { pace: 84, shooting: 82, passing: 84, dribbling: 90, defending: 46, physicality: 62, heading: 60, vision: 86, mentality: 84 }),
      player("Sol Campbell",      23, { pace: 78, shooting: 46, passing: 70, dribbling: 60, defending: 94, physicality: 88, heading: 90, vision: 70, mentality: 92 }),
      player("Ashley Cole",       3,  { pace: 90, shooting: 60, passing: 76, dribbling: 78, defending: 88, physicality: 74, heading: 62, vision: 74, mentality: 88 }),
      player("Freddie Ljungberg", 8,  { pace: 86, shooting: 78, passing: 76, dribbling: 82, defending: 50, physicality: 68, heading: 62, vision: 76, mentality: 84 }),
      player("Kolo Touré",        5,  { pace: 84, shooting: 44, passing: 68, dribbling: 62, defending: 88, physicality: 82, heading: 82, vision: 66, mentality: 84 }),
      player("Jens Lehmann",      1,  { pace: 58, shooting: 12, passing: 58, dribbling: 18, defending: 92, physicality: 76, heading: 80, vision: 82, mentality: 90 }),
      player("Lauren",            12, { pace: 80, shooting: 54, passing: 72, dribbling: 68, defending: 86, physicality: 78, heading: 74, vision: 68, mentality: 84 }),
      player("Gilberto Silva",    19, { pace: 68, shooting: 64, passing: 78, dribbling: 68, defending: 90, physicality: 84, heading: 78, vision: 76, mentality: 88 }),
      player("Edu",                16, { pace: 70, shooting: 70, passing: 80, dribbling: 74, defending: 70, physicality: 70, heading: 68, vision: 78, mentality: 80 }),
      player("Ray Parlour",       15, { pace: 76, shooting: 68, passing: 76, dribbling: 70, defending: 74, physicality: 74, heading: 66, vision: 72, mentality: 82 }),
      player("Martin Keown",      5,  { pace: 66, shooting: 42, passing: 66, dribbling: 56, defending: 90, physicality: 82, heading: 84, vision: 66, mentality: 88 }),
      player("José Antonio Reyes", 11, { pace: 90, shooting: 78, passing: 74, dribbling: 84, defending: 40, physicality: 62, heading: 58, vision: 74, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // INTER MILAN
  // ─────────────────────────────────────────────────────────────
  {
    era: "2009s",
    team: "Inter Milan",
    note: "Mourinho's Treble winners — the last Italian side to conquer Europe.",
    players: [
      player("Diego Milito",      22, { pace: 78, shooting: 90, passing: 68, dribbling: 80, defending: 36, physicality: 78, heading: 82, vision: 74, mentality: 90 }),
      player("Wesley Sneijder",   10, { pace: 76, shooting: 84, passing: 92, dribbling: 86, defending: 54, physicality: 64, heading: 62, vision: 92, mentality: 88 }),
      player("Javier Zanetti",    4,  { pace: 78, shooting: 56, passing: 78, dribbling: 74, defending: 88, physicality: 76, heading: 66, vision: 76, mentality: 96 }),
      player("Samuel Eto'o",      9,  { pace: 92, shooting: 90, passing: 72, dribbling: 86, defending: 46, physicality: 78, heading: 74, vision: 78, mentality: 88 }),
      player("Esteban Cambiasso", 19, { pace: 66, shooting: 70, passing: 82, dribbling: 74, defending: 84, physicality: 76, heading: 70, vision: 82, mentality: 88 }),
      player("Marco Materazzi",   23, { pace: 62, shooting: 60, passing: 66, dribbling: 56, defending: 90, physicality: 88, heading: 92, vision: 66, mentality: 86 }),
      player("Lúcio",             4,  { pace: 76, shooting: 54, passing: 74, dribbling: 66, defending: 92, physicality: 88, heading: 90, vision: 72, mentality: 90 }),
      player("Júlio César",       12, { pace: 60, shooting: 12, passing: 60, dribbling: 20, defending: 92, physicality: 76, heading: 82, vision: 84, mentality: 90 }),
      player("Maicon",            13, { pace: 90, shooting: 66, passing: 74, dribbling: 78, defending: 84, physicality: 82, heading: 70, vision: 70, mentality: 86 }),
      player("Cristian Chivu",    26, { pace: 76, shooting: 52, passing: 74, dribbling: 66, defending: 86, physicality: 78, heading: 76, vision: 70, mentality: 82 }),
      player("Thiago Motta",      5,  { pace: 66, shooting: 66, passing: 82, dribbling: 74, defending: 80, physicality: 76, heading: 68, vision: 82, mentality: 84 }),
      player("Goran Pandev",      37, { pace: 82, shooting: 78, passing: 70, dribbling: 80, defending: 40, physicality: 68, heading: 66, vision: 74, mentality: 78 }),
      player("Dejan Stanković",   6,  { pace: 72, shooting: 76, passing: 80, dribbling: 76, defending: 66, physicality: 74, heading: 68, vision: 82, mentality: 84 }),
      player("Walter Samuel",     2,  { pace: 66, shooting: 44, passing: 66, dribbling: 56, defending: 92, physicality: 84, heading: 88, vision: 66, mentality: 88 }),
      player("Sulley Muntari",    18, { pace: 74, shooting: 72, passing: 74, dribbling: 72, defending: 70, physicality: 82, heading: 72, vision: 72, mentality: 78 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // SPAIN NATIONAL TEAM
  // ─────────────────────────────────────────────────────────────
  {
    era: "2010s",
    team: "Spain",
    note: "World Cup and back-to-back Euro champions — tiki-taka perfected on the world stage.",
    players: [
      player("Andrés Iniesta",    6,  { pace: 76, shooting: 78, passing: 92, dribbling: 96, defending: 62, physicality: 60, heading: 56, vision: 96, mentality: 96 }),
      player("Xavi Hernández",    8,  { pace: 64, shooting: 74, passing: 98, dribbling: 86, defending: 70, physicality: 58, heading: 58, vision: 98, mentality: 92 }),
      player("David Villa",       7,  { pace: 88, shooting: 90, passing: 74, dribbling: 84, defending: 36, physicality: 68, heading: 74, vision: 78, mentality: 88 }),
      player("Sergio Ramos",      15, { pace: 80, shooting: 68, passing: 76, dribbling: 70, defending: 94, physicality: 88, heading: 92, vision: 78, mentality: 96 }),
      player("Iker Casillas",     1,  { pace: 60, shooting: 18, passing: 60, dribbling: 26, defending: 94, physicality: 74, heading: 82, vision: 86, mentality: 96 }),
      player("Xabi Alonso",       14, { pace: 62, shooting: 78, passing: 92, dribbling: 74, defending: 78, physicality: 74, heading: 70, vision: 90, mentality: 90 }),
      player("Carles Puyol",      5,  { pace: 70, shooting: 48, passing: 68, dribbling: 58, defending: 96, physicality: 90, heading: 90, vision: 72, mentality: 98 }),
      player("Gerard Piqué",      3,  { pace: 74, shooting: 60, passing: 78, dribbling: 68, defending: 92, physicality: 84, heading: 90, vision: 80, mentality: 86 }),
      player("Cesc Fàbregas",     16, { pace: 72, shooting: 76, passing: 90, dribbling: 82, defending: 60, physicality: 62, heading: 60, vision: 90, mentality: 84 }),
      player("Sergio Busquets",   16, { pace: 58, shooting: 58, passing: 88, dribbling: 74, defending: 86, physicality: 70, heading: 70, vision: 92, mentality: 88 }),
      player("Fernando Torres",   9,  { pace: 90, shooting: 84, passing: 68, dribbling: 78, defending: 32, physicality: 70, heading: 70, vision: 72, mentality: 82 }),
      player("Joan Capdevila",    11, { pace: 78, shooting: 54, passing: 72, dribbling: 68, defending: 84, physicality: 72, heading: 64, vision: 68, mentality: 82 }),
      player("Pedro Rodríguez",   18, { pace: 86, shooting: 80, passing: 72, dribbling: 82, defending: 52, physicality: 66, heading: 66, vision: 74, mentality: 80 }),
      player("Álvaro Arbeloa",    17, { pace: 76, shooting: 50, passing: 70, dribbling: 64, defending: 82, physicality: 74, heading: 66, vision: 66, mentality: 82 }),
      player("Jesús Navas",       12, { pace: 92, shooting: 68, passing: 76, dribbling: 82, defending: 46, physicality: 62, heading: 56, vision: 72, mentality: 78 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // PORTUGAL NATIONAL TEAM
  // ─────────────────────────────────────────────────────────────
  {
    era: "2016s",
    team: "Portugal",
    note: "Euro 2016 champions — Ronaldo led them to a first major trophy despite going off injured in the final.",
    players: [
      player("Cristiano Ronaldo", 7,  { pace: 92, shooting: 96, passing: 80, dribbling: 92, defending: 48, physicality: 86, heading: 88, vision: 84, mentality: 98 }),
      player("Nani",              17, { pace: 90, shooting: 78, passing: 76, dribbling: 86, defending: 42, physicality: 68, heading: 62, vision: 74, mentality: 78 }),
      player("Pepe",              3,  { pace: 68, shooting: 48, passing: 68, dribbling: 58, defending: 92, physicality: 88, heading: 90, vision: 68, mentality: 90 }),
      player("William Carvalho",  14, { pace: 66, shooting: 62, passing: 78, dribbling: 68, defending: 84, physicality: 84, heading: 76, vision: 74, mentality: 82 }),
      player("João Moutinho",     8,  { pace: 68, shooting: 72, passing: 88, dribbling: 78, defending: 68, physicality: 62, heading: 60, vision: 88, mentality: 84 }),
      player("Rui Patrício",      1,  { pace: 58, shooting: 12, passing: 60, dribbling: 20, defending: 88, physicality: 74, heading: 78, vision: 80, mentality: 86 }),
      player("Raphaël Guerreiro", 5,  { pace: 84, shooting: 66, passing: 78, dribbling: 80, defending: 76, physicality: 66, heading: 58, vision: 74, mentality: 78 }),
      player("Adrien Silva",      18, { pace: 68, shooting: 70, passing: 82, dribbling: 74, defending: 70, physicality: 66, heading: 62, vision: 80, mentality: 78 }),
      player("Renato Sanches",    15, { pace: 84, shooting: 74, passing: 76, dribbling: 82, defending: 62, physicality: 78, heading: 66, vision: 74, mentality: 78 }),
      player("José Fonte",        6,  { pace: 62, shooting: 44, passing: 68, dribbling: 54, defending: 88, physicality: 80, heading: 84, vision: 66, mentality: 84 }),
      player("Cédric Soares",     2,  { pace: 82, shooting: 56, passing: 72, dribbling: 70, defending: 80, physicality: 72, heading: 64, vision: 68, mentality: 78 }),
      player("Éder",              23, { pace: 78, shooting: 78, passing: 62, dribbling: 70, defending: 36, physicality: 80, heading: 78, vision: 62, mentality: 84 }),
      player("Ricardo Quaresma",  20, { pace: 84, shooting: 78, passing: 76, dribbling: 90, defending: 40, physicality: 64, heading: 58, vision: 76, mentality: 74 }),
      player("Bruno Alves",       4,  { pace: 62, shooting: 52, passing: 66, dribbling: 54, defending: 88, physicality: 84, heading: 88, vision: 64, mentality: 84 }),
      player("Vieirinha",         22, { pace: 80, shooting: 66, passing: 72, dribbling: 74, defending: 62, physicality: 70, heading: 62, vision: 68, mentality: 76 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // NAPOLI
  // ─────────────────────────────────────────────────────────────
  {
    era: "1986s",
    team: "Napoli",
    note: "Maradona's Napoli — brought Serie A's first Scudetto to the south of Italy.",
    players: [
      player("Diego Maradona",    10, { pace: 88, shooting: 92, passing: 92, dribbling: 100, defending: 46, physicality: 74, heading: 70, vision: 98, mentality: 100 }),
      player("Careca",            9,  { pace: 86, shooting: 90, passing: 74, dribbling: 86, defending: 38, physicality: 76, heading: 78, vision: 78, mentality: 86 }),
      player("Bruno Giordano",    18, { pace: 78, shooting: 82, passing: 72, dribbling: 76, defending: 40, physicality: 70, heading: 74, vision: 74, mentality: 80 }),
      player("Fernando De Napoli", 8, { pace: 72, shooting: 66, passing: 78, dribbling: 70, defending: 82, physicality: 76, heading: 68, vision: 76, mentality: 84 }),
      player("Salvatore Bagni",   4,  { pace: 68, shooting: 62, passing: 74, dribbling: 66, defending: 84, physicality: 80, heading: 74, vision: 70, mentality: 84 }),
      player("Ciro Ferrara",      5,  { pace: 74, shooting: 46, passing: 68, dribbling: 60, defending: 88, physicality: 80, heading: 84, vision: 66, mentality: 84 }),
      player("Giuseppe Bruscolotti", 6, { pace: 66, shooting: 44, passing: 66, dribbling: 56, defending: 88, physicality: 78, heading: 82, vision: 64, mentality: 84 }),
      player("Claudio Garella",   1,  { pace: 54, shooting: 10, passing: 54, dribbling: 16, defending: 84, physicality: 68, heading: 74, vision: 74, mentality: 82 }),
      player("Alessandro Renica", 3,  { pace: 76, shooting: 52, passing: 70, dribbling: 62, defending: 82, physicality: 74, heading: 70, vision: 66, mentality: 80 }),
      player("Andrea Carnevale",  9,  { pace: 78, shooting: 82, passing: 66, dribbling: 76, defending: 36, physicality: 72, heading: 76, vision: 68, mentality: 78 }),
      player("Moreno Ferrario",   14, { pace: 68, shooting: 48, passing: 66, dribbling: 58, defending: 82, physicality: 76, heading: 78, vision: 64, mentality: 78 }),
      player("Massimo Mauro",     11, { pace: 76, shooting: 68, passing: 74, dribbling: 72, defending: 60, physicality: 68, heading: 64, vision: 74, mentality: 78 }),
      player("Antonio Crescenzi", 2,  { pace: 74, shooting: 46, passing: 66, dribbling: 58, defending: 80, physicality: 72, heading: 70, vision: 62, mentality: 76 }),
      player("Daniel Bertoni",    7,  { pace: 80, shooting: 76, passing: 70, dribbling: 78, defending: 44, physicality: 66, heading: 62, vision: 72, mentality: 78 }),
      player("Luciano Marangon",  12, { pace: 60, shooting: 10, passing: 52, dribbling: 16, defending: 78, physicality: 66, heading: 70, vision: 68, mentality: 74 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // ATLÉTICO MADRID
  // ─────────────────────────────────────────────────────────────
  {
    era: "2013s",
    team: "Atlético Madrid",
    note: "Simeone's iron-willed Atlético — La Liga champions who stunned Real and Barça.",
    players: [
      player("Diego Costa",       19, { pace: 84, shooting: 90, passing: 68, dribbling: 78, defending: 42, physicality: 90, heading: 84, vision: 70, mentality: 92 }),
      player("Koke",              6,  { pace: 74, shooting: 74, passing: 86, dribbling: 80, defending: 78, physicality: 74, heading: 66, vision: 86, mentality: 86 }),
      player("Diego Godín",       2,  { pace: 72, shooting: 52, passing: 70, dribbling: 60, defending: 96, physicality: 88, heading: 92, vision: 72, mentality: 94 }),
      player("Gabi",              14, { pace: 66, shooting: 68, passing: 78, dribbling: 68, defending: 88, physicality: 82, heading: 74, vision: 76, mentality: 90 }),
      player("Thibaut Courtois",  13, { pace: 64, shooting: 14, passing: 64, dribbling: 24, defending: 92, physicality: 84, heading: 84, vision: 82, mentality: 88 }),
      player("Filipe Luís",       3,  { pace: 78, shooting: 56, passing: 76, dribbling: 72, defending: 86, physicality: 76, heading: 64, vision: 72, mentality: 84 }),
      player("Juanfran",          20, { pace: 80, shooting: 54, passing: 74, dribbling: 68, defending: 84, physicality: 74, heading: 66, vision: 68, mentality: 84 }),
      player("Arda Turan",        7,  { pace: 82, shooting: 78, passing: 82, dribbling: 86, defending: 54, physicality: 70, heading: 60, vision: 82, mentality: 84 }),
      player("Raúl García",       15, { pace: 70, shooting: 76, passing: 72, dribbling: 68, defending: 78, physicality: 84, heading: 82, vision: 70, mentality: 84 }),
      player("Tiago",             5,  { pace: 68, shooting: 68, passing: 82, dribbling: 74, defending: 76, physicality: 72, heading: 64, vision: 80, mentality: 82 }),
      player("Miranda",           3,  { pace: 68, shooting: 48, passing: 70, dribbling: 58, defending: 90, physicality: 84, heading: 86, vision: 70, mentality: 86 }),
      player("David Villa",       7,  { pace: 84, shooting: 88, passing: 74, dribbling: 82, defending: 34, physicality: 66, heading: 72, vision: 78, mentality: 86 }),
      player("Cristian Rodríguez", 11, { pace: 84, shooting: 72, passing: 74, dribbling: 80, defending: 50, physicality: 68, heading: 60, vision: 72, mentality: 78 }),
      player("José Sosa",         21, { pace: 82, shooting: 68, passing: 72, dribbling: 78, defending: 48, physicality: 64, heading: 58, vision: 70, mentality: 74 }),
      player("Toby Alderweireld", 4,  { pace: 70, shooting: 46, passing: 74, dribbling: 60, defending: 86, physicality: 78, heading: 82, vision: 70, mentality: 82 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // BORUSSIA DORTMUND
  // ─────────────────────────────────────────────────────────────
  {
    era: "2012s",
    team: "Borussia Dortmund",
    note: "Klopp's Gegenpress pioneers — back-to-back Bundesliga titles and a Champions League final.",
    players: [
      player("Robert Lewandowski", 9, { pace: 84, shooting: 92, passing: 74, dribbling: 84, defending: 36, physicality: 80, heading: 86, vision: 78, mentality: 90 }),
      player("Marco Reus",        11, { pace: 92, shooting: 84, passing: 80, dribbling: 90, defending: 44, physicality: 66, heading: 62, vision: 82, mentality: 82 }),
      player("Mario Götze",       10, { pace: 82, shooting: 80, passing: 84, dribbling: 90, defending: 44, physicality: 60, heading: 60, vision: 88, mentality: 82 }),
      player("İlkay Gündoğan",    8,  { pace: 66, shooting: 74, passing: 86, dribbling: 78, defending: 74, physicality: 68, heading: 66, vision: 86, mentality: 84 }),
      player("Mats Hummels",      15, { pace: 70, shooting: 52, passing: 80, dribbling: 66, defending: 92, physicality: 80, heading: 92, vision: 78, mentality: 88 }),
      player("Neven Subotić",     4,  { pace: 72, shooting: 44, passing: 68, dribbling: 56, defending: 88, physicality: 82, heading: 86, vision: 66, mentality: 84 }),
      player("Roman Weidenfeller", 1, { pace: 58, shooting: 12, passing: 58, dribbling: 18, defending: 88, physicality: 74, heading: 78, vision: 78, mentality: 86 }),
      player("Jakub Błaszczykowski", 16, { pace: 84, shooting: 76, passing: 76, dribbling: 82, defending: 48, physicality: 66, heading: 60, vision: 74, mentality: 80 }),
      player("Kevin Großkreutz",  19, { pace: 78, shooting: 66, passing: 74, dribbling: 74, defending: 74, physicality: 74, heading: 66, vision: 70, mentality: 82 }),
      player("Lukasz Piszczek",   26, { pace: 80, shooting: 56, passing: 74, dribbling: 70, defending: 84, physicality: 74, heading: 68, vision: 68, mentality: 82 }),
      player("Sebastian Kehl",    5,  { pace: 62, shooting: 62, passing: 76, dribbling: 64, defending: 84, physicality: 78, heading: 72, vision: 74, mentality: 86 }),
      player("Sven Bender",       6,  { pace: 70, shooting: 56, passing: 72, dribbling: 62, defending: 84, physicality: 78, heading: 76, vision: 68, mentality: 82 }),
      player("Marcel Schmelzer",  29, { pace: 78, shooting: 50, passing: 72, dribbling: 68, defending: 84, physicality: 72, heading: 62, vision: 66, mentality: 80 }),
      player("Julian Schieber",   28, { pace: 80, shooting: 74, passing: 64, dribbling: 74, defending: 36, physicality: 72, heading: 72, vision: 66, mentality: 74 }),
      player("Moritz Leitner",    27, { pace: 74, shooting: 66, passing: 78, dribbling: 76, defending: 54, physicality: 62, heading: 56, vision: 78, mentality: 74 }),
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // CROATIA NATIONAL TEAM
  // ─────────────────────────────────────────────────────────────
  {
    era: "2018s",
    team: "Croatia",
    note: "Modrić's Croatia — a golden generation ran all the way to the World Cup final.",
    players: [
      player("Luka Modrić",       10, { pace: 76, shooting: 82, passing: 96, dribbling: 92, defending: 74, physicality: 66, heading: 62, vision: 96, mentality: 96 }),
      player("Ivan Rakitić",      7,  { pace: 70, shooting: 82, passing: 86, dribbling: 80, defending: 76, physicality: 74, heading: 72, vision: 84, mentality: 88 }),
      player("Mario Mandžukić",   17, { pace: 76, shooting: 84, passing: 64, dribbling: 72, defending: 50, physicality: 86, heading: 92, vision: 68, mentality: 90 }),
      player("Ivan Perišić",      4,  { pace: 84, shooting: 80, passing: 78, dribbling: 82, defending: 58, physicality: 76, heading: 76, vision: 76, mentality: 86 }),
      player("Dejan Lovren",      6,  { pace: 74, shooting: 46, passing: 70, dribbling: 60, defending: 88, physicality: 80, heading: 84, vision: 68, mentality: 82 }),
      player("Domagoj Vida",      21, { pace: 76, shooting: 48, passing: 70, dribbling: 62, defending: 86, physicality: 80, heading: 84, vision: 68, mentality: 84 }),
      player("Danijel Subašić",   23, { pace: 60, shooting: 12, passing: 58, dribbling: 20, defending: 88, physicality: 74, heading: 76, vision: 78, mentality: 88 }),
      player("Šime Vrsaljko",     2,  { pace: 82, shooting: 54, passing: 74, dribbling: 70, defending: 82, physicality: 74, heading: 66, vision: 68, mentality: 82 }),
      player("Marcelo Brozović",  11, { pace: 72, shooting: 72, passing: 84, dribbling: 76, defending: 80, physicality: 78, heading: 70, vision: 82, mentality: 86 }),
      player("Vedran Ćorluka",    5,  { pace: 68, shooting: 46, passing: 70, dribbling: 58, defending: 84, physicality: 78, heading: 82, vision: 66, mentality: 82 }),
      player("Andrej Kramarić",   9,  { pace: 82, shooting: 82, passing: 74, dribbling: 80, defending: 40, physicality: 68, heading: 72, vision: 74, mentality: 80 }),
      player("Ante Rebić",        18, { pace: 90, shooting: 78, passing: 68, dribbling: 82, defending: 42, physicality: 74, heading: 66, vision: 68, mentality: 80 }),
      player("Milan Badelj",      20, { pace: 62, shooting: 60, passing: 78, dribbling: 68, defending: 76, physicality: 72, heading: 68, vision: 76, mentality: 78 }),
      player("Šime Vrsaljko",     2,  { pace: 82, shooting: 54, passing: 74, dribbling: 70, defending: 82, physicality: 74, heading: 66, vision: 68, mentality: 82 }),
      player("Josip Pivarić",     22, { pace: 78, shooting: 48, passing: 68, dribbling: 62, defending: 78, physicality: 72, heading: 62, vision: 62, mentality: 76 }),
    ],
  },
];

// ===== GAME STATE =====
let round        = 0;
let build        = {};
let runAttributes = [];
let currentAttribute = null;
let currentTeamEra   = null;
let gameMode     = "classic";
let dailyData    = null;
let roundLocked  = false;
let respinsUsed  = { era: false, team: false, attribute: false };
let rollToken    = 0;
let draftToastTimer;

// ===== DOM REFS =====
const modeScreen  = document.getElementById("modeScreen");
const gameGrid    = document.getElementById("gameGrid");
const result      = document.getElementById("result");
const scoreEl     = document.getElementById("score");
const roundLabel  = document.getElementById("roundLabel");
const prompt      = document.getElementById("prompt");
const context     = document.getElementById("context");
const modeLabel   = document.getElementById("modeLabel");
const cards       = document.getElementById("cards");
const buildList   = document.getElementById("buildList");
const respinBar   = document.getElementById("respins");
const draftToast  = document.getElementById("draftToast");
const draftToastDot  = document.getElementById("draftToastDot");
const draftToastText = document.getElementById("draftToastText");
const resultTitle = document.getElementById("resultTitle");
const resultCopy  = document.getElementById("resultCopy");
const resultBreakdown = document.getElementById("resultBreakdown");
const parts       = Array.from(document.querySelectorAll(".part"));
const radarMini   = document.getElementById("radarMini");
const radarShare  = document.getElementById("radarShare");
const respinEraBtn  = document.getElementById("respinEra");
const respinTeamBtn = document.getElementById("respinTeam");
const respinAttrBtn = document.getElementById("respinAttr");

// ===== TIER LABELS =====
function getTier(score) {
  if (score >= 100) return "The Immortal";
  if (score >= 97)  return "GOAT Contender";
  if (score >= 94)  return "All-Time Legend";
  if (score >= 90)  return "World-Class";
  if (score >= 86)  return "International Star";
  if (score >= 80)  return "First Team Regular";
  if (score >= 77)  return "Solid Pro";
  if (score >= 74)  return "Squad Player";
  if (score >= 71)  return "Bench Option";
  if (score >= 68)  return "Lower League";
  if (score >= 65)  return "Sunday League";
  return "Watching From the Stands";
}

// ===== SCORE CALCULATION =====
function calculateScore() {
  const values = attributes.map(a => build[a.key]?.score ?? 0);
  if (values.some(v => v === 0)) return null;

  const sorted = [...values].sort((a, b) => a - b);

  // 100-gate: need at least one 100, three 98+, four 97+, six 95+ and no value below 88
  const goatGate =
    sorted[0] >= 88 &&
    values.filter(v => v >= 100).length >= 1 &&
    values.filter(v => v >= 98).length >= 3 &&
    values.filter(v => v >= 97).length >= 4 &&
    values.filter(v => v >= 95).length >= 6;
  if (goatGate) return 100;

  const avg  = values.reduce((s, v) => s + v, 0) / values.length;
  const pen  = values.reduce((s, v) => s + Math.max(0, 75 - v) * 0.42, 0);
  const elite = values.filter(v => v >= 99).length * 1.3
              + values.filter(v => v >= 96 && v < 99).length * 0.4;
  const minPick = Math.min(...values);
  const bal = minPick >= 90 ? 2.0 : minPick >= 87 ? 1.0 : minPick >= 82 ? 0.25 : 0;
  const flatAdj = (gameMode === "blind" || gameMode === "daily") ? -2 : -5;
  const score = Math.round(avg + flatAdj - pen + elite + bal);
  return Math.max(55, Math.min(99, score));
}

// ===== UTILITY =====
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pickTeamEra() {
  return teamEras[Math.floor(Math.random() * teamEras.length)];
}
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}
function esc(str) {
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function scoreTier(score) {
  if (score >= 90) return "elite";
  if (score >= 80) return "great";
  if (score >= 70) return "good";
  if (score >= 60) return "fair";
  return "weak";
}
const tierColors = { elite: "#f0c040", great: "#c89020", good: "#8a6010", fair: "#5a4010", weak: "#3a2a08" };

// ===== RENDER BUILD LIST =====
function renderBuildList() {
  buildList.innerHTML = "";
  attributes.forEach(attr => {
    const pick = build[attr.key];
    const chip = document.createElement("div");
    chip.className = `build-chip${pick ? " filled" : ""}`;
    chip.innerHTML = `
      <strong>${attr.label}</strong>
      <span>${pick ? `${pick.player.name} / ${pick.score}` : "Open"}</span>
    `;
    buildList.append(chip);
  });
}

// ===== RADAR =====
function buildRadarContent(size) {
  const cx = size / 2, cy = size / 2;
  const maxR = size * 0.4;
  const n = attributes.length;
  const angles = attributes.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI / n));
  const pt = (a, r) => `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`;

  const rings = [0.33, 0.66, 1].map(f => {
    const pts = angles.map(a => pt(a, maxR * f)).join(" ");
    return `<polygon points="${pts}" fill="none" stroke="rgba(80,220,120,0.18)" stroke-width="0.7"/>`;
  }).join("");
  const spokes = angles.map(a =>
    `<line x1="${cx.toFixed(2)}" y1="${cy.toFixed(2)}" x2="${pt(a, maxR).replace(",", '" y2="')}" stroke="rgba(80,220,120,0.18)" stroke-width="0.7"/>`
  ).join("");

  const scoreR = s => Math.max(maxR * 0.04, ((s - 56) / 44) * maxR);
  const dataPoints = attributes.map((attr, i) => {
    const pick = build[attr.key];
    return pt(angles[i], pick ? scoreR(pick.score) : 0);
  }).join(" ");

  const poly = `<polygon points="${dataPoints}" fill="rgba(212,160,23,0.2)" stroke="rgba(212,160,23,0.75)" stroke-width="1.2" stroke-linejoin="round"/>`;
  const dots = attributes.map((attr, i) => {
    const pick = build[attr.key];
    if (!pick) return "";
    const [x, y] = pt(angles[i], scoreR(pick.score)).split(",");
    return `<circle cx="${x}" cy="${y}" r="${(size * 0.028).toFixed(1)}" fill="rgba(212,160,23,0.9)"/>`;
  }).join("");
  const center = `<circle cx="${cx}" cy="${cy}" r="1.5" fill="rgba(80,220,120,0.35)"/>`;
  return rings + spokes + poly + dots + center;
}
function renderRadar() {
  if (radarMini)  radarMini.innerHTML  = buildRadarContent(72);
  if (radarShare) radarShare.innerHTML = buildRadarContent(60);
}

// ===== BODY UPDATE =====
function updateBody(lastPick) {
  parts.forEach(part => {
    const pick = build[part.dataset.attribute];
    const wasFilled = part.classList.contains("filled");
    part.classList.toggle("filled", Boolean(pick));
    if (pick && !wasFilled) part.dataset.tier = scoreTier(pick.score);
  });
  renderRadar();
  if (!lastPick) {
    bodyLabel.textContent = "— awaiting first pick —";
    bodyLabel.dataset.empty = "true";
    return;
  }
  delete bodyLabel.dataset.empty;
  parts.forEach(p => p.classList.remove("is-current"));
  const freshPart = parts.find(p => p.dataset.attribute === lastPick.attribute.key);
  if (freshPart) {
    freshPart.classList.add("is-new", "is-current");
    freshPart.addEventListener("animationend", () => freshPart.classList.remove("is-new"), { once: true });
  }
  bodyLabel.textContent = `${lastPick.attribute.label}: ${lastPick.player.name} (${lastPick.score})`;
  showDraftToast(lastPick);
}
const bodyLabel = document.getElementById("bodyLabel");

// ===== DRAFT TOAST =====
function showDraftToast(pick) {
  if (!window.matchMedia("(max-width: 930px)").matches) return;
  const tier = scoreTier(pick.score);
  draftToastDot.style.setProperty("--toast-dot-color", tierColors[tier]);
  draftToastText.textContent = `${pick.attribute.label}: ${pick.player.name} · ${pick.score}`;
  draftToast.hidden = false;
  requestAnimationFrame(() => draftToast.classList.add("is-visible"));
  clearTimeout(draftToastTimer);
  draftToastTimer = setTimeout(() => {
    draftToast.classList.remove("is-visible");
    draftToastTimer = setTimeout(() => { draftToast.hidden = true; }, 200);
  }, 2400);
}

// ===== BARS =====
function renderBar(label, value) {
  return `<div class="bar"><span>${label}</span><span class="track"><span class="fill" style="width:${value}%"></span></span><span>${value}</span></div>`;
}

// ===== CARD RENDERING =====
function renderCards(animate) {
  cards.classList.remove("is-rolling");
  cards.innerHTML = "";
  currentTeamEra.players.forEach((playerData, index) => {
    const score  = playerData.ratings[currentAttribute.key];
    const isBlind = gameMode === "blind" || gameMode === "daily";
    const card = document.createElement("button");
    card.className = animate ? "card is-dealing" : "card";
    card.type = "button";
    if (animate) {
      card.style.animationDelay = `${index * 45}ms`;
      card.addEventListener("animationend", () => {
        card.classList.remove("is-dealing");
        card.style.animationDelay = "";
      }, { once: true });
    }
    card.innerHTML = `
      <div class="card-art">
        <span class="jersey">${playerData.number}</span>
        <span class="attribute-score ${isBlind ? "is-hidden" : ""}">${currentAttribute.short}<span>${isBlind ? "??" : score}</span></span>
      </div>
      <div class="card-body">
        <h3>${playerData.name}</h3>
        <p class="meta">${currentTeamEra.era} ${currentTeamEra.team}</p>
        ${isBlind
          ? `<div class="blind-note">Ratings hidden until selected</div>`
          : `<div class="bars">
               ${renderBar(currentAttribute.label, score)}
               ${renderBar("Pace", playerData.ratings.pace)}
               ${renderBar("Vision", playerData.ratings.vision)}
             </div>`
        }
      </div>
    `;
    card.addEventListener("click", () => draft(playerData));
    cards.append(card);
  });
}

// ===== LOCK ROUND =====
function lockRound(token, animate) {
  if (token !== rollToken) return;
  prompt.classList.remove("is-rolling");
  prompt.innerHTML =
    `<span class="roll-team">${currentTeamEra.era} ${currentTeamEra.team}</span>` +
    `<span class="roll-div">/</span>` +
    `<span class="roll-attr">${currentAttribute.label}</span>`;
  if (animate) {
    prompt.classList.remove("is-locked");
    void prompt.offsetWidth;
    prompt.classList.add("is-locked");
  }
  renderCards(animate);
  roundLocked = true;
  updateRespinButtons();
}

// ===== RENDER ROUND =====
function renderRound() {
  if (round >= runAttributes.length) { finish(); return; }
  currentAttribute = runAttributes[round];
  currentTeamEra = (gameMode === "daily" && dailyData)
    ? dailyData.rounds[round].teamEra
    : pickTeamEra();
  roundLabel.textContent = `Round ${round + 1} of ${runAttributes.length}`;
  context.textContent = "";
  modeLabel.textContent =
    gameMode === "daily"  ? `Daily #${getDailyNumber()} · Blind`
    : gameMode === "blind"  ? "Blind mode: ratings reveal after your pick."
    :                         "Classic mode: ratings are visible before you pick.";
  roundLocked = false;
  if (respinBar) respinBar.hidden = false;
  updateRespinButtons();

  const token = ++rollToken;
  if (prefersReducedMotion()) {
    prompt.classList.remove("is-rolling", "is-locked");
    lockRound(token, false);
    return;
  }
  prompt.classList.remove("is-locked");
  prompt.classList.add("is-rolling");
  cards.classList.add("is-rolling");
  cards.innerHTML = currentTeamEra.players.map(() => `<div class="card-skel" aria-hidden="true"></div>`).join("");

  const steps = [50, 60, 75, 95, 125, 170, 230];
  let i = 0;
  const tick = () => {
    if (token !== rollToken) return;
    if (i >= steps.length) { lockRound(token, true); return; }
    const t = teamEras[(Math.random() * teamEras.length) | 0];
    const a = attributes[(Math.random() * attributes.length) | 0];
    prompt.textContent = `${t.era} ${t.team} / ${a.label}`;
    setTimeout(tick, steps[i++]);
  };
  tick();
}

// ===== RESPINS =====
function teamsInSameEra() {
  if (!currentTeamEra) return [];
  return teamEras.filter(t => t.era === currentTeamEra.era && t !== currentTeamEra);
}
function sameTeamOtherEras() {
  if (!currentTeamEra) return [];
  return teamEras.filter(t => t.team === currentTeamEra.team && t.era !== currentTeamEra.era);
}
function statPool() { return runAttributes.slice(round + 1); }
function respinAvailable(type) {
  if (!roundLocked || respinsUsed[type]) return false;
  if (type === "team")      return teamsInSameEra().length > 0;
  if (type === "era")       return sameTeamOtherEras().length > 0;
  if (type === "attribute") return statPool().length > 0;
  return false;
}
function updateRespinButtons() {
  [["era", respinEraBtn], ["team", respinTeamBtn], ["attribute", respinAttrBtn]].forEach(([type, btn]) => {
    if (!btn) return;
    btn.disabled = !respinAvailable(type);
    btn.classList.toggle("is-used", respinsUsed[type]);
  });
}
function relayRound() {
  const token = ++rollToken;
  prompt.classList.remove("is-rolling");
  cards.classList.remove("is-rolling");
  lockRound(token, true);
}
function respinEra()  {
  if (!respinAvailable("era")) return;
  currentTeamEra = pickRandom(sameTeamOtherEras());
  respinsUsed.era = true;
  relayRound();
}
function respinTeamFn() {
  if (!respinAvailable("team")) return;
  currentTeamEra = pickRandom(teamsInSameEra());
  respinsUsed.team = true;
  relayRound();
}
function respinAttribute() {
  if (!respinAvailable("attribute")) return;
  const target = pickRandom(statPool());
  const swapIndex = runAttributes.indexOf(target);
  [runAttributes[round], runAttributes[swapIndex]] = [runAttributes[swapIndex], runAttributes[round]];
  currentAttribute = runAttributes[round];
  respinsUsed.attribute = true;
  relayRound();
}
if (respinEraBtn)  respinEraBtn.addEventListener("click", respinEra);
if (respinTeamBtn) respinTeamBtn.addEventListener("click", respinTeamFn);
if (respinAttrBtn) respinAttrBtn.addEventListener("click", respinAttribute);

// ===== DRAFT =====
function draft(playerData) {
  const score = playerData.ratings[currentAttribute.key];
  const pick  = { attribute: currentAttribute, player: playerData, teamEra: currentTeamEra, score };
  build[currentAttribute.key] = pick;
  round += 1;
  scoreEl.textContent = calculateScore() ?? "--";
  renderBuildList();
  updateBody(pick);
  renderRound();
}

// ===== ARCHETYPE =====
function makeArchetype(values) {
  const top = [...values].sort((a, b) => b.score - a.score).slice(0, 2);
  return `${top[0]?.attribute.label ?? "Complete"}-${top[1]?.attribute.label ?? "All-around"} build`;
}

// ===== FINISH =====
function finish() {
  roundLocked = false;
  if (respinBar) respinBar.hidden = true;
  updateRespinButtons();

  const score    = calculateScore();
  const values   = attributes.map(a => build[a.key]);
  const tier     = getTier(score);
  const archetype = makeArchetype(values);
  const weakSpot = [...values].sort((a, b) => a.score - b.score)[0];
  const bestPick = [...values].sort((a, b) => b.score - a.score)[0];

  scoreEl.textContent   = score;
  roundLabel.textContent = "Build complete";
  prompt.textContent     = `${score} — ${tier}`;
  context.textContent    = score === 100
    ? `You built the impossible footballer: ${archetype}.`
    : `${archetype}. Weakest link: ${weakSpot.attribute.label} (${weakSpot.score}).`;

  cards.className = "cards is-result";
  cards.innerHTML = "";
  attributes.forEach(attr => {
    const pick = build[attr.key];
    if (!pick) return;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-art">
        <div class="jersey">${pick.player.number}</div>
        <div class="attribute-score">
          <span>${pick.score}</span>
          ${pick.attribute.label}
        </div>
      </div>
      <div class="card-body">
        <h3>${pick.player.name}</h3>
        <p class="meta">${pick.teamEra.era} ${pick.teamEra.team}</p>
      </div>
    `;
    cards.appendChild(card);
  });

  result.hidden = false;
  if (gameMode !== "daily") savePB(gameMode, score);
  updatePBDisplay();

  if (resultBreakdown) {
    if (score === 100)      resultBreakdown.textContent = "Perfect build. Nobody does this.";
    else if (score >= 94)   resultBreakdown.textContent = `Held back: ${weakSpot.attribute.label} (${weakSpot.score}) · Lifted by: ${bestPick.attribute.label} (${bestPick.score}) · You're in rare air.`;
    else if (score >= 86)   resultBreakdown.textContent = `Held back: ${weakSpot.attribute.label} (${weakSpot.score}) · Lifted by: ${bestPick.attribute.label} (${bestPick.score}) · Solid build. Most don't get here.`;
    else if (score >= 80)   resultBreakdown.textContent = `Held back: ${weakSpot.attribute.label} (${weakSpot.score}) · Lifted by: ${bestPick.attribute.label} (${bestPick.score}) · A starting-11 player. Keep pushing.`;
    else                    resultBreakdown.textContent = `Held back: ${weakSpot.attribute.label} (${weakSpot.score}) · Lifted by: ${bestPick.attribute.label} (${bestPick.score})`;
    resultBreakdown.hidden = false;
  }

  if (gameMode === "daily") {
    const todayStr = getTodayStr();
    saveDailyResult(todayStr, score, tier);
    updateDailyCard();
    resultTitle.textContent = `Daily — ${score}: ${tier}`;
    resultCopy.textContent  = score === 100
      ? `You built the impossible footballer: ${archetype}. Daily perfection.`
      : `${archetype}. Daily complete. Come back tomorrow for a new challenge.`;
    showResultCountdown();
  } else {
    resultTitle.textContent = `${score}: ${tier}`;
    resultCopy.textContent  = score === 100
      ? `You built the impossible footballer: ${archetype}. No weak spots, no era can stop this.`
      : `${archetype}. Keep chasing.`;
    hideResultCountdown();
  }
}

// ===== RESET =====
function reset() {
  round = 0;
  build = {};
  runAttributes  = shuffle(attributes);
  currentTeamEra = null;
  currentAttribute = null;
  result.hidden  = true;
  scoreEl.textContent = "--";
  cards.className = "cards";
  respinsUsed = { era: false, team: false, attribute: false };
  parts.forEach(p => { p.classList.remove("is-new", "is-current"); delete p.dataset.tier; });
  renderBuildList();
  updateBody(null);
  renderRound();
}

// ===== SHOW GAME =====
function showGame(mode) {
  gameMode = mode;
  modeScreen.hidden = true;
  gameGrid.hidden   = false;
  result.hidden     = true;
  if (mode === "daily") {
    const todayStr = getTodayStr();
    const history  = getDailyHistory();
    if (history[todayStr]) {
      // Already played — show replay screen
      result.hidden = false;
      gameGrid.hidden = true;
      const entry = history[todayStr];
      scoreEl.textContent = entry.score;
      resultTitle.textContent = `Daily — ${entry.score}: ${entry.tier}`;
      resultCopy.textContent  = "You've already played today's Daily. Come back tomorrow!";
      if (resultBreakdown) resultBreakdown.hidden = true;
      showResultCountdown();
      return;
    }
    dailyData = generateDailyData(todayStr);
    runAttributes = dailyData.rounds.map(r => r.attribute);
  } else {
    dailyData = null;
    runAttributes = shuffle(attributes);
  }
  round = 0;
  build = {};
  currentTeamEra = null;
  currentAttribute = null;
  respinsUsed = { era: false, team: false, attribute: false };
  scoreEl.textContent = "--";
  cards.className = "cards";
  parts.forEach(p => { p.classList.remove("is-new", "is-current"); delete p.dataset.tier; });
  renderBuildList();
  updateBody(null);
  renderRound();
}

// ===== MODE BUTTONS =====
document.querySelectorAll("[data-mode]").forEach(btn => {
  btn.addEventListener("click", () => showGame(btn.dataset.mode));
});

// ===== BACK / RESET =====
document.getElementById("backButton").addEventListener("click", () => {
  rollToken++;
  gameGrid.hidden   = false;
  result.hidden     = true;
  modeScreen.hidden = false;
  gameGrid.hidden   = true;
  window.scrollTo(0, 0);
  updateDailyCard();
  updatePBDisplay();
});
document.getElementById("resetButton").addEventListener("click", () => {
  if (!result.hidden) { result.hidden = true; }
  reset();
});
document.getElementById("playAgainBtn").addEventListener("click", () => {
  result.hidden = true;
  reset();
});
document.getElementById("logoHome").addEventListener("click", () => {
  rollToken++;
  gameGrid.hidden   = true;
  result.hidden     = true;
  modeScreen.hidden = false;
  window.scrollTo(0, 0);
  updateDailyCard();
  updatePBDisplay();
});

// ===== HELP MODAL =====
const helpModal  = document.getElementById("helpModal");
const helpClose  = document.getElementById("helpClose");
function openHelp()  { helpModal.hidden = false; }
function closeHelp() { helpModal.hidden = true; }
document.getElementById("helpButton").addEventListener("click",    openHelp);
document.getElementById("helpButtonTop").addEventListener("click", openHelp);
helpClose.addEventListener("click", closeHelp);
helpModal.addEventListener("click", e => { if (e.target === helpModal) closeHelp(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !helpModal.hidden) closeHelp(); });

// ===== SHARE MODAL =====
const shareModal  = document.getElementById("shareModal");
const shareModalClose = document.getElementById("shareModalClose");
const shareCardRows   = document.getElementById("shareCardRows");
const shareCardScore  = document.getElementById("shareCardScore");
const shareCardTier   = document.getElementById("shareCardTier");
const shareBtnX    = document.getElementById("shareBtnX");
const shareBtnCopy = document.getElementById("shareBtnCopy");

function openShareModal() {
  const score = calculateScore();
  const tier  = getTier(score);
  shareCardScore.textContent = score ?? "--";
  shareCardTier.textContent  = tier  ?? "--";
  shareCardRows.innerHTML = attributes.map(attr => {
    const pick = build[attr.key];
    if (!pick) return "";
    return `<div class="share-card-row">
      <span class="share-card-row-attr">${attr.short}</span>
      <span class="share-card-row-player">${esc(pick.player.name)}</span>
      <span class="share-card-row-score">${pick.score}</span>
    </div>`;
  }).join("");
  if (radarShare) radarShare.innerHTML = buildRadarContent(60);
  shareModal.hidden = false;
}
function closeShareModal() { shareModal.hidden = true; }
document.getElementById("shareButton").addEventListener("click", openShareModal);
shareModalClose.addEventListener("click", closeShareModal);
shareModal.addEventListener("click", e => { if (e.target === shareModal) closeShareModal(); });

function buildShareText(score, tier) {
  const lines = attributes.map(a => {
    const p = build[a.key];
    return p ? `${a.short}: ${p.player.name} (${p.score})` : null;
  }).filter(Boolean);
  return `GOAT Lab Football — ${score} · ${tier}\n${lines.join("\n")}\nplaygoatlab.com/Football`;
}

shareBtnX.addEventListener("click", () => {
  const score = calculateScore();
  const tier  = getTier(score);
  const tweet = `I built a ${score} (${tier}) footballer in GOAT Lab Football! 🏆⚽ Can you beat it?`;
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}&url=${encodeURIComponent("https://playgoatlab.com/Football")}`,
    "_blank", "noopener,noreferrer"
  );
});
shareBtnCopy.addEventListener("click", async () => {
  const score = calculateScore();
  const tier  = getTier(score);
  const text  = buildShareText(score, tier);
  try {
    await navigator.clipboard.writeText(text);
    shareBtnCopy.textContent = "Copied!";
    setTimeout(() => { shareBtnCopy.textContent = "Copy"; }, 1400);
  } catch {
    shareBtnCopy.textContent = "Failed";
    setTimeout(() => { shareBtnCopy.textContent = "Copy"; }, 1400);
  }
});

// ===== SETTINGS / THEME =====
const settingsBtn  = document.getElementById("settingsBtn");
const settingsMenu = document.getElementById("settingsMenu");
const themeLightBtn = document.getElementById("themeLightBtn");
const themeDarkBtn  = document.getElementById("themeDarkBtn");

settingsBtn.addEventListener("click", e => {
  e.stopPropagation();
  const open = settingsMenu.hidden;
  settingsMenu.hidden = !open;
  settingsBtn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", e => {
  if (!settingsMenu.hidden && !settingsMenu.contains(e.target) && e.target !== settingsBtn) {
    settingsMenu.hidden = true;
    settingsBtn.setAttribute("aria-expanded", "false");
  }
});

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("goatlab_football_theme", t); } catch {}
  themeLightBtn.setAttribute("aria-pressed", String(t === "light"));
  themeDarkBtn.setAttribute("aria-pressed",  String(t === "dark"));
}
const savedTheme = (() => { try { return localStorage.getItem("goatlab_football_theme"); } catch { return null; } })();
applyTheme(savedTheme === "dark" ? "dark" : "light");
themeLightBtn.addEventListener("click", () => applyTheme("light"));
themeDarkBtn.addEventListener("click",  () => applyTheme("dark"));

// ===== PERSONAL BEST =====
const PB_KEY = "goatlab_football_pb";
function getPB() { try { return JSON.parse(localStorage.getItem(PB_KEY) || "{}"); } catch { return {}; } }
function savePB(mode, score) {
  const pb = getPB();
  if (!pb[mode] || score > pb[mode]) {
    pb[mode] = score;
    try { localStorage.setItem(PB_KEY, JSON.stringify(pb)); } catch {}
  }
}
function updatePBDisplay() {
  const pb = getPB();
  const pbClassic = document.getElementById("pbClassic");
  const pbBlind   = document.getElementById("pbBlind");
  if (pbClassic) { if (pb.classic) { pbClassic.textContent = `Personal Best ${pb.classic}`; pbClassic.hidden = false; } else pbClassic.hidden = true; }
  if (pbBlind)   { if (pb.blind)   { pbBlind.textContent   = `Personal Best ${pb.blind}`;   pbBlind.hidden   = false; } else pbBlind.hidden   = true; }
}

// ===== RESULT COUNTDOWN =====
function showResultCountdown() {
  const rc = document.getElementById("resultCountdown");
  if (!rc) return;
  const span = rc.querySelector(".js-countdown");
  if (span) span.textContent = getCountdownStr();
  rc.hidden = false;
}
function hideResultCountdown() {
  const rc = document.getElementById("resultCountdown");
  if (rc) rc.hidden = true;
}
function getCountdownStr() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const totalMins = Math.floor((midnight - now) / 60000);
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
function tickCountdown() {
  const txt = getCountdownStr();
  document.querySelectorAll(".js-countdown").forEach(el => { el.textContent = txt; });
}
setInterval(tickCountdown, 60000);

// ===== DAILY SYSTEM =====
const DAILY_KEY = "goatlab_football_daily_v1";

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function getDailyNumber(dateStr = getTodayStr()) {
  const start = new Date("2026-07-01T12:00:00");
  const cur   = new Date(dateStr + "T12:00:00");
  return Math.max(1, Math.floor((cur - start) / 86400000) + 1);
}
function strToSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0;
  return Math.abs(h) || 1;
}
function mulberry32(seed) {
  return function() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function seededShuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function generateDailyData(dateStr) {
  const rng = mulberry32(strToSeed(dateStr));
  const dailyAttrs = seededShuffle([...attributes], rng);
  const rounds = dailyAttrs.map(() => ({
    attribute: dailyAttrs[rounds?.length ?? 0],
    teamEra: teamEras[Math.floor(rng() * teamEras.length)],
  }));
  // Re-generate properly
  const attrs2 = seededShuffle([...attributes], mulberry32(strToSeed(dateStr)));
  const rng2   = mulberry32(strToSeed(dateStr + "_teams"));
  return {
    rounds: attrs2.map(attr => ({
      attribute: attr,
      teamEra: teamEras[Math.floor(rng2() * teamEras.length)],
    })),
  };
}
function getDailyHistory() { try { return JSON.parse(localStorage.getItem(DAILY_KEY) || "{}"); } catch { return {}; } }
function saveDailyResult(dateStr, score, tier) {
  const h = getDailyHistory();
  h[dateStr] = { score, tier };
  try { localStorage.setItem(DAILY_KEY, JSON.stringify(h)); } catch {}
}
function getDailyStreak(history, todayStr) {
  let streak = 0;
  const d = new Date(todayStr + "T12:00:00Z");
  while (true) {
    const k = `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}-${String(d.getUTCDate()).padStart(2,"0")}`;
    if (!history[k]) break;
    streak++;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return streak;
}

const dailyCardBtn    = document.querySelector("[data-mode='daily']");
const dailyStatusEl   = document.getElementById("dailyStatus");
const dailyStreakEl   = document.getElementById("dailyStreak");
const dailySubtitleEl = document.getElementById("dailySubtitle");
const dailyTagEl      = document.getElementById("dailyTag");

function updateDailyCard() {
  if (!dailyStatusEl) return;
  if (dailyTagEl) dailyTagEl.textContent = `Daily #${getDailyNumber()}`;
  const todayStr  = getTodayStr();
  const history   = getDailyHistory();
  const entry     = history[todayStr];
  const streak    = getDailyStreak(history, todayStr);

  if (entry) {
    dailyStatusEl.innerHTML = `${entry.score} · ${getTier(entry.score)}<span class="daily-comeback">Next challenge in <span class="js-countdown">${getCountdownStr()}</span></span>`;
    dailyStatusEl.dataset.done = "true";
    if (dailyCardBtn) {
      const viewBtn = dailyCardBtn.querySelector(".daily-view-label");
      if (!viewBtn) {
        const label = document.createElement("span");
        label.className = "daily-view-label";
        label.textContent = "View & Share →";
        dailyCardBtn.appendChild(label);
      }
    }
  } else {
    dailyStatusEl.textContent = "Play today →";
    delete dailyStatusEl.dataset.done;
  }

  if (dailyStreakEl) {
    if (streak >= 1) { dailyStreakEl.textContent = `🔥 ${streak}-day streak`; dailyStreakEl.hidden = false; }
    else if (entry)  { dailyStreakEl.textContent = "Start a streak tomorrow"; dailyStreakEl.hidden = false; }
    else               dailyStreakEl.hidden = true;
  }
  if (dailySubtitleEl && !entry)
    dailySubtitleEl.textContent = "Blind · same draft for everyone · one attempt";
}

// ===== INIT =====
updateDailyCard();
updatePBDisplay();
renderBuildList();
updateBody(null);

window.addEventListener("beforeunload", e => {
  if (!gameGrid.hidden && result.hidden && round > 0) {
    e.preventDefault();
    e.returnValue = "";
  }
});
