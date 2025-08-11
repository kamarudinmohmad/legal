import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { 
  Play, 
  Pause, 
  Square,
  Clock,
  DollarSign,
  Calendar,
  Plus,
  Eye
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { useData } from '../../context/DataContext';
import { useToast } from '../../hooks/use-toast';

const TimeTracking = () => {
  const { timeEntries, cases, addTimeEntry } = useData();
  const { toast } = useToast();
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedCase, setSelectedCase] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState(null);
  const intervalRef = useRef(null);

  // Update timer every second when tracking
  useEffect(() => {
    if (isTracking) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTracking]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    if (!isTracking) {
      // Start tracking
      if (!selectedCase) {
        toast({
          title: "Error",
          description: "Please select a case before starting the timer.",
          variant: "destructive",
        });
        return;
      }
      setIsTracking(true);
      setStartTime(new Date());
      toast({
        title: "Timer Started",
        description: "Time tracking has begun for the selected case.",
      });
    } else {
      // Stop tracking
      setIsTracking(false);
      toast({
        title: "Timer Stopped",
        description: "Time tracking has been paused.",
      });
    }
  };

  const handleReset = () => {
    setIsTracking(false);
    setCurrentTime(0);
    setStartTime(null);
    toast({
      title: "Timer Reset",
      description: "Timer has been reset to 00:00:00",
    });
  };

  const handleSaveEntry = () => {
    if (!selectedCase || !description || currentTime === 0) {
      toast({
        title: "Error",
        description: "Please fill in all fields and track some time before saving.",
        variant: "destructive",
      });
      return;
    }

    const selectedCaseData = cases.find(c => c.id === parseInt(selectedCase));
    const hours = currentTime / 3600;
    const rate = 200; // Default hourly rate

    const newEntry = {
      id: Date.now(),
      caseId: parseInt(selectedCase),
      date: new Date().toISOString().split('T')[0],
      description: description,
      hours: parseFloat(hours.toFixed(2)),
      rate: rate,
      lawyer: 'Kamarudin Mohmad Chinki',
      billable: true
    };

    addTimeEntry(newEntry);

    // Reset the form
    setCurrentTime(0);
    setDescription('');
    setIsTracking(false);
    setStartTime(null);

    toast({
      title: "Success",
      description: `Time entry saved: ${hours.toFixed(2)} hours for ${selectedCaseData?.title}`,
    });
  };

  const getCurrentDateTime = () => {
    return new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const totalHoursToday = timeEntries
    .filter(entry => entry.date === new Date().toISOString().split('T')[0])
    .reduce((sum, entry) => sum + entry.hours, 0);

  const totalBillableToday = timeEntries
    .filter(entry => entry.date === new Date().toISOString().split('T')[0] && entry.billable)
    .reduce((sum, entry) => sum + (entry.hours * entry.rate), 0);

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Time Tracking</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Track billable hours and manage time entries</p>
        </div>
      </div>

      {/* Current Time Display */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-sm font-medium text-slate-600 mb-2">Current Date & Time</div>
            <div className="text-lg font-mono text-slate-900">{getCurrentDateTime()}</div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Hours Today</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900">{totalHoursToday.toFixed(1)}h</p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-blue-50 ml-3">
                <Clock className="text-blue-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Billable Today</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900">${totalBillableToday.toLocaleString()}</p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-emerald-50 ml-3">
                <DollarSign className="text-emerald-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Current Session</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900 font-mono">{formatTime(currentTime)}</p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-purple-50 ml-3">
                <Calendar className="text-purple-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time Tracker */}
      <Card className={`${isTracking ? 'ring-2 ring-green-500 bg-green-50' : ''}`}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock size={20} />
            <span>Time Tracker</span>
            {isTracking && (
              <span className="text-green-600 text-sm font-medium bg-green-100 px-2 py-1 rounded-full">
                ● RECORDING
              </span>
            )}
          </CardTitle>
          <CardDescription className="text-sm">Start tracking time for your current task</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Select Case *</label>
              <Select value={selectedCase} onValueChange={setSelectedCase} disabled={isTracking}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a case" />
                </SelectTrigger>
                <SelectContent>
                  {cases.map((case_) => (
                    <SelectItem key={case_.id} value={case_.id.toString()}>
                      {case_.caseNumber} - {case_.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Current Timer</label>
              <div className={`text-4xl font-mono font-bold flex items-center h-10 ${
                isTracking ? 'text-green-600' : 'text-slate-900'
              }`}>
                {formatTime(currentTime)}
              </div>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Task Description *</label>
            <Textarea
              placeholder="Describe what you're working on..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              disabled={isTracking}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={handleStartStop}
              className={`${
                isTracking 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : 'bg-emerald-600 hover:bg-emerald-700'
              } min-w-[120px]`}
            >
              {isTracking ? (
                <>
                  <Pause className="mr-2" size={16} />
                  Stop
                </>
              ) : (
                <>
                  <Play className="mr-2" size={16} />
                  Start
                </>
              )}
            </Button>
            <Button variant="outline" onClick={handleReset} disabled={isTracking}>
              <Square className="mr-2" size={16} />
              Reset
            </Button>
            <Button 
              className="bg-orange-600 hover:bg-orange-700" 
              onClick={handleSaveEntry}
              disabled={isTracking || currentTime === 0}
            >
              <Plus className="mr-2" size={16} />
              Save Entry
            </Button>
          </div>

          {startTime && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Started:</strong> {startTime.toLocaleTimeString()} | 
                <strong> Duration:</strong> {formatTime(currentTime)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Time Entries */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Time Entries</CardTitle>
          <CardDescription className="text-sm">Your recent time tracking entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Case</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Lawyer</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {timeEntries.slice(0, 10).map((entry) => {
                  const case_ = cases.find(c => c.id === entry.caseId);
                  return (
                    <TableRow key={entry.id} className="hover:bg-slate-50">
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} className="text-slate-400" />
                          <span className="text-sm">{entry.date}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{case_?.title || 'Unknown Case'}</p>
                          <p className="text-xs text-slate-500">{case_?.caseNumber}</p>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm truncate" title={entry.description}>
                          {entry.description}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Clock size={14} className="text-slate-400" />
                          <span className="text-sm font-medium">{entry.hours}h</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">${entry.rate}/hr</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <DollarSign size={14} className="text-slate-400" />
                          <span className="text-sm font-medium">${(entry.hours * entry.rate).toLocaleString()}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{entry.lawyer}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Eye size={14} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimeTracking;