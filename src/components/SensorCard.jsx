import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

const SensorCard = ({ title, value, icon: Icon, color, bgColor, status }) => {
  const getStatusBadge = () => {
    switch (status) {
      case 'critical':
        return <Badge variant="destructive" className="text-xs">Critical</Badge>;
      case 'warning':
        return <Badge variant="outline" className="text-xs border-yellow-500 text-yellow-700 dark:text-yellow-400">Warning</Badge>;
      default:
        return <Badge variant="outline" className="text-xs border-green-500 text-green-700 dark:text-green-400">Normal</Badge>;
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-card/70 backdrop-blur border-border hover:border-primary/50 animate-float">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-lg transition-all duration-300 group-hover:scale-110", bgColor)}>
            <Icon className={cn("h-6 w-6 transition-colors duration-300", color)} />
          </div>
          {getStatusBadge()}
        </div>
        
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground group-hover:scale-105 transition-transform duration-300">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SensorCard;