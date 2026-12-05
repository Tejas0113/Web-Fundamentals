<div align="center">

# ♟️ Chess.Home — Chess.com Inspired Homepage

**A clean, responsive Chess.com-inspired homepage built from scratch with pure HTML5, CSS3 & Vanilla JavaScript.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-e11d48?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-None-141419?style=for-the-badge)

<br />

<img src="./demo.gif" alt="Chess.Home Interactive Website Demo" width="760" />

</div>

---

## ✨ Highlights

- **Chess.com-Inspired Layout** — Persistent left navigation sidebar, Hero section, interactive 8×8 Chessboard, 4 Feature Cards, Call-to-Action banner, and official website footer links.
- **Black, White & Crimson Theme** — Clean obsidian-black (`#0b0b0e`) and dark slate (`#141419`) surfaces paired with crisp white (`#ffffff`) and subtle crimson-red (`#e11d48`) highlights.
- **Interactive 8×8 Chessboard** — Uniform `1:1` squares rendered with custom Staunton SVG pieces, click-to-select & move interaction, move counter, and one-click **Reset Board**.
- **Live Countdown Timer** — Working `MM:SS` match clock synced to `1 min`, `5 min`, and `10 min` time controls that starts automatically on **Play Now** or your first move.
- **Mobile Responsive Navigation** — Collapsible `☰` hamburger menu drawer and single-column responsive layout for tablets and phones.
- **Working Footer Links** — Direct links to official [Chess.com](https://www.chess.com), [Twitter](https://x.com/chesscom), and [YouTube](https://www.youtube.com/@chess).

---

## 📸 Screenshots

| Desktop View | Mobile View |
| :---: | :---: |
| <img src="./screenshots/desktop-full.png" alt="Desktop Full Page" width="420" /> | <img src="./screenshots/mobile-view.png" alt="Mobile Responsive View" width="200" /> |

---

## 📁 Folder Structure

```text
Chess_Homepage_Tejas/
├── index.html                 # Semantic HTML5 layout (6 required sections)
├── css/
│   └── style.css              # Structured CSS Grid, Flexbox, theme & responsive rules
├── js/
│   └── script.js              # Interactive chessboard, timer, menu & auth handlers
├── images/
│   └── chess-assets/
│       ├── logo.svg           # Custom Chess.Home brand emblem
│       └── pieces/            # 12 custom Staunton SVG chess pieces
├── screenshots/
│   ├── desktop-hero.png
│   ├── desktop-full.png
│   └── mobile-view.png
├── demo.gif                   # Live website interaction demo
└── README.md                  # Project documentation
```

---

## 🚀 Quick Start

No build tools, frameworks, or package managers required:

```bash
# 1. Clone the repository
git clone https://github.com/Tejas0113/Web-Fundamentals.git

# 2. Navigate to the project folder
cd Web-Fundamentals/Chess_Homepage_Tejas

# 3. Open index.html in any browser
open index.html
```

Or serve locally with Python:

```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

---

## 🛠️ Built With

| Technology | Usage |
| :--- | :--- |
| **HTML5** | Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| **CSS3** | CSS Grid, Flexbox, hover transitions, and `@media` responsive breakpoints |
| **Vanilla JS** | DOM manipulation, chessboard state, `setInterval` countdown timer, and alerts |

---

<div align="center">
  <sub>Web Fundamentals Assignment 3 &amp; 4 • Built by <a href="https://github.com/Tejas0113">Tejas</a></sub>
</div>
