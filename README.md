# Username Availability Checker

A complete full-stack web application to check username availability across multiple platforms using SQLite database.

## 🚀 Quick Start (Recommended)

1. **Double-click `start.bat`** or run:
   ```bash
   npm run install-all
   npm start
   ```

2. Open http://localhost:3000 in your browser

That's it! Both frontend and backend will start automatically.

## 📋 Features

- ✅ Check username availability against 100+ pre-loaded usernames in SQLite database
- ✅ Check username availability on GitHub
- ✅ Add new taken usernames to database
- ✅ Clean, responsive UI with real-time feedback
- ✅ No port conflicts or complex setup

## 🛠 Manual Setup (Alternative)

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
```bash
# Install all dependencies
npm run install-all
```

### Development
```bash
# Start both servers
npm start
```

### Production
```bash
# Build and serve frontend
npm run build
npm run client
```

## 🔧 API Endpoints

- `GET /check-username?username=<name>` - Check if username is available
- `POST /add-username` - Add a taken username to database

## 📁 Project Structure

```
username-checker/
├── backend/           # Express server with SQLite
├── src/              # React frontend
├── public/           # Static assets
├── start.bat         # Windows startup script
└── package.json      # Root configuration
```

## 🗄 Database

- SQLite database (`backend/usernames.db`)
- Pre-loaded with 100 common usernames
- Auto-creates on first run
- Persistent storage

## 🌐 URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🛑 Stopping

Press `Ctrl+C` in the terminal or close the command prompt window.

- Frontend: React
- Backend: Express.js, SQLite
- Database: SQLite with 100 pre-loaded usernames

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
