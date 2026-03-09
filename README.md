# 🚀 Lapercode — Personal Portfolio

> A clean, minimal **dark-mode** portfolio website built with pure HTML, CSS & JavaScript — no frameworks, no dependencies.

🌐 **Live Site:** [https://lapercode.github.io](https://lapercode.github.io)

---

## 👤 About

Hi, I'm **Nguyễn Hoàng Lập** (aka Lapercode) — a Software Developer who enjoys building things from web apps to games.

This portfolio showcases my projects and skills, including:

- 🚌 **Smart School Bus** — Real-time GPS tracking system
- 📚 **ZBooks** — PHP e-commerce bookstore
- 🎮 **2D Platformer Game** — Mario-style game built with Python & Pygame

---

## ✨ Features

- ⚡ Particle network animated background
- 🔡 Typing effect in Hero section
- 📱 Fully responsive (Mobile + Desktop)
- 🌑 Dark mode design
- 📬 Contact form
- ⬇️ Resume download button

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (Semantic tags) |
| Styling | CSS3 (Flexbox + Grid, CSS Variables) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Inter, Fira Code) |
| Hosting | GitHub Pages |

---

## 📁 Project Structure

```
portfolio/
├── index.html       # Main HTML file
├── style.css        # All styles
├── script.js        # JS logic (particles, typing, etc.)
├── assets/
│   ├── resume.pdf   # Your CV (add manually)
│   └── favicon.ico  # Site icon (add manually)
└── README.md
```

---

## 🚀 Cách chạy trên máy (Local)

### Cách 1 — VS Code + Live Server (Khuyến nghị)

```bash
# 1. Clone repo về máy
git clone https://github.com/LaperCode/lapercode.github.io.git

# 2. Mở thư mục bằng VS Code
cd lapercode.github.io
code .

# 3. Cài extension "Live Server" trong VS Code
# 4. Click chuột phải vào index.html → "Open with Live Server"
```

### Cách 2 — Mở file trực tiếp

```bash
# Clone về rồi mở thẳng file trong trình duyệt
git clone https://github.com/LaperCode/lapercode.github.io.git
# Sau đó double-click vào index.html
```

---

## 🌐 Deploy lên GitHub Pages

```bash
# 1. Tạo repo tên: <username>.github.io
#    Ví dụ: LaperCode.github.io

# 2. Push code lên
git init
git add .
git commit -m "🚀 Initial portfolio deploy"
git remote add origin https://github.com/LaperCode/LaperCode.github.io.git
git push -u origin main

# 3. Vào Settings → Pages → Source → main branch → Save
# 4. Truy cập: https://LaperCode.github.io
```

---

## 📝 Tuỳ chỉnh nhanh

| Muốn đổi | Sửa ở đâu |
|---|---|
| Thông tin cá nhân | `index.html` → section `#about` |
| Màu sắc chủ đạo | `style.css` → `:root` CSS variables |
| Typing effect text | `script.js` → mảng `roles[]` |
| Thêm project mới | `index.html` → copy 1 `<article class="project-card">` |
| CV / Resume | Thay file `assets/resume.pdf` |

---

## 📬 Contact

- 📧 Email: [lapercode@example.com](mailto:lapercode@example.com)
- 🐙 GitHub: [@LaperCode](https://github.com/LaperCode)
- 📍 TP. Hồ Chí Minh, Việt Nam 🇻🇳

---

<p align="center">Made with ❤️ by <strong>Lapercode</strong></p>
