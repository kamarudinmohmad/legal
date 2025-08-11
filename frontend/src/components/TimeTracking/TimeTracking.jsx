import React, { useState } from 'react';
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
import { mockTimeEntries, mockCases } from '../../data/mockData';

const TimeTracking = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedCase, setSelectedCase] = useState('');
  const [description, setDescription] = useState('');

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsTracking(!isTracking);
    if (!isTracking) {
      // Start timer logic would go here
    } else {
      // Stop timer logic would go here
    }
  };

  const handleReset = () => {
    setIsTracking(false);
    setCurrentTime(0);
  };

  const totalHoursToday = mockTimeEntries
    .filter(entry => entry.date === new Date().toISOString().split('T')[0])
    .reduce((sum, entry) => sum + entry.hours, 0);

  const totalBillableToday = mockTimeEntries
    .filter(entry => entry.date === new Date().toISOString().split('T')[0] && entry.billable)
    .reduce((sum, entry) => sum + (entry.hours * entry.rate), 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Time Tracking</h1>
          <p className="text-slate-600 mt-1">Track billable hours and manage time entries</p>
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Hours Today</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{totalHoursToday.toFixed(1)}h</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <Clock className="text-blue-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Billable Today</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">${totalBillableToday.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50">
                <DollarSign className="text-emerald-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Current Session</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatTime(currentTime)}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <Calendar className="text-purple-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time Tracker */}
      <Card>
        <CardHeader>
          <CardTitle>Time Tracker</CardTitle>
          <CardDescription>Start tracking time for your current task</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Select Case</label>
              <Select value={selectedCase} onValueChange={setSelectedCase}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a case" />
                </SelectTrigger>
                <SelectContent>
                  {mockCases.map((case_) => (
                    <SelectItem key={case_.id} value={case_.id.toString()}>
                      {case_.caseNumber} - {case_.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Current Time</label>
              <div className="text-3xl font-mono font-bold text-slate-900 flex items-center h-10">
                {formatTime(currentTime)}
              </div>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Task Description</label>
            <Textarea
              placeholder="Describe what you're working on..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-4">
            <Button
              onClick={handleStartStop}
              className={`${isTracking ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              {isTracking ? <Pause className="mr-2" size={16} /> : <Play className="mr-2" size={16} />}
              {isTracking ? 'Pause' : 'Start'}
            </Button>
            <Button variant="outline" onClick={handleReset}>
              <Square className="mr-2" size={16} />
              Reset
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Plus className="mr-2" size={16} />
              Save Entry
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Time Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Time Entries</CardTitle>
          <CardDescription>Your recent time tracking entries</CardDescription>
        </CardHeader>
        <CardContent>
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
              {mockTimeEntries.map((entry) => {
                const case_ = mockCases.find(c => c.id === entry.caseId);
                return (
                  <TableRow key={entry.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} className="text-slate-400" />
                        <span>{entry.date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-900">{case_?.title || 'Unknown Case'}</p>
                        <p className="text-sm text-slate-500">{case_?.caseNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{entry.description}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} className="text-slate-400" />
                        <span>{entry.hours}h</span>
                      </div>
                    </TableCell>
                    <TableCell>${entry.rate}/hr</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <DollarSign size={14} className="text-slate-400" />
                        <span>${(entry.hours * entry.rate).toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>{entry.lawyer}</TableCell>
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
        </CardContent>
      </Card>
    </div>
  );
};

export default TimeTracking;