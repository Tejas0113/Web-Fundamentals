<div align="center">

# 🃏 Memory Card Game

**A clean, zero-dependency 2-round 3D memory card game in pure HTML, CSS & Vanilla JavaScript.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-None-be123c?style=flat-square)

<br /><br />

<img src="./demo.gif" alt="Memory Card Game Gameplay Demo" width="380" />

</div>

---

## ✨ Highlights

- **2 Progressive Rounds** — Start in **Round 1: Easy (`4×4`)** with 8 pairs, or step up to **Round 2: Hard (`5×4`)** with 10 pairs.
- **Smooth 3D Card Flips** — Built with CSS `perspective`, `transform-style: preserve-3d`, `backface-visibility: hidden`, and `rotateY(180deg)`.
- **Unbiased Fisher–Yates Shuffle** — Every round deals a fresh, mathematically uniform card layout.
- **Smart Board Lock** — Prevents double-clicking the same card and locks input during the `700ms` mismatch flip-back.
- **Controlled Round Progression** — Clearing Round 1 pops a win `alert()` and reveals **Move to Tough Round →** without forcing an auto-start.
- **Classy Crimson & White UI** — Soft blush gradient backdrop (`#fff5f5` → `#ffe4e6`), crisp white card container, and vibrant crimson (`#e11d48` / `#be123c`) tiles.

---

## 🎮 Rounds Overview

| Round | Mode | Grid | Pairs | Total Cards |
| :---: | :--- | :---: | :---: | :---: |
| **1** | Easy | `4 × 4` | `8` | `16` |
| **2** | Hard | `5 × 4` | `10` | `20` |

---

## 📁 Folder Structure

```text
mini-project/
├── index.html   # Semantic layout, round switcher, stats bar, and board container
├── style.css    # Crimson & white aesthetic, responsive grids, and 3D flip physics
├── script.js    # Fisher-Yates shuffle, flip/match logic, timer, and win alert
├── demo.gif     # Real gameplay preview (Easy 4×4 & Hard 5×4)
└── README.md    # Project documentation
```

---

## 🚀 Quick Start

No build tools, package managers, or local servers required:

```bash
# 1. Clone the repository
git clone https://github.com/Tejas0113/Web-Fundamentals.git

# 2. Open the mini-project folder
cd Web-Fundamentals/mini-project

# 3. Launch index.html in any browser
open index.html
```

---

## 🧠 How It Works

1. **Shuffle & Deal** — `shuffle()` runs Fisher–Yates over doubled `easyIcons` or `hardIcons` arrays and renders each `.card` into `#board`.
2. **Track Turn State** — The timer starts on the very first card click; each pair counts as `1` move.
3. **Match Evaluation** — Comparing `dataset.emoji` marks matching pairs in emerald (`#ecfdf5` / `#10b981`) or flips mismatches back after `700ms`.
4. **Win Flow** — Matching all pairs stops the timer, triggers a celebratory `alert()`, and unlocks the **Move to Tough Round →** button on Round 1.

---

<div align="center">
  <sub>Built with pure Web Fundamentals • Zero frameworks • Offline ready</sub>
</div>
