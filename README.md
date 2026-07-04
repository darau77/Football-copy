# ⚽ GOAT Lab — Football Edition

Build the perfect footballer from the history of the game.

Pull legends and iconic squads from across decades — Galáctico-era Real Madrid, Pep's Barça, Klopp's Liverpool, Maradona's Argentina, and more — and assemble your ultimate XI using real stat ratings (pace, shooting, passing, dribbling, defending, physicality, heading, vision, mentality) for every player.

## 💡 Inspiration

This project is inspired by and modeled after **[GOAT Lab](https://github.com/eashmore1/goat-lab)** by [eashmore1](https://github.com/eashmore1) — the same concept, but built for basketball ("Build the perfect hooper from basketball history"). This repo takes that same idea and brings it to football/soccer, with its own dataset of iconic teams, eras, and players. Big credit to the original for the concept — go check it out if you're a hoops fan: [goat-lab.vercel.app](https://goat-lab.vercel.app).

## 🏆 What's Inside

The core dataset (`teamEras`) is organized by **team era** — a specific club or national team squad from a specific golden period — each with a full 15-player roster and 9 attribute ratings per player. Eras currently include:

- Real Madrid (2000s Galácticos, 2010s Cristiano era)
- Barcelona (2009 Guardiola tiki-taka, 2015 MSN trio)
- Manchester United (1999 Treble, 2007 young Ronaldo)
- Liverpool (2019 Klopp era)
- Juventus (2013 Conte, 2018 CR7 era)
- PSG (2017 MCN, 2021 Messi-Neymar-Mbappé)
- Bayern Munich (2013 treble winners, 2020 sextuple winners)
- Brazil, Argentina, Spain, Portugal, Croatia, France, Germany national teams
- AC Milan, Inter Milan, Napoli, Ajax, Arsenal, Chelsea, Atlético Madrid, Borussia Dortmund, Man City

...with more eras being added over time.

## 🧱 Data Structure

Each entry in `teamEras` looks like this:

```js
{
  era: "2019s",
  team: "Liverpool",
  note: "Klopp's Reds — Premier League champions, European champions, unstoppable high press.",
  players: [
    player("Mohamed Salah", 11, {
      pace: 96, shooting: 96, passing: 80, dribbling: 90,
      defending: 44, physicality: 76, heading: 68,
      vision: 86, mentality: 90
    }),
    // ...14 more players
  ],
}
```

Every squad has exactly 15 players, and every player has 9 attributes rated 0–100.

## 🚀 Getting Started

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

Then open the app in your browser and start building your all-time XI.

## 🤝 Contributing

Want to add a new team era? Follow the existing `player(name, number, stats)` format and make sure:
- Each squad has exactly 15 players
- Stats stay within 0–100
- No duplicate eras for the same team

PRs adding new iconic squads (Tottenham, Uruguay, 1974 Netherlands, 2006 Italy, etc.) are welcome!

## 📄 License

MIT — do whatever you want with it, just give credit where it's due (both to this repo and to the original [GOAT Lab](https://github.com/eashmore1/goat-lab) that inspired it).
