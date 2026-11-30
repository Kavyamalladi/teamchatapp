# Team Chat App

An interactive team chat application built with React and Lucide icons.

## Features
- **Team members**: Messages simulated across 5 members (Alan, Bob, Carol, Dean, Elin) with dedicated colors and avatars
- **Interactive composer**:
  - Type `@` to open the team member mention autocomplete menu
  - Click the smile icon to open the emoji picker popover
  - Press `Enter` or click `Send` to post
- **Message reactions**: Like any message with interactive heart animation and like counter
- **Auto-scroll**: Automatically scrolls down as new messages arrive

## Running the App

### Option 1: Standalone (No Node.js Required)
Simply open `standalone.html` in any web browser:
```powershell
Start-Process standalone.html
```
Or run a lightweight local server with Python:
```powershell
python -m http.server 3000
```
Then visit `http://localhost:3000/standalone.html`.

### Option 2: Vite Dev Server (Requires Node.js)
```powershell
npm install
npm run dev
```
