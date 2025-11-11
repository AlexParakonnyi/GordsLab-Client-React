import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Calendar, Clock, Plus, Edit, Trash2, Fan, Lightbulb, Timer } from 'lucide-react';
import { mockSchedules } from '../utils/mock';
import { useToast } from '../hooks/use-toast';

const ScheduleManager = () => {
  const [schedules, setSchedules] = useState(mockSchedules);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    device: '',
    deviceId: 1,
    action: 'on',
    time: '',
    days: [],
    active: true
  });

  const days = [
    { id: 'mon', label: 'Mon' },
    { id: 'tue', label: 'Tue' },
    { id: 'wed', label: 'Wed' },
    { id: 'thu', label: 'Thu' },
    { id: 'fri', label: 'Fri' },
    { id: 'sat', label: 'Sat' },
    { id: 'sun', label: 'Sun' }
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      device: '',
      deviceId: 1,
      action: 'on',
      time: '',
      days: [],
      active: true
    });
    setEditingSchedule(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // In real implementation: GET ${process.env.REACT_APP_IOT_SCHEDULE_URL}/create?data=...
    
    if (editingSchedule) {
      setSchedules(prev => prev.map(schedule => 
        schedule.id === editingSchedule.id 
          ? { ...formData, id: editingSchedule.id }
          : schedule
      ));
      toast({ title: "Schedule Updated" });
    } else {
      const newSchedule = {
        ...formData,
        id: Date.now()
      };
      setSchedules(prev => [...prev, newSchedule]);
      toast({ title: "Schedule Created" });
    }
    
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (schedule) => {
    setFormData(schedule);
    setEditingSchedule(schedule);
    setIsDialogOpen(true);
  };

  const handleDelete = (scheduleId) => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_SCHEDULE_URL}/delete?id=${scheduleId}
    setSchedules(prev => prev.filter(s => s.id !== scheduleId));
    toast({ title: "Schedule Deleted" });
  };

  const toggleSchedule = (scheduleId) => {
    // In real implementation: GET ${process.env.REACT_APP_IOT_SCHEDULE_URL}/toggle?id=${scheduleId}
    setSchedules(prev => prev.map(schedule => 
      schedule.id === scheduleId 
        ? { ...schedule, active: !schedule.active }
        : schedule
    ));
  };

  const getDeviceIcon = (device) => {
    return device === 'fans' ? Fan : Lightbulb;
  };

  const getDeviceName = (device, deviceId) => {
    if (device === 'fans') return `Fan ${deviceId}`;
    if (device === 'lamps') return `Lamp ${deviceId}`;
    return 'Device';
  };

  const formatDays = (daysList) => {
    if (daysList.length === 7) return 'Every day';
    return daysList.map(day => days.find(d => d.id === day)?.label).join(', ');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">Schedule Management</h3>
          <p className="text-muted-foreground">Automated device control with scheduling</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule
            </Button>
          </DialogTrigger>
          
          <DialogContent className="sm:max-w-[425px] bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">
                {editingSchedule ? 'Edit Schedule' : 'New Schedule'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Configure automated device control
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Morning Light"
                  className="bg-background border-border text-foreground"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Device</Label>
                  <Select value={formData.device} onValueChange={(value) => setFormData({...formData, device: value})}>
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue placeholder="Select device" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="fans">Fans</SelectItem>
                      <SelectItem value="lamps">Lamps</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Number</Label>
                  <Select value={formData.deviceId.toString()} onValueChange={(value) => setFormData({...formData, deviceId: parseInt(value)})}>
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Action</Label>
                  <Select value={formData.action} onValueChange={(value) => setFormData({...formData, action: value})}>
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="on">Turn On</SelectItem>
                      <SelectItem value="off">Turn Off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="text-foreground">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="bg-background border-border text-foreground"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-foreground">Days of Week</Label>
                <div className="grid grid-cols-7 gap-2">
                  {days.map(day => (
                    <div key={day.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={day.id}
                        checked={formData.days.includes(day.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setFormData({...formData, days: [...formData.days, day.id]});
                          } else {
                            setFormData({...formData, days: formData.days.filter(d => d !== day.id)});
                          }
                        }}
                        className="border-border"
                      />
                      <Label htmlFor={day.id} className="text-sm text-foreground">{day.label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.active}
                  onCheckedChange={(checked) => setFormData({...formData, active: checked})}
                  className="data-[state=checked]:bg-primary"
                />
                <Label className="text-foreground">Active</Label>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                  {editingSchedule ? 'Update' : 'Create'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="border-border text-foreground hover:bg-muted"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Schedules List */}
      <div className="space-y-4">
        {schedules.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="text-center py-8">
              <Timer className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Schedules</h3>
              <p className="text-muted-foreground">Create your first automated schedule</p>
            </CardContent>
          </Card>
        ) : (
          schedules.map(schedule => {
            const DeviceIcon = getDeviceIcon(schedule.device);
            return (
              <Card key={schedule.id} className={`transition-all duration-300 border-border ${schedule.active ? 'bg-card' : 'bg-muted/30'}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${schedule.device === 'fans' ? 'bg-blue-500/10' : 'bg-yellow-500/10'}`}>
                        <DeviceIcon className={`h-6 w-6 ${schedule.device === 'fans' ? 'text-blue-400' : 'text-yellow-400'}`} />
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-foreground">{schedule.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                          <span>{getDeviceName(schedule.device, schedule.deviceId)}</span>
                          <span>•</span>
                          <span>{schedule.action === 'on' ? 'Turn On' : 'Turn Off'}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{schedule.time}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {formatDays(schedule.days)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge variant={schedule.active ? "default" : "secondary"} className={schedule.active ? "bg-primary" : ""}>
                        {schedule.active ? 'Active' : 'Inactive'}
                      </Badge>
                      
                      <Switch
                        checked={schedule.active}
                        onCheckedChange={() => toggleSchedule(schedule.id)}
                        className="data-[state=checked]:bg-primary"
                      />
                      
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(schedule)}
                          className="text-muted-foreground hover:text-foreground hover:bg-muted"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(schedule.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ScheduleManager;