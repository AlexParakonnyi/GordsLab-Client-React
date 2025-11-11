// Mock data for greenhouse management system

export const mockSensorData = {
  greenhouse: {
    temperature: 24.5,
    humidity: 65,
    pressure: 1013.2,
    lightIntensity: 85,
  },
  device: {
    temperature: 28.3,
  },
  devices: {
    fans: [
      { id: 1, name: "Fan 1", status: true },
      { id: 2, name: "Fan 2", status: false },
    ],
    lamps: [
      { id: 1, name: "Lamp 1", status: true },
      { id: 2, name: "Lamp 2", status: true },
    ],
    deviceLight: {
      id: "device_light",
      name: "Device Backlight",
      status: false,
    },
  },
  music: {
    currentTrack: "Classical_Garden_01.mp3",
    volume: 75,
    isPlaying: false,
    playlist: [
      "Classical_Garden_01.mp3",
      "Nature_Sounds_02.mp3",
      "Ambient_Plants_03.mp3",
      "Relaxing_Growth_04.mp3",
    ],
  },
};

export const mockHistoryData = {
  temperature: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    value: 20 + Math.random() * 10,
  })),
  humidity: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    value: 50 + Math.random() * 30,
  })),
  pressure: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    value: 1000 + Math.random() * 30,
  })),
  lightIntensity: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    value: 60 + Math.random() * 40,
  })),
};

export const mockSchedules = [
  {
    id: 1,
    name: "Morning Light",
    device: "lamps",
    deviceId: 1,
    action: "on",
    time: "06:00",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    active: true,
  },
  {
    id: 2,
    name: "Evening Ventilation",
    device: "fans",
    deviceId: 1,
    action: "on",
    time: "20:00",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    active: true,
  },
];

export const mockUser = {
  email: "admin@greenhouse.com",
  name: "Greenhouse Administrator",
  role: "admin",
};
