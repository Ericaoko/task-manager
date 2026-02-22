# 🌸Focus & Flow Task Manager

**Elegant productivity for the modern workflow.**

Focus & Flow is a highly interactive, single-page Task Manager application designed with a focus on aesthetics and user experience. Built without a build step, it demonstrates the power of modern Vue.js and Tailwind CSS in a lightweight, portable package.

![Vue.js](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## 🌟 Features

*   **Interactive UI:** Smooth Vue transitions for adding, deleting, and filtering tasks.
*   **Task Management:** Create, edit, delete, and mark tasks as complete with priority levels (Low, Medium, High).
*   **Smart Filtering:** Filter by status (All, Active, Completed) and real-time search functionality.
*   **Data Persistence:** Automatically saves your tasks to `localStorage` (data survives page refreshes).
*   **Responsive Design:** Fully responsive layout that works seamlessly on mobile and desktop.
*   **Statistics Dashboard:** Real-time animated counters for total, completed, and pending tasks.
*   **No Build Step:** Runs directly in the browser using CDN links.

---

## 🎨 Design Philosophy

The application moves away from standard "corporate" or "childish" designs, opting for a **Mature Feminine** aesthetic:

*   **Palette:** Deep plum backgrounds (`#1a0b14`), wine red accents (`#8a3b56`), and soft blush text.
*   **Visuals:** Subtle glassmorphism effects, soft glow shadows, and rounded corners (`rounded-2xl`).
*   **Typography:** A pairing of *Inter* for UI readability and *Playfair Display* for elegant headers.
*   **Micro-interactions:** Hover lifts, focus glows, and smooth state changes.

---

## 🚀 Getting Started

Since this project uses CDN versions of Vue and Tailwind, **no installation or build process is required.**

### Prerequisites
*   An active internet connection (required to load Vue, Tailwind, and Icons from CDN).
*   A modern web browser (Chrome, Firefox, Edge, Safari).

### Option 1: Live Server (Recommended)
1.  Clone or download this repository.
2.  Open the folder in VS Code.
3.  Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Direct File Open
1.  Download the three files: `index.html`, `styles.css`, and `script.js`.
2.  Ensure they are in the same folder.
3.  Double-click `index.html` to open it in your browser.

---

## 📂 Project Structure

```text
├── index.html      # Main HTML structure, Tailwind config, and Vue mount point
├── styles.css      # Custom animations, scrollbars, and specific overrides
└── script.js       # Vue 3 Composition API logic and state management
```
## 🛠️ Tech Stack
Vue.js 3 (Global Build): Used for reactive data binding, component logic, and DOM manipulation via CDN.
Tailwind CSS (Play CDN): Utility-first CSS framework for rapid styling and responsive design.
Phosphor Icons: A clean, consistent icon set for UI elements.
Google Fonts: Inter and Playfair Display for typography.
LocalStorage: Native browser API for data persistence.
### ⚙️ Configuration
The Tailwind theme is customized directly within index.html to match the specific color palette:
```Javascript 
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'plum-900': '#1a0b14',
                'wine-500': '#8a3b56',
                // ... custom colors
            }
        }
    }
}
```
## 🐛 Troubleshooting
If the application is not interactive (buttons not clicking, inputs not working):
Check Console: Open Developer Tools (F12) and check the Console tab for errors.
Internet Connection: Ensure you are online, as Vue and Tailwind are loaded via CDN.
File Paths: Verify script.js and styles.css are in the same directory as index.html.
Cache: Hard refresh the page (Ctrl + F5 or Cmd + Shift + R).
Live Server: Some browsers restrict CDN scripts when using the file:// protocol. Using a Live Server extension is recommended.
## 📝 Future Improvements
If this were a production application, the next steps would include:
Migration to CLI: Moving to Vite/Vue CLI for better modularity and TypeScript support.
Backend Integration: Connecting to a Firebase or Supabase backend for cloud sync across devices.
Drag & Drop: Implementing vuedraggable for reordering tasks manually.
PWA Support: Adding a manifest file to make it installable on mobile devices.
## 📄 License
This project is open source and available under the MIT License.
