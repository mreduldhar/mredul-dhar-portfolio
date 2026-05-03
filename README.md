# 🚀 Mredul Kanthy Dhar — Personal Portfolio (Vite + React)

A modern, animated developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 📁 Folder Structure

```
portfolio-vite/
├── index.html              ← Vite entry HTML (project root, not /public)
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx            ← Vite entry point
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar/
    │   ├── Hero/
    │   ├── About/
    │   ├── Skills/
    │   ├── Education/
    │   ├── Experience/
    │   ├── Projects/
    │   ├── Contact/
    │   └── Footer/
    ├── pages/
    │   ├── Home.jsx
    │   └── ProjectDetail.jsx
    ├── data/
    │   └── portfolioData.js   
    ├── hooks/
    │   └── useScrollReveal.js
    └── utils/
        └── animations.js
```

---

## 🛠️ Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev

# 3. Production build
npm run build

```

---

## 📦 Tech Stack

| Technology                  | Purpose                        |
|-----------------------------|--------------------------------|
| React 18                    | UI framework                   |
| **Vite 5**                  | Build tool & dev server        |
| React Router v6             | Client-side routing            |
| Framer Motion               | Animations & transitions       |
| Tailwind CSS 3              | Utility-first styling          |
| react-type-animation        | Typing effect in Hero          |
| react-countup               | Animated stat counters         |
| react-intersection-observer | Scroll trigger detection       |
| react-icons                 | Icon library                   |

---

## 🎨 Design Tokens

| Token     | Value      | Usage             |
|-----------|------------|-------------------|
| `--ink`   | `#0d0d0d`  | Background        |
| `--paper` | `#f5f0e8`  | Primary text      |
| `--accent`| `#c8ff00`  | Highlights, CTAs  |
| `--muted` | `#6b6b6b`  | Secondary text    |
| `--card`  | `#161616`  | Card backgrounds  |

Fonts: **Clash Display** · **Satoshi** · **JetBrains Mono**

---

Built with ❤️ by Mredul Kanthy Dhar
