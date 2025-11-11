# Smart Greenhouse Control Panel

A modern React-based web interface for controlling an ESP32-powered smart greenhouse system. This application provides remote control over lighting, ventilation, audio playback, and environmental monitoring.

## 🌿 Features

### Device Control

- **Lighting Control**: Individual and group control of 2 plant growth lamps
- **Ventilation Management**: Control of 2 fans for temperature and humidity regulation
- **Device Backlight**: Control of the decorative liquid-filled enclosure lighting
- **Group Operations**: Bulk control of all devices (fans, lamps, everything)

### 🎵 Audio System

- **SD Card Playback**: Play audio tracks from SD card via DFPlayer module
- **Volume Control**: Adjust audio output levels
- **Playback Control**: Play, pause, track navigation

### 📊 Environmental Monitoring

- Real-time sensor data display:
  - Temperature
  - Humidity
  - Atmospheric pressure
  - Light intensity

### ⚡ Advanced Features

- **Scheduling**: Timer-based automation for all relays
- **Analytics**: Data visualization with charts and historical data
- **Responsive UI**: Modern interface built with Radix UI components

## 🛠 Tech Stack

**Frontend:**

- React 19
- Radix UI (Complete component library)
- Tailwind CSS
- Axios (HTTP client)

**State & Forms:**

- React Hook Form with Zod validation
- React Context (Auth, Theme)

**Utilities:**

- date-fns (Date manipulation)
- Lucide React (Icons)
- Sonner (Toasts)

**Build Tools:**

- Create React App with CRACO
- Tailwind CSS with PostCSS

## 📁 Project Structure

frontend/
├── public/ # Static assets
├── src/
│ ├── components/ # React components
│ │ ├── ui/ # Radix UI based components
│ │ │ ├── Analytics.jsx
│ │ │ ├── AnimatedLogin.jsx
│ │ │ ├── Dashboard.jsx
│ │ │ ├── DeviceControl.jsx
│ │ │ ├── Layout.jsx
│ │ │ ├── LoginForm.jsx
│ │ │ ├── MusicPlayer.jsx
│ │ │ ├── ScheduleManager.jsx
│ │ │ └── SensorCard.jsx
│ ├── contexts/ # React Context providers
│ │ ├── AuthContext.jsx
│ │ └── ThemeContext.jsx
│ ├── hooks/ # Custom React hooks
│ ├── lib/ # Utility libraries
│ ├── utils/ # Helper functions
│ ├── App.js # Main application component
│ └── index.js # Application entry point
├── craco.config.js # CRACO configuration
├── tailwind.config.js # Tailwind CSS configuration
└── components.json # UI components configuration

text

## 🚀 Installation & Setup

### Prerequisites

- Node.js 14+
- Yarn package manager

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn start
The application will open at http://localhost:3000

Other Scripts
bash
# Build for production
yarn build

# Run tests
yarn test
🔌 Device Connection
This application is designed to work with an ESP32-based greenhouse controller that serves as a local HTTP server.

Device Requirements
ESP32 microcontroller with WiFi

5 relay modules (for lamps, fans, device light)

Environmental sensors (temperature, humidity, pressure, light)

DFPlayer Mini module with SD card and speaker

Liquid-filled enclosure with internal lighting

Network Setup
Ensure your ESP32 device is connected to the same local network

The device should be running the HTTP server with the endpoints listed below

Update the device IP address in your environment configuration if needed

📡 API Endpoints
Individual Device Control
Endpoint	Method	Action
/fan1/on	GET	Turn Fan 1 on
/fan1/off	GET	Turn Fan 1 off
/fan2/on	GET	Turn Fan 2 on
/fan2/off	GET	Turn Fan 2 off
/lamp1/on	GET	Turn Lamp 1 on
/lamp1/off	GET	Turn Lamp 1 off
/lamp2/on	GET	Turn Lamp 2 on
/lamp2/off	GET	Turn Lamp 2 off
/deviceLight/on	GET	Turn device backlight on
/deviceLight/off	GET	Turn device backlight off
Group Control
Endpoint	Method	Action
/fans/on	GET	Turn all fans on
/fans/off	GET	Turn all fans off
/lamps/on	GET	Turn all lamps on
/lamps/off	GET	Turn all lamps off
/all/on	GET	Turn all devices on
/all/off	GET	Turn all devices off
System Management
Endpoint	Method	Action
/clear_wifi	GET	Clear WiFi credentials and restart
🎯 Planned Features
Audio Endpoints: Playback control, volume adjustment, track selection

Scheduling API: Timer endpoints for automated device control

Sensor Data API: Historical data retrieval for analytics

Real-time Updates: WebSocket support for live sensor data

🔧 Development
This project uses a modern React stack with Radix UI for accessible components and Tailwind CSS for styling. The build process is enhanced with CRACO for additional configuration flexibility.

Key Dependencies
@radix-ui/react-*: Comprehensive UI component library

react-hook-form + zod: Form handling with validation

axios: HTTP requests to ESP32 device

lucide-react: Beautiful icons

sonner: Toast notifications

⚠️ Important Notes
This application is designed for local network use only

Requires the ESP32 greenhouse device to be running and accessible

The device acts as the server - this React app is the control interface

Audio functionality depends on the DFPlayer module and SD card content

🤝 Contributing
This is a personal project focused on home automation and IoT integration. Feel free to use as inspiration for your own projects!

Note: This control panel is the frontend component of a larger smart greenhouse system. Full functionality requires the corresponding ESP32 firmware to be running on your greenhouse controller device.
```
