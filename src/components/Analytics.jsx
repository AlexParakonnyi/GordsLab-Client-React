import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Thermometer,
  Droplets,
  Gauge,
  Sun,
  BarChart3
} from 'lucide-react';
import { mockHistoryData } from '../utils/mock';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('temperature');

  const metrics = {
    temperature: { 
      name: 'Temperature', 
      unit: '°C', 
      icon: Thermometer, 
      color: 'text-orange-400',
      data: mockHistoryData.temperature 
    },
    humidity: { 
      name: 'Humidity', 
      unit: '%', 
      icon: Droplets, 
      color: 'text-blue-400',
      data: mockHistoryData.humidity 
    },
    pressure: { 
      name: 'Pressure', 
      unit: 'hPa', 
      icon: Gauge, 
      color: 'text-purple-400',
      data: mockHistoryData.pressure 
    },
    lightIntensity: { 
      name: 'Light Intensity', 
      unit: '%', 
      icon: Sun, 
      color: 'text-yellow-400',
      data: mockHistoryData.lightIntensity 
    }
  };

  const getStatistics = (data) => {
    const values = data.map(item => item.value);
    const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    // Calculate trend (comparing first half with second half)
    const firstHalf = values.slice(0, Math.floor(values.length / 2));
    const secondHalf = values.slice(Math.floor(values.length / 2));
    const firstAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    const trend = secondAvg > firstAvg ? 'up' : 'down';
    const trendPercent = Math.abs(((secondAvg - firstAvg) / firstAvg) * 100);

    return { avg, min, max, trend, trendPercent };
  };

  const SimpleChart = ({ data, color }) => {
    const values = data.map(item => item.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    return (
      <div className="h-32 flex items-end space-x-1 mt-4">
        {values.map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <div
              key={index}
              className={`flex-1 bg-muted rounded-t-sm relative overflow-hidden`}
            >
              <div
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${
                  color === 'text-orange-400' ? 'from-orange-500 to-orange-300' :
                  color === 'text-blue-400' ? 'from-blue-500 to-blue-300' :
                  color === 'text-purple-400' ? 'from-purple-500 to-purple-300' :
                  'from-yellow-500 to-yellow-300'
                } rounded-t-sm transition-all duration-500`}
                style={{ height: `${height}%` }}
              />
            </div>
          );
        })}
      </div>
    );
  };

  const StatCard = ({ title, value, unit, trend, trendPercent, icon: Icon, color }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-card border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Icon className={`h-5 w-5 ${color}`} />
          <Badge variant={trend === 'up' ? 'default' : 'secondary'} className="text-xs">
            {trend === 'up' ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            {trendPercent.toFixed(1)}%
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl font-bold text-foreground">
          {value.toFixed(1)}{unit}
        </p>
      </CardContent>
    </Card>
  );

  const currentMetric = metrics[selectedMetric];
  const stats = getStatistics(currentMetric.data);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">Analytics & History</h3>
          <p className="text-muted-foreground">Greenhouse sensor data analysis for selected period</p>
        </div>
        
        <div className="flex space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px] bg-background border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem value="7">7 days</SelectItem>
              <SelectItem value="30">30 days</SelectItem>
              <SelectItem value="90">90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 border border-border">
          <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Overview</TabsTrigger>
          <TabsTrigger value="detailed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Detailed Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Statistics Cards */}
          {Object.entries(metrics).map(([key, metric]) => {
            const metricStats = getStatistics(metric.data);
            return (
              <div key={key} className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                  <metric.icon className={`h-5 w-5 ${metric.color}`} />
                  <span>{metric.name}</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatCard
                    title="Average"
                    value={metricStats.avg}
                    unit={metric.unit}
                    trend={metricStats.trend}
                    trendPercent={metricStats.trendPercent}
                    icon={metric.icon}
                    color={metric.color}
                  />
                  <StatCard
                    title="Minimum"
                    value={metricStats.min}
                    unit={metric.unit}
                    trend="down"
                    trendPercent={0}
                    icon={metric.icon}
                    color={metric.color}
                  />
                  <StatCard
                    title="Maximum"
                    value={metricStats.max}
                    unit={metric.unit}
                    trend="up"
                    trendPercent={0}
                    icon={metric.icon}
                    color={metric.color}
                  />
                </div>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Chart for {selectedPeriod} days
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <SimpleChart data={metric.data} color={metric.color} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>{metric.data[0]?.date}</span>
                      <span>{metric.data[metric.data.length - 1]?.date}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </TabsContent>

        <TabsContent value="detailed" className="space-y-6">
          <div className="flex items-center space-x-4">
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-[200px] bg-background border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {Object.entries(metrics).map(([key, metric]) => (
                  <SelectItem key={key} value={key}>{metric.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-foreground">
                <currentMetric.icon className={`h-5 w-5 ${currentMetric.color}`} />
                <span>{currentMetric.name} - Detailed Analysis</span>
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Comprehensive statistics for the last {selectedPeriod} days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <StatCard
                  title="Average"
                  value={stats.avg}
                  unit={currentMetric.unit}
                  trend={stats.trend}
                  trendPercent={stats.trendPercent}
                  icon={currentMetric.icon}
                  color={currentMetric.color}
                />
                <StatCard
                  title="Minimum"
                  value={stats.min}
                  unit={currentMetric.unit}
                  trend="down"
                  trendPercent={0}
                  icon={currentMetric.icon}
                  color={currentMetric.color}
                />
                <StatCard
                  title="Maximum"
                  value={stats.max}
                  unit={currentMetric.unit}
                  trend="up"
                  trendPercent={0}
                  icon={currentMetric.icon}
                  color={currentMetric.color}
                />
                <StatCard
                  title="Range"
                  value={stats.max - stats.min}
                  unit={currentMetric.unit}
                  trend="up"
                  trendPercent={0}
                  icon={currentMetric.icon}
                  color={currentMetric.color}
                />
              </div>

              <SimpleChart data={currentMetric.data} color={currentMetric.color} />
              
              <div className="flex justify-between text-xs text-muted-foreground mt-2 mb-4">
                <span>{currentMetric.data[0]?.date}</span>
                <span>{currentMetric.data[currentMetric.data.length - 1]?.date}</span>
              </div>

              {/* Data Table */}
              <div className="max-h-64 overflow-y-auto rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted sticky top-0">
                    <tr>
                      <th className="text-left p-2 font-medium text-foreground">Date</th>
                      <th className="text-right p-2 font-medium text-foreground">Value</th>
                    </tr>
                  </thead>
                  <tbody className="bg-card">
                    {currentMetric.data.map((item, index) => (
                      <tr key={index} className="border-t border-border">
                        <td className="p-2 text-foreground">{item.date}</td>
                        <td className="p-2 text-right font-mono text-foreground">
                          {item.value.toFixed(1)}{currentMetric.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;