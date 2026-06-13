# Mouad — Portfolio Website

A clean, dark, minimal personal portfolio built with pure HTML, CSS, and JavaScript. No frameworks, no build step — just open and edit.

## 🗂 Structure

```
mouad-portfolio/
├── index.html       # Main page (Hero, About, Projects, Skills, Blog, Contact)
├── resume.html      # Resume / CV page
├── css/
│   └── style.css    # All styles + design tokens
├── js/
│   └── main.js      # Scroll effects, nav, form
└── assets/          # Put your images here
```

## ✏️ How to customize

### Your info
1. Open `index.html` and search for `Mouad` — replace with your name
2. Update the `<meta>` title tag
3. Edit the hero tagline, bio, and section content
4. Update social links in the Contact section and footer

### Projects
Find the `.project-card` blocks in `index.html`. For each:
- Replace `placeholder-img` div with `<img src="assets/your-screenshot.png" alt="...">`
- Update the title, tags, description, and links

### Blog posts
Find the `.blog-card` blocks and update date, tag, title, and link.

### Resume
Edit `resume.html` — fill in experience, education, skills, and languages.

### Colors
All colors live in `css/style.css` under `:root`. The accent color is `--accent: #c8f04b`. Change it to anything you want.

### Fonts
Loaded from Google Fonts. Change the `<link>` in `<head>` and update `--font-display` / `--font-body` in the CSS tokens.

## 🚀 Deploy

### Netlify (easiest)
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → New site from Git → pick your repo
3. Done — auto-deploys on every push

### GitHub Pages
1. Go to repo Settings → Pages
2. Source: Deploy from a branch → `main` → `/root`
3. Your site will be at `https://yourusername.github.io/mouad-portfolio`

## 📬 Contact Form
The form in `index.html` currently shows a success state on submit. To make it actually send emails, wire it to one of:
- [Formspree](https://formspree.io) — free, just change the form action
- [EmailJS](https://emailjs.com) — client-side email sending
- Your own backend endpoint

## 📄 License
MIT — use it however you like.
