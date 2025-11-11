import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Thermometer,
  Droplets,
  Gauge,
  Sun,
  Cpu,
  Fan,
  Lightbulb,
  Music,
  Calendar,
  TrendingUp,
  Wifi,
} from "lucide-react";
import SensorCard from "./SensorCard";
import DeviceControl from "./DeviceControl";
import MusicPlayer from "./MusicPlayer";
import ScheduleManager from "./ScheduleManager";
import Analytics from "./Analytics";

const Dashboard = () => {
  const [sensorData, setSensorData] = useState({
    greenhouse: { temperature: 0, humidity: 0, pressure: 0, lightIntensity: 0 },
    device: { temperature: 0 },
  });
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isConnected, setIsConnected] = useState(false);

  const fetchSensorData = async () => {
    try {
      const baseUrl = process.env.REACT_APP_IOT_BASE_URL;
      if (!baseUrl) {
        throw new Error("IoT base URL not configured");
      }

      const normalizedUrl = baseUrl.startsWith("http")
        ? baseUrl
        : `http://${baseUrl}`;
      const response = await fetch(`${normalizedUrl}/sensor-data`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSensorData(data);
      setLastUpdate(new Date());
      setIsConnected(true);
    } catch (error) {
      console.error("Failed to fetch sensor data:", error);
      setIsConnected(false);
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 5000);
    return () => clearInterval(interval);
  }, []);

  const sensors = [
    {
      title: "Greenhouse Temperature",
      value: `${sensorData.greenhouse.temperature.toFixed(1)}°C`,
      icon: Thermometer,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-950",
      status:
        sensorData.greenhouse.temperature > 30
          ? "critical"
          : sensorData.greenhouse.temperature > 25
          ? "warning"
          : "normal",
    },
    {
      title: "Humidity",
      value: `${sensorData.greenhouse.humidity.toFixed(0)}%`,
      icon: Droplets,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950",
      status:
        sensorData.greenhouse.humidity < 40
          ? "critical"
          : sensorData.greenhouse.humidity < 50
          ? "warning"
          : "normal",
    },
    {
      title: "Pressure",
      value: `${sensorData.greenhouse.pressure.toFixed(1)} hPa`,
      icon: Gauge,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-950",
      status: "normal",
    },
    {
      title: "Light Intensity",
      value: `${sensorData.greenhouse.lightIntensity.toFixed(0)} lux`,
      icon: Sun,
      color: "text-yellow-600 dark:text-yellow-400",
      bgColor: "bg-yellow-50 dark:bg-yellow-950",
      status: sensorData.greenhouse.lightIntensity < 60 ? "warning" : "normal",
    },
    {
      title: "Device Temperature",
      value: `${sensorData.device.temperature.toFixed(1)}°C`,
      icon: Cpu,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-950",
      status: sensorData.device.temperature > 35 ? "critical" : "normal",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Status Overview */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Control Dashboard
          </h2>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Last update: {lastUpdate.toLocaleTimeString()}</span>
            <div className="flex items-center space-x-1">
              <Wifi
                className={`h-4 w-4 ${
                  isConnected ? "text-green-500" : "text-red-500"
                }`}
              />
              <span>{isConnected ? "Connected" : "Disconnected"}</span>
            </div>
          </div>
        </div>
        <Badge
          variant="outline"
          className={`${
            isConnected
              ? "bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-300 border-green-200 dark:border-green-700 animate-pulse"
              : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 border-red-200 dark:border-red-700"
          }`}
        >
          {isConnected ? "System Active" : "System Offline"}
        </Badge>
      </div>

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {sensors.map((sensor, index) => (
          <SensorCard key={index} {...sensor} />
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="control" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50 backdrop-blur border border-border">
          <TabsTrigger
            value="control"
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Fan className="h-4 w-4" />
            Control
          </TabsTrigger>
          <TabsTrigger
            value="music"
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Music className="h-4 w-4" />
            Music
          </TabsTrigger>
          <TabsTrigger
            value="schedule"
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Calendar className="h-4 w-4" />
            Schedule
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <TrendingUp className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="control">
          <DeviceControl />
        </TabsContent>

        <TabsContent value="music">
          <MusicPlayer />
        </TabsContent>

        <TabsContent value="schedule">
          <ScheduleManager />
        </TabsContent>

        <TabsContent value="analytics">
          <Analytics sensorData={sensorData} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;
