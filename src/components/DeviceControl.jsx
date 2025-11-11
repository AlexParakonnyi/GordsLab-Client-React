import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { Fan, Lightbulb, Cpu, Power, Zap } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const DeviceControl = () => {
  const [devices, setDevices] = useState({
    fans: [
      { id: "fan1", name: "Fan 1", status: false },
      { id: "fan2", name: "Fan 2", status: false },
    ],
    lamps: [
      { id: "lamp1", name: "Lamp 1", status: false },
      { id: "lamp2", name: "Lamp 2", status: false },
    ],
    deviceLight: { id: "deviceLight", name: "Device Backlight", status: false },
  });

  const { toast } = useToast();

  const fetchDeviceStates = async () => {
    try {
      const baseUrl = process.env.REACT_APP_IOT_BASE_URL;
      if (!baseUrl) throw new Error("IoT base URL not configured");

      const normalizedUrl = baseUrl.startsWith("http")
        ? baseUrl
        : `http://${baseUrl}`;
      const response = await fetch(`${normalizedUrl}/device-states`);

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setDevices(data);
    } catch (error) {
      console.error("Failed to fetch device states:", error);
      toast({
        title: "Error",
        description: "Failed to fetch device states",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchDeviceStates();
    const interval = setInterval(fetchDeviceStates, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleDevice = async (deviceType, deviceId) => {
    try {
      const baseUrl = process.env.REACT_APP_IOT_BASE_URL;
      if (!baseUrl) throw new Error("IoT base URL not configured");

      const normalizedUrl = baseUrl.startsWith("http")
        ? baseUrl
        : `http://${baseUrl}`;
      const currentDevice =
        deviceType === "deviceLight"
          ? devices.deviceLight
          : devices[deviceType].find((device) => device.id === deviceId);

      const action = currentDevice.status ? "off" : "on";
      const endpoint = `${normalizedUrl}/${deviceId}/${action}`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Failed to toggle device: ${response.status}`);
      }

      // Обновляем состояние локально
      setDevices((prev) => ({
        ...prev,
        [deviceType]:
          deviceType === "deviceLight"
            ? { ...prev[deviceType], status: !prev[deviceType].status }
            : prev[deviceType].map((device) =>
                device.id === deviceId
                  ? { ...device, status: !device.status }
                  : device
              ),
      }));

      toast({
        title: "Device Updated",
        description: `${currentDevice.name} turned ${action}`,
      });
    } catch (error) {
      console.error("Toggle device error:", error);
      toast({
        title: "Error",
        description: `Failed to update device: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const handleQuickAction = async (actionType, deviceGroup) => {
    try {
      const baseUrl = process.env.REACT_APP_IOT_BASE_URL;
      if (!baseUrl) throw new Error("IoT base URL not configured");

      const normalizedUrl = baseUrl.startsWith("http")
        ? baseUrl
        : `http://${baseUrl}`;
      let endpoint;

      if (deviceGroup === "all") {
        endpoint = `${normalizedUrl}/all/${actionType}`;
      } else {
        endpoint = `${normalizedUrl}/${deviceGroup}/${actionType}`;
      }

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Failed to ${actionType} devices: ${response.status}`);
      }

      // Обновляем все состояния
      await fetchDeviceStates();

      toast({
        title: "Success",
        description:
          actionType === "on"
            ? `All ${deviceGroup} turned on`
            : deviceGroup === "all"
            ? "All devices turned off"
            : `All ${deviceGroup} turned off`,
      });
    } catch (error) {
      console.error("Quick action error:", error);
      toast({
        title: "Error",
        description: `Failed to perform action: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const DeviceCard = ({ device, deviceType, icon: Icon, color }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-card/50 backdrop-blur border-border hover:border-primary/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 ${color.bg}`}
            >
              <Icon
                className={`h-5 w-5 ${color.text} transition-colors duration-300`}
              />
            </div>
            <div>
              <h3 className="font-medium text-foreground">{device.name}</h3>
              <p className="text-sm text-muted-foreground">
                {device.status ? "Online" : "Offline"}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Badge
              variant={device.status ? "default" : "secondary"}
              className={
                device.status ? "bg-green-500 dark:bg-green-600 text-white" : ""
              }
            >
              {device.status ? "ON" : "OFF"}
            </Badge>
            <Switch
              checked={device.status}
              onCheckedChange={() => toggleDevice(deviceType, device.id)}
              className="data-[state=checked]:bg-green-500"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Device Control
        </h3>
        <p className="text-muted-foreground">
          Manage fans, lighting, and device backlight
        </p>
      </div>

      {/* Fans Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Fan className="h-5 w-5 text-blue-500" />
          <h4 className="text-lg font-semibold text-foreground">
            Ventilation Fans
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.fans.map((fan) => (
            <DeviceCard
              key={fan.id}
              device={fan}
              deviceType="fans"
              icon={Fan}
              color={{
                bg: "bg-blue-50 dark:bg-blue-950",
                text: "text-blue-600 dark:text-blue-400",
              }}
            />
          ))}
        </div>
      </div>

      {/* Lamps Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          <h4 className="text-lg font-semibold text-foreground">
            Plant Lighting
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.lamps.map((lamp) => (
            <DeviceCard
              key={lamp.id}
              device={lamp}
              deviceType="lamps"
              icon={Lightbulb}
              color={{
                bg: "bg-yellow-50 dark:bg-yellow-950",
                text: "text-yellow-600 dark:text-yellow-400",
              }}
            />
          ))}
        </div>
      </div>

      {/* Device Light Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Cpu className="h-5 w-5 text-green-500" />
          <h4 className="text-lg font-semibold text-foreground">
            Device Backlight
          </h4>
        </div>
        <DeviceCard
          device={devices.deviceLight}
          deviceType="deviceLight"
          icon={Cpu}
          color={{
            bg: "bg-green-50 dark:bg-green-950",
            text: "text-green-600 dark:text-green-400",
          }}
        />
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-primary flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>Control all devices with one click</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className="border-green-500/50 text-green-600 dark:text-green-400 hover:bg-green-500/10"
              onClick={() => handleQuickAction("on", "fans")}
            >
              <Fan className="h-4 w-4 mr-2" />
              Turn On All Fans
            </Button>
            <Button
              variant="outline"
              className="border-yellow-500/50 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/10"
              onClick={() => handleQuickAction("on", "lamps")}
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              Turn On All Lamps
            </Button>
            <Button
              variant="outline"
              className="border-red-500/50 text-red-600 dark:text-red-400 hover:bg-red-500/10"
              onClick={() => handleQuickAction("off", "all")}
            >
              <Power className="h-4 w-4 mr-2" />
              Emergency Stop
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeviceControl;
