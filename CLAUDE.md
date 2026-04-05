# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a service health monitoring dashboard consisting of:
- A Python Flask backend API server (`api_server.py`) running on port 5000
- A React frontend dashboard (`ServiceHealth/`) running on port 3000
- Real-time monitoring with automatic refresh every 60 seconds
- Color-coded health indicators (Green: healthy, Yellow: warning, Red: critical)

## Development Commands

### Starting the Development Servers

1. Start the Flask API server:
   ```bash
   python api_server.py
   ```

2. In a separate terminal, start the React development server:
   ```bash
   cd ServiceHealth
   npm run dev
   ```

### Building for Production

```bash
cd ServiceHealth
npm run build
```

### Previewing Production Build

```bash
cd ServiceHealth
npm run preview
```

## Project Architecture

### Backend (api_server.py)
- Flask server running on port 5000
- Single endpoint `/api/gettiming` returning random timing values (5-30 minutes)
- CORS enabled for cross-origin requests

### Frontend (ServiceHealth/)
- React 18 with Vite build tool
- Tailwind CSS for styling
- Main component: `src/App.jsx` with:
  - State management for timing data, loading states, and errors
  - Auto-refresh every 60 seconds using useEffect and setInterval
  - Health status calculation with color-coded thresholds
  - Responsive UI with Tailwind classes

### Key Files
- `api_server.py`: Flask API server
- `ServiceHealth/src/App.jsx`: Main dashboard component
- `ServiceHealth/src/main.jsx`: React entry point
- `ServiceHealth/package.json`: Frontend dependencies and scripts
- `ServiceHealth/vite.config.js`: Vite configuration
- `ServiceHealth/tailwind.config.js`: Tailwind CSS configuration

## Common Development Tasks

### Modifying Health Thresholds
Edit the `getHealthStatus` function in `ServiceHealth/src/App.jsx`:
```javascript
const getHealthStatus = (value) => {
  if (value < 15) return { label: "Healthy", color: "bg-green-500" };
  if (value <= 19) return { label: "Warning", color: "bg-yellow-500" };
  return { label: "Critical", color: "bg-red-500" };
};
```

### Changing API Endpoint
Modify the fetch URL in the `fetchTiming` function in `ServiceHealth/src/App.jsx`.

### Customizing Dashboard Title
Edit the `<h1>` tag in `ServiceHealth/src/App.jsx`.