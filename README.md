# 🎨 Slicing Portfolio Kevin

A modern, responsive portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** with shadcn/ui components. This project is a pixel-perfect slicing implementation of a Lovable-generated portfolio design.

---

## 🚀 Tech Stack

| Technology | Version | Description |
|------------|---------|-------------|
| [React](https://react.dev/) | ^18.3.1 | UI Library |
| [TypeScript](https://www.typescriptlang.org/) | ^5.8.3 | Type-safe JavaScript |
| [Vite](https://vite.dev/) | ^5.4.19 | Build Tool & Dev Server |
| [Tailwind CSS](https://tailwindcss.com/) | ^3.4.17 | Utility-first CSS Framework |
| [shadcn/ui](https://ui.shadcn.com/) | latest | Reusable UI Components |
| [React Router DOM](https://reactrouter.com/) | ^6.30.1 | Client-side Routing |
| [Lucide React](https://lucide.dev/) | ^0.462.0 | Icon Library |
| [Radix UI](https://www.radix-ui.com/) | latest | Accessible UI Primitives |

---

## 📋 Prerequisites

Pastikan kamu sudah menginstall tools berikut di komputer:

- **Node.js** versi `18.x` atau lebih tinggi → [Download](https://nodejs.org/)
- **npm** versi `9.x` atau lebih tinggi (sudah termasuk dalam Node.js)
- **Git** → [Download](https://git-scm.com/)

Cek versi yang sudah terinstall:

```bash
node --version   # v18.0.0 atau lebih tinggi
npm --version    # 9.0.0 atau lebih tinggi
git --version
```

> **Opsional:** Kamu juga bisa menggunakan [Bun](https://bun.sh/) sebagai alternatif package manager yang lebih cepat.

---

## 🛠️ Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/Rizky28eka/slicing-portfolio-kevin.git
```

### 2. Masuk ke Direktori Project

```bash
cd slicing-portfolio-kevin
```

### 3. Install Dependencies

Menggunakan **npm**:

```bash
npm install
```

Atau menggunakan **Bun** (lebih cepat):

```bash
bun install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Atau dengan Bun:

```bash
bun dev
```

### 5. Buka di Browser

Setelah server berjalan, buka browser dan kunjungi:

```
http://localhost:8080
```

✅ Aplikasi sudah bisa diakses!

---

## 📦 Scripts yang Tersedia

| Script | Perintah | Deskripsi |
|--------|----------|-----------|
| Development | `npm run dev` | Jalankan dev server dengan hot-reload |
| Build | `npm run build` | Build untuk production |
| Build Dev | `npm run build:dev` | Build dengan mode development |
| Preview | `npm run preview` | Preview hasil build production |
| Lint | `npm run lint` | Cek kode dengan ESLint |
| Test | `npm run test` | Jalankan unit test sekali |
| Test Watch | `npm run test:watch` | Jalankan unit test mode watch |

---

## 📁 Struktur Project

```
slicing-portfolio-kevin/
├── public/                  # Asset statis (favicon, robots.txt)
├── src/
│   ├── assets/              # Gambar dan media
│   │   ├── profile.jpg
│   │   └── project-*.jpg
│   ├── components/          # Komponen utama
│   │   ├── Navbar.tsx
│   │   ├── NavLink.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SkillsStorySection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── Footer.tsx
│   │   └── ui/              # shadcn/ui components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── pages/               # Halaman utama
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── test/                # Unit tests
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css            # Global styles
├── tailwind.config.ts       # Konfigurasi Tailwind CSS
├── vite.config.ts           # Konfigurasi Vite
├── tsconfig.json            # Konfigurasi TypeScript
└── package.json
```

---

## 🔧 Build untuk Production

Untuk membuat build production yang siap deploy:

```bash
npm run build
```

File hasil build akan tersimpan di folder `dist/`. Untuk preview hasil build:

```bash
npm run preview
```

---

## 🌐 Deploy

### Vercel (Rekomendasi)

1. Push code ke GitHub
2. Buka [vercel.com](https://vercel.com) dan login
3. Klik **"New Project"** dan import repository ini
4. Vercel akan otomatis mendeteksi konfigurasi Vite
5. Klik **Deploy** 🎉

### Netlify

1. Build project terlebih dahulu: `npm run build`
2. Buka [netlify.com](https://netlify.com) dan login
3. Drag & drop folder `dist/` ke Netlify dashboard
4. Atau hubungkan dengan repository GitHub untuk auto-deploy

### GitHub Pages

```bash
npm run build
# Upload isi folder dist/ ke branch gh-pages
```

---

## 🐛 Troubleshooting

**Error: `node_modules` tidak ditemukan**
```bash
npm install
```

**Port sudah digunakan**
```bash
# Ubah port di vite.config.ts atau gunakan:
npm run dev -- --port 3001
```

**Error TypeScript**
```bash
npx tsc --noEmit
```

---

## 📄 Lisensi

Project ini dibuat untuk keperluan **slicing & educational purposes**.

---

## 👨‍💻 Developer

Dikerjakan oleh **[Bilcode Technology](https://github.com/Bilcode-Technology)**

> Built with ❤️ using React + Vite + Tailwind CSS
