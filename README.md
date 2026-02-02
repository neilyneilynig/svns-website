<p align="center">
  <img src="assets/images/logo.svg" alt="SVNS Logo" width="200">
</p>

<h1 align="center">SVNS</h1>

<p align="center">
  <strong>A stunning cyberpunk landing page template with 3D effects</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#demo">Demo</a> •
  <a href="#installation">Installation</a> •
  <a href="#customization">Customization</a> •
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-purple.svg" alt="License">
  <img src="https://img.shields.io/badge/version-1.0.0-cyan.svg" alt="Version">
  <img src="https://img.shields.io/badge/PRs-welcome-pink.svg" alt="PRs Welcome">
</p>

---

<!-- Add your own screenshot here after deploying -->
<!-- <p align="center">
  <img src="assets/images/preview.png" alt="SVNS Preview" width="100%">
</p> -->

## ✨ Features

- 🎨 **Stunning Cyberpunk Design** — Neon gradients, glass morphism, and dark aesthetics
- 🌐 **3D Animated Background** — Interactive Three.js scene with floating geometric shapes
- ⚡ **Smooth Animations** — GSAP-powered scroll animations and micro-interactions
- 📱 **Fully Responsive** — Looks great on desktop, tablet, and mobile
- 🎯 **Easy to Customize** — CSS variables and config file for quick theming
- 🚀 **Performance Optimized** — Lightweight and fast-loading
- 🔧 **Zero Build Required** — Just HTML, CSS, and JS — no complex tooling needed

## 🎬 Demo

[View Live Demo →](https://your-demo-url.com)

## 🚀 Installation

### Option 1: Download

1. Download or clone this repository
2. Open `index.html` in your browser
3. That's it!

### Option 2: Clone with Git

```bash
git clone https://github.com/yourusername/svns-website.git
cd svns-website
```

### Option 3: Use with npm (for dev server)

```bash
npm install
npm start
```

This starts a local development server with live reload.

## 🎨 Customization

### Quick Theme Changes

Edit `js/config.js` to customize colors, branding, and features:

```javascript
const SVNS_CONFIG = {
    brand: {
        name: 'YOUR BRAND',
        tagline: 'Your Amazing Tagline',
    },
    colors: {
        neonPurple: '#a855f7',  // Primary accent
        neonCyan: '#06b6d4',    // Secondary accent
        neonPink: '#ec4899',    // Tertiary accent
        darkBg: '#0a0a0f',      // Background
    },
    // ... more options
};
```

### CSS Variables

You can also directly modify `css/style.css`:

```css
:root {
    --neon-purple: #a855f7;
    --neon-cyan: #06b6d4;
    --neon-pink: #ec4899;
    --neon-blue: #3b82f6;
    --dark-bg: #0a0a0f;
}
```

### Content Sections

The template includes these sections (easily add/remove in `index.html`):

| Section | Description |
|---------|-------------|
| Hero | Full-screen landing with 3D background |
| About | Three feature cards with glass morphism |
| Features | Six service/feature cards with numbers |
| Gallery | Project showcase grid |
| Contact | Contact form with floating labels |

### 3D Scene Options

Customize the Three.js background in `js/config.js`:

```javascript
scene: {
    enabled: true,           // Toggle 3D background
    shapeCount: 15,          // Number of floating shapes
    particleCount: 1000,     // Background particles
    mouseSensitivity: 5,     // Camera follows cursor
}
```

### Form Integration

Connect the contact form to your backend:

```javascript
contact: {
    actionUrl: 'https://formspree.io/f/your-form-id',
    successMessage: 'Thanks! We\'ll be in touch.',
}
```

Works with: Formspree, Netlify Forms, Getform, or your own API.

## 📁 Project Structure

```
svns-website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles with CSS variables
├── js/
│   ├── config.js       # Easy customization options
│   └── main.js         # Three.js scene & animations
├── assets/
│   ├── images/         # Your images go here
│   └── favicon.svg     # Site favicon
├── package.json        # npm scripts (optional)
└── README.md
```

## 🛠 Tech Stack

- **Three.js** — 3D graphics and WebGL
- **GSAP** — Professional-grade animations
- **CSS3** — Modern styling with custom properties
- **Vanilla JS** — No framework dependencies

## 📦 Dependencies

All dependencies are loaded via CDN by default:

- [Three.js](https://threejs.org/) (r128)
- [GSAP](https://greensock.com/gsap/) (3.12.2)
- [Google Fonts](https://fonts.google.com/) (Orbitron, Inter)

For local development, run `npm install` to get optional dev dependencies.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

WebGL required for 3D effects (falls back gracefully).

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

**Free for personal and commercial use.** Attribution appreciated but not required.

---

<p align="center">
  Made with 💜 and way too much neon
</p>

<p align="center">
  <a href="https://github.com/yourusername/svns-website">⭐ Star this repo</a> if you found it useful!
</p>
