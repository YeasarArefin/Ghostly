<h1 align="center">👻 Ghostly</h1>

<p align="center">
  <em>A real-time, room-based chat app for instant text, image, file, and code sharing</em>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/YeasarArefin/ghostly?style=social" alt="GitHub stars" />
  <img src="https://img.shields.io/github/license/YeasarArefin/ghostly" alt="License" />
  <img src="https://img.shields.io/github/languages/top/YeasarArefin/ghostly" alt="Top Language" />
  <img src="https://img.shields.io/github/last-commit/YeasarArefin/ghostly" alt="Last Commit" />
</p>

---

## 📖 Overview

Ghostly is a real-time, room-based chat application built with Next.js and Socket.io. Users can create or join rooms instantly using a room code — no account or sign-up required. Once inside, they can exchange text messages, share images and files, and even send code snippets with full syntax highlighting.

The app is designed with a clean, dark-themed UI and focuses on a frictionless experience. It supports automatic code language detection, making it a great tool for developers who want a quick, shareable chat environment for collaboration or pair programming sessions.

🔗 **Live Demo** *(Front End)*: [https://ghostlly.vercel.app/](https://ghostlly.vercel.app/) <br/>
🔗 **Live Demo** *(Backend)*: [https://money-chat.onrender.com](https://money-chat.onrender.com)

---

## ✨ Features

- **Real-time Messaging** — Instant bi-directional communication powered by Socket.io
- **Room-based Chatting** — Join or create any room with a simple room code; no account needed
- **Image Sharing** — Upload and share images directly in chat via ImgBB integration
- **File Sharing** — Send files (PDFs, ZIPs, code files, media, and more) peer-to-peer through the room
- **Code Sharing with Syntax Highlighting** — Paste code blocks (fenced with triple backticks) or raw code; language is auto-detected and rendered with `react-syntax-highlighter`
- **Inline Code Detection** — Short inline code snippets rendered with distinct styling
- **Typing Indicators** — See when other users in the room are composing a message
- **System Messages** — Join/leave notifications styled prominently in the message stream
- **Auto-scroll** — Message area automatically scrolls to the latest message
- **Responsive Design** — Fully optimized for mobile, tablet, and desktop viewports
- **Reconnection Handling** — Graceful handling of slow connections with user feedback

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| Framework | Next.js 16, React 19 |
| Styling | Tailwind CSS, shadcn/ui (Card, Button, Input, Badge, Textarea) |
| Real-time | Socket.io Client |
| File/Image Upload | Axios, ImgBB API |
| Syntax Highlighting | react-syntax-highlighter (Prism + vscDarkPlus theme) |
| UI Utilities | lucide-react, react-icons, react-spinners, react-scroll-to-bottom |
| Utilities | clsx, tailwind-merge, class-variance-authority |

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.io" />
</p>

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js >= 20.9.0
- npm

### Clone the repository

```bash
git clone https://github.com/YeasarArefin/ghostly.git
cd ghostly
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> The app connects to the hosted Socket.io backend at `https://money-chat.onrender.com` by default. To use your own backend, update the `io.connect(...)` call in `components/Login.js`.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

---

## 🗂️ Project Structure

```
ghostly/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives
│   ├── layout.js          # Root layout with SEO metadata
│   ├── page.js            # Home page (Login entry point)
│   ├── robots.js          # Robots.txt generation
│   └── sitemap.js         # Sitemap generation
├── components/
│   ├── Login.js           # Room join form + socket initialization
│   ├── Chats.js           # Main chat orchestrator (state + socket events)
│   └── chat/
│       ├── ChatHeader.js      # Fixed top bar (user, room, typing indicator)
│       ├── ChatComposer.js    # Message input, file/image upload UI
│       ├── MessagesArea.js    # Scrollable message list
│       ├── MessageItem.js     # Individual message (text, image, file)
│       ├── MessageContent.js  # Renders text with code block parsing
│       └── CodeBlock.js       # Syntax-highlighted code display with copy button
├── lib/
│   ├── codeDetection.js   # Auto language detection + code block parsing
│   ├── site.js            # Site URL helper for metadata
│   └── utils.js           # cn() utility (clsx + tailwind-merge)
└── components/ui/         # shadcn/ui primitives (Badge, Button, Card, etc.)
```

<p align="center">Built with ❤️ by <a href="https://github.com/YeasarArefin">YeasarArefin</a></p>
