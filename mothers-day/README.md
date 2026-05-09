# 💖 Happy Mother's Day Amma — Webpage Project

A dreamy, cinematic, emotional Mother's Day webpage made with pure love for Amma.

---

## 📁 Project Folder Structure

```
mothers-day/
├── index.html        ← Main webpage
├── style.css         ← All styles (pastel, glassmorphism, animations)
├── script.js         ← All interactivity (gallery, music, effects)
├── README.md         ← This file
├── images/           ← 📸 Put your PHOTOS here
├── videos/           ← 🎬 Put your VIDEOS here
└── music/            ← 🎵 Put your AUDIO files here
```

---

## 🚀 How to Run (VS Code + Live Server)

1. **Open the folder** in VS Code:
   ```
   File → Open Folder → select the `mothers-day` folder
   ```

2. **Install Live Server** (if not already):
   - Click the Extensions icon (left sidebar)
   - Search: `Live Server` by Ritwick Dey
   - Click Install

3. **Start the site:**
   - Right-click `index.html` in the Explorer
   - Select **"Open with Live Server"**
   - Your browser opens automatically 🎉

---

## 📸 How to Add Your Photos

1. Copy your photos into the `/images` folder
2. Open `script.js` in VS Code
3. Find the `PHOTOS` section near the top (around line 10):

```js
const PHOTOS = [
  // { src: "images/photo1.jpg", caption: "My beautiful Amma 💖" },
];
```

4. Uncomment and edit the lines with your actual filenames:

```js
const PHOTOS = [
  { src: "images/WhatsApp_Image_2026-05-10_at_12_17_50_AM.jpeg", caption: "My beautiful Amma 💖" },
  { src: "images/WhatsApp_Image_2026-05-10_at_12_18_04_AM.jpeg", caption: "Us together 🌸" },
  { src: "images/WhatsApp_Image_2026-05-10_at_12_18_05_AM.jpeg", caption: "A cherished memory ✨" },
  // Add as many as you like!
];
```

> ✅ Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

---

## 🎬 How to Add Your Videos

1. Copy your videos into the `/videos` folder
2. Open `script.js` and find the `VIDEOS` section:

```js
const VIDEOS = [
  // { src: "videos/video1.mp4", title: "A Special Moment", caption: "Pure joy 💕" },
];
```

3. Edit with your actual filenames:

```js
const VIDEOS = [
  { src: "videos/WhatsApp_Video_2026-05-10.mp4", title: "Our Memories", caption: "Forever in my heart 💕" },
];
```

> ✅ Supported formats: `.mp4`, `.webm`

---

## 🎵 How to Add Music

1. Copy audio files into the `/music` folder
2. Open `script.js` and find the `TRACKS` section:

```js
const TRACKS = [
  // { src: "music/song1.mp3", title: "Our Song 💖" },
];
```

3. Edit with your actual filenames:

```js
const TRACKS = [
  { src: "music/amma_song.mp3", title: "For Amma 💖" },
  { src: "music/lullaby.mp3", title: "Lullaby of Love 🎶" },
];
```

> ✅ Supported formats: `.mp3`, `.ogg`, `.wav`

---

## ✏️ How to Customize the Letter

Open `script.js` and find the `LETTER_TEXT` section:

```js
const LETTER_TEXT = `Amma,

No words will ever be enough...
`;
```

Edit this text to write your own personal letter to your Amma.

---

## 🎨 How to Change the Name

The footer says **"Made with endless love by your daughter Gopika 💖"**

To change the name, open `index.html` and find:

```html
Made with endless love by your daughter <strong>Gopika 💖</strong>
```

Replace `Gopika` with your name.

---

## 🌓 Features

| Feature | Description |
|--------|-------------|
| 💖 Loading Screen | Animated heart with petal shower |
| 🌟 Hero Section | Full-screen with floating hearts |
| 💬 Quotes | 6 emotional quote cards |
| 📷 Gallery | Pinterest-style with fullscreen popup |
| 🎬 Videos | Cinematic cards with modal player |
| 🃏 Flip Cards | 6 "Reasons I Love You" flip cards |
| ✉️ Letter | Handwritten paper aesthetic, typing animation |
| 🎵 Music Player | Custom player with progress bar |
| ⏳ Timeline | Childhood → School → Teen → Today |
| 🌸 Final Section | Falling petals, heart burst button |
| 🌙 Theme Toggle | Light/dark pastel toggle |
| ✨ Particles | Floating background sparkles |
| 🖱️ Cursor Glow | Soft cursor glow effect |
| 📱 Responsive | Works on mobile and desktop |

---

## 💡 Tips

- Photos look best at at least **800×800px**
- For the **hero background**: put a photo named `hero-bg.jpg` in `/images`, then uncomment the `<img>` line in `index.html` (inside the `.hero-bg` div)
- For a **hero video**: put a video named `hero-bg.mp4` in `/videos`, then uncomment the `<video>` line instead
- The letter types automatically when you scroll to it — no action needed

---

## 🛠️ Built With

- Pure **HTML5**
- Pure **CSS3** (glassmorphism, animations, CSS variables)
- Pure **JavaScript** (no frameworks, no libraries)
- Google Fonts: Playfair Display, Cormorant Garamond, Sacramento

---

Made with endless love 💖
