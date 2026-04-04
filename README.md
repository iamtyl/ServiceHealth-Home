# Service Health Dashboard

A real-time web dashboard that displays file transfer durations with color-coded health indicators. The dashboard automatically refreshes every 60 seconds and shows the current service health status based on transfer timing thresholds.

## Features

- **Real-time Monitoring**: Fetches service health data every 60 seconds
- **Color-Coded Status**:
  - 🟢 **Green** (< 15 minutes) - Healthy
  - 🟡 **Yellow** (15-19 minutes) - Warning
  - 🔴 **Red** (≥ 20 minutes) - Critical
- **Clean, Responsive UI**: Built with React and Tailwind CSS
- **CORS Enabled**: Allows cross-origin API requests
- **Error Handling**: Gracefully handles API failures with error messages

## Technology Stack

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework

### Backend

- **Python Flask** - Web framework for API
- **Flask-CORS** - Cross-Origin Resource Sharing support

## Project Structure

```
├── api_server.py                 # Flask API server (port 5000)
└── ServiceHealth/               # React frontend (port 3000)
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx            # React entry point
        ├── App.jsx             # Main dashboard component
        └── index.css           # Tailwind CSS imports
```

## Installation

### Prerequisites

- Python 3.7+
- Node.js 16+
- npm

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd code1
   ```

2. **Install Python dependencies**

   ```bash
   pip install flask flask-cors
   ```

3. **Install JavaScript dependencies**
   ```bash
   cd ServiceHealth
   npm install
   ```

## Running the Application

### Terminal 1: Start the Flask API Server

```bash
python api_server.py
```

The API server will run on `http://localhost:5000`

### Terminal 2: Start the React Development Server

```bash
cd ServiceHealth
npm run dev
```

The frontend will run on `http://localhost:3000`

### Access the Dashboard

Open your browser and navigate to:

```
http://localhost:3000
```

## API Documentation

### Endpoint: Get Timing

**URL**: `GET /api/gettiming`

**Port**: 5000

**Response**:

```json
{
  "timing": 12,
  "unit": "minutes"
}
```

**Description**: Returns a random timing value between 5 and 30 minutes (simulating real-time service data)

## Health Status Indicators

| Status   | Timing    | Color  | Meaning                      |
| -------- | --------- | ------ | ---------------------------- |
| Healthy  | < 15 min  | Green  | Service is performing well   |
| Warning  | 15-19 min | Yellow | Service performance degraded |
| Critical | ≥ 20 min  | Red    | Service requires attention   |

## Dashboard Features

- **Current Timing**: Large display of the current transfer duration in minutes
- **Health Badge**: Status indicator showing current health level
- **Last Updated**: Timestamp of the latest API call
- **Legend**: Visual guide showing the color-coded thresholds
- **Auto-Refresh**: Automatically fetches new data every 60 seconds

## Development

### Build for Production

```bash
cd ServiceHealth
npm run build
```

The production build will be generated in the `ServiceHealth/dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Change the Dashboard Title

Edit `ServiceHealth/src/App.jsx` and modify the `<h1>` tag.

### Change the API Endpoint

Edit `ServiceHealth/src/App.jsx` and update the fetch URL in the `fetchTiming` function.

### Change Health Status Thresholds

Edit `ServiceHealth/src/App.jsx` and modify the `getHealthStatus` function:

```javascript
const getHealthStatus = (value) => {
  if (value < 15) return { label: "Healthy", color: "bg-green-500" };
  if (value <= 19) return { label: "Warning", color: "bg-yellow-500" };
  return { label: "Critical", color: "bg-red-500" };
};
```

## Future Enhancements

- Add historical data visualization (charts)
- Support multiple services on a single dashboard
- Add user notifications for status changes
- Implement data persistence and logging
- Add configuration file for thresholds

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub.
