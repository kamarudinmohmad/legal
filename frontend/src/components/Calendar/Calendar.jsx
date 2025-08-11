import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import AddEventModal from '../Modals/AddEventModal';

const Calendar = () => {
  const { calendarEvents, cases, addCalendarEvent } = useData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, day
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getEventsForDay = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter(event => event.date === dateStr);
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'hearing': return 'bg-red-100 text-red-800';
      case 'deadline': return 'bg-orange-100 text-orange-800';
      case 'consultation': return 'bg-emerald-100 text-emerald-800';
      case 'deposition': return 'bg-purple-100 text-purple-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const days = getDaysInMonth(currentDate);
  const todayEvents = calendarEvents.filter(event => {
    const today = new Date().toISOString().split('T')[0];
    return event.date === today;
  });

  const upcomingEvents = calendarEvents
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Calendar</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Manage your schedule and appointments</p>
        </div>
        <Button 
          className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto"
          onClick={() => setIsAddEventModalOpen(true)}
        >
          <Plus className="mr-2" size={16} />
          New Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <CalendarIcon size={20} />
                <span>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                  <ChevronLeft size={16} />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                  Today
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1">
              {/* Days of week header */}
              {daysOfWeek.map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-slate-600 border-b">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {days.map((day, index) => {
                const isToday = day && 
                  currentDate.getMonth() === new Date().getMonth() && 
                  currentDate.getFullYear() === new Date().getFullYear() && 
                  day === new Date().getDate();
                
                const dayEvents = day ? getEventsForDay(day) : [];
                
                return (
                  <div 
                    key={index} 
                    className={`min-h-[80px] lg:min-h-[100px] p-2 border border-slate-200 ${
                      day ? 'bg-white hover:bg-slate-50 cursor-pointer' : 'bg-slate-50'
                    } ${isToday ? 'bg-orange-50 border-orange-200' : ''}`}
                  >
                    {day && (
                      <>
                        <div className={`text-sm font-medium ${isToday ? 'text-orange-600' : 'text-slate-900'}`}>
                          {day}
                        </div>
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 2).map(event => (
                            <div 
                              key={event.id} 
                              className="text-xs p-1 rounded truncate bg-blue-100 text-blue-800"
                              title={`${event.title} - ${event.time}`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-slate-500">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Today's Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Clock size={20} />
              <span>Today's Events</span>
            </CardTitle>
            <CardDescription className="text-sm">Your schedule for today</CardDescription>
          </CardHeader>
          <CardContent>
            {todayEvents.length > 0 ? (
              <div className="space-y-3">
                {todayEvents.map(event => (
                  <div key={event.id} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900 text-sm">{event.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock size={12} className="text-slate-400" />
                          <span className="text-xs text-slate-600">{event.time}</span>
                        </div>
                        {event.location && (
                          <div className="flex items-center space-x-2 mt-1">
                            <MapPin size={12} className="text-slate-400" />
                            <span className="text-xs text-slate-600">{event.location}</span>
                          </div>
                        )}
                        <Badge className={`${getEventTypeColor(event.type)} text-xs mt-2`}>
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CalendarIcon size={48} className="text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No events today</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => setIsAddEventModalOpen(true)}
                >
                  Add Event
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Events</CardTitle>
          <CardDescription className="text-sm">Your scheduled appointments and deadlines</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-4">
              {upcomingEvents.map(event => {
                const associatedCase = event.caseId ? cases.find(c => c.id === event.caseId) : null;
                return (
                  <div key={event.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className={`w-3 h-3 rounded-full ${
                          event.type === 'meeting' ? 'bg-blue-500' :
                          event.type === 'hearing' ? 'bg-red-500' :
                          event.type === 'deadline' ? 'bg-orange-500' :
                          event.type === 'consultation' ? 'bg-emerald-500' :
                          'bg-purple-500'
                        }`}></div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-slate-900">{event.title}</h4>
                        <div className="flex flex-wrap items-center gap-4 mt-1">
                          <div className="flex items-center space-x-1">
                            <CalendarIcon size={12} className="text-slate-400" />
                            <span className="text-sm text-slate-600">{event.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={12} className="text-slate-400" />
                            <span className="text-sm text-slate-600">{event.time}</span>
                          </div>
                          {event.location && (
                            <div className="flex items-center space-x-1">
                              <MapPin size={12} className="text-slate-400" />
                              <span className="text-sm text-slate-600">{event.location}</span>
                            </div>
                          )}
                        </div>
                        {associatedCase && (
                          <div className="mt-1">
                            <span className="text-xs text-slate-500">Case: {associatedCase.caseNumber} - {associatedCase.title}</span>
                          </div>
                        )}
                        {event.description && (
                          <p className="text-sm text-slate-600 mt-1 line-clamp-2">{event.description}</p>
                        )}
                      </div>
                    </div>
                    <Badge className={getEventTypeColor(event.type)}>
                      {event.type}
                    </Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon size={48} className="text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">No upcoming events</p>
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-2"
                onClick={() => setIsAddEventModalOpen(true)}
              >
                Schedule Event
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Event Modal */}
      <AddEventModal 
        isOpen={isAddEventModalOpen}
        onClose={() => setIsAddEventModalOpen(false)}
        onAddEvent={addCalendarEvent}
        cases={cases}
      />
    </div>
  );
};

export default Calendar;