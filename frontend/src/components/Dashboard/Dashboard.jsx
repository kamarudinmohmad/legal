import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  FolderOpen, 
  Users, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  Plus
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import AddCaseModal from '../Modals/AddCaseModal';
import AddClientModal from '../Modals/AddClientModal';
import AddTaskModal from '../Modals/AddTaskModal';
import CreateInvoiceModal from '../Modals/CreateInvoiceModal';
import { mockDashboardStats, mockCalendarEvents } from '../../data/mockData';

const Dashboard = () => {
  const { cases, clients, tasks, addCase, addClient, addTask, createInvoice } = useData();
  const [isAddCaseModalOpen, setIsAddCaseModalOpen] = useState(false);
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isCreateInvoiceModalOpen, setIsCreateInvoiceModalOpen] = useState(false);

  const stats = [
    {
      title: 'Total Cases',
      value: cases.length,
      icon: FolderOpen,
      description: `${cases.filter(c => c.status === 'Active').length} active cases`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Clients',
      value: clients.filter(c => c.status === 'Active').length,
      icon: Users,
      description: `${clients.length} total clients`,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Monthly Revenue',
      value: `$${mockDashboardStats.monthlyRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'This month',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Billable Hours',
      value: mockDashboardStats.billableHours,
      icon: Clock,
      description: 'This month',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const recentCases = cases.slice(0, 3);
  const upcomingTasks = tasks.filter(task => task.status !== 'Completed').slice(0, 3);
  const todayEvents = mockCalendarEvents.slice(0, 3);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'In Review': return 'bg-blue-100 text-blue-800';
      case 'Closed': return 'bg-slate-100 text-slate-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'hearing': return 'bg-red-100 text-red-800';
      case 'deadline': return 'bg-orange-100 text-orange-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Welcome back, Kamarudin. Here's your practice overview.</p>
        </div>
        <Link to="/reports">
          <Button className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto">
            <TrendingUp className="mr-2" size={16} />
            View Reports
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                    <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.description}</p>
                  </div>
                  <div className={`p-2 lg:p-3 rounded-lg ${stat.bgColor} ml-3`}>
                    <Icon className={stat.color} size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {/* Recent Cases */}
        <Card className="lg:col-span-2 xl:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <FolderOpen size={18} />
              <span>Recent Cases</span>
            </CardTitle>
            <CardDescription className="text-sm">Your most recently updated cases</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentCases.map((case_) => (
              <div key={case_.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-slate-900 text-sm truncate">{case_.title}</h4>
                  <p className="text-xs text-slate-600 mb-2">{case_.client}</p>
                  <div className="flex flex-wrap items-center gap-1">
                    <Badge variant="outline" className={`${getStatusColor(case_.status)} text-xs`}>
                      {case_.status}
                    </Badge>
                    <Badge variant="outline" className={`${getPriorityColor(case_.priority)} text-xs`}>
                      {case_.priority}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/cases">
              <Button variant="outline" className="w-full text-sm">View All Cases</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <CheckCircle size={18} />
              <span>Upcoming Tasks</span>
            </CardTitle>
            <CardDescription className="text-sm">Tasks requiring your attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-slate-900 text-sm">{task.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">Due: {task.dueDate}</p>
                  <Badge variant="outline" className={`${getPriorityColor(task.priority)} text-xs mt-1`}>
                    {task.priority}
                  </Badge>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full text-sm">View All Tasks</Button>
          </CardContent>
        </Card>

        {/* Today's Calendar */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Calendar size={18} />
              <span>Today's Schedule</span>
            </CardTitle>
            <CardDescription className="text-sm">Your upcoming appointments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayEvents.map((event) => (
              <div key={event.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-slate-900 text-sm">{event.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{event.time}</p>
                  <Badge variant="outline" className={`${getEventTypeColor(event.type)} text-xs mt-1`}>
                    {event.type}
                  </Badge>
                </div>
              </div>
            ))}
            <Link to="/calendar">
              <Button variant="outline" className="w-full text-sm">View Full Calendar</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
          <CardDescription className="text-sm">Common tasks to get you started</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <Button 
              className="h-16 lg:h-20 flex-col space-y-1 lg:space-y-2 bg-blue-600 hover:bg-blue-700 text-xs lg:text-sm"
              onClick={() => setIsAddCaseModalOpen(true)}
            >
              <FolderOpen size={18} />
              <span>New Case</span>
            </Button>
            <Button 
              className="h-16 lg:h-20 flex-col space-y-1 lg:space-y-2 bg-emerald-600 hover:bg-emerald-700 text-xs lg:text-sm"
              onClick={() => setIsAddClientModalOpen(true)}
            >
              <Users size={18} />
              <span>Add Client</span>
            </Button>
            <Button 
              className="h-16 lg:h-20 flex-col space-y-1 lg:space-y-2 bg-purple-600 hover:bg-purple-700 text-xs lg:text-sm"
              onClick={() => setIsAddTaskModalOpen(true)}
            >
              <Clock size={18} />
              <span>Add Task</span>
            </Button>
            <Button 
              className="h-16 lg:h-20 flex-col space-y-1 lg:space-y-2 bg-orange-600 hover:bg-orange-700 text-xs lg:text-sm"
              onClick={() => setIsCreateInvoiceModalOpen(true)}
            >
              <DollarSign size={18} />
              <span>Create Invoice</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <AddCaseModal 
        isOpen={isAddCaseModalOpen}
        onClose={() => setIsAddCaseModalOpen(false)}
        onAddCase={addCase}
      />
      
      <AddClientModal 
        isOpen={isAddClientModalOpen}
        onClose={() => setIsAddClientModalOpen(false)}
        onAddClient={addClient}
      />
      
      <AddTaskModal 
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        onAddTask={addTask}
        cases={cases}
      />
      
      <CreateInvoiceModal 
        isOpen={isCreateInvoiceModalOpen}
        onClose={() => setIsCreateInvoiceModalOpen(false)}
        onCreateInvoice={createInvoice}
        cases={cases}
        clients={clients}
      />
    </div>
  );
};

export default Dashboard;