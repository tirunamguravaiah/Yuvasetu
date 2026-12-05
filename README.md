# YuvaSetu — Connect Your Skills. Build Your Future.

A modern, responsive **frontend-only** React.js + Vite web application demonstrating an Indian career and opportunity platform connecting students, job seekers, freelancers, employers, and administrators.

> **Demo Notice:** This project contains **no backend, database, or real authentication**. All job listings, internships, freelance projects, user profiles, and dashboards use local sample data (`src/data/`) and browser `localStorage` for interactive UI demonstration.

---

## Tech Stack
- **React 18** (JavaScript, no TypeScript)
- **Vite 6**
- **React Router DOM v7**
- **Lucide React** icons
- **Custom CSS3 Design System** (Dark Navy + Purple & Teal gradients, glassmorphism, responsive layouts)

---

## Running in IntelliJ IDEA on Windows

### Prerequisites
1. **Node.js (v18+ LTS or newer)** installed on Windows (`node -v` and `npm -v` should work in PowerShell/CMD).
2. **IntelliJ IDEA** (Ultimate or Community Edition).

### Step-by-Step Instructions
1. **Open the Project in IntelliJ IDEA**
   - Launch **IntelliJ IDEA**.
   - Click **File → Open...** and select the `Yuvasetu` folder:
     `c:\Users\gurav\OneDrive\Documents\Desktop\Yuvasetu`
   - Click **Trust Project** if prompted.

2. **Open the Built-in Terminal**
   - Press `Alt + F12` (or click the **Terminal** icon in the bottom-left toolbar of IntelliJ IDEA).

3. **Install Dependencies** (if `node_modules` is not already present)
   ```powershell
   npm install
   ```

4. **Start the Development Server**
   ```powershell
   npm run dev
   ```
   - IntelliJ's terminal will print a local URL (typically `http://localhost:5173/`).
   - Hold `Ctrl` and click the URL in the terminal to open YuvaSetu in your browser.

5. **Optional: Create an IntelliJ Run Configuration**
   - Click **Add Configuration...** (top-right toolbar) → **+** → **npm**.
   - Set **Name** to `YuvaSetu Dev`.
   - Set **Command** to `run` and **Scripts** to `dev`.
   - Click **OK**, then click the green **Run** (`Shift + F10`) button anytime to start the app.

6. **Build for Production**
   ```powershell
   npm run build
   ```
   - Outputs the optimized static bundle to the `dist/` folder.
