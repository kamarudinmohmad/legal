import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { 
  BarChart3, 
  Download, 
  Calendar,
  DollarSign,
  Clock,
  TrendingUp,
  PieChart,
  Users,
  FolderOpen
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { mockDashboardStats, mockCases, mockClients } from '../../data/mockData';

const Reports = () => {
  const [dateRange, setDateRange] = useState('month');
  const [reportType, setReportType] = useState('overview');

  const reportCards = [
    {
      title: 'Revenue Report',
      description: 'Monthly revenue breakdown and trends',
      icon: DollarSign,
      value: `$${mockDashboardStats.monthlyRevenue.toLocaleString()}`,
      change: '+12.5%',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Time Analytics',
      description: 'Billable hours and productivity metrics',
      icon: Clock,
      value: `${mockDashboardStats.billableHours}h`,
      change: '+8.3%',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Case Performance',
      description: 'Case completion and success rates',
      icon: FolderOpen,
      value: `${mockDashboardStats.activeCases}`,
      change: '+5.2%',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Client Growth',
      description: 'New clients and retention metrics',
      icon: Users,
      value: `${mockDashboardStats.activeClients}`,
      change: '+15.7%',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const casesByStatus = {
    Active: mockCases.filter(c => c.status === 'Active').length,
    'In Review': mockCases.filter(c => c.status === 'In Review').length,
    Closed: mockCases.filter(c => c.status === 'Closed').length
  };

  const casesByPriority = {
    High: mockCases.filter(c => c.priority === 'High').length,
    Medium: mockCases.filter(c => c.priority === 'Medium').length,
    Low: mockCases.filter(c => c.priority === 'Low').length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
          <p className="text-slate-600 mt-1">Analytics and insights for your practice</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last Week</SelectItem>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="quarter">Last Quarter</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-orange-600 hover:bg-orange-700">
            <Download className="mr-2" size={16} />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{card.title}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{card.value}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <TrendingUp size={12} className="text-emerald-500" />
                      <span className="text-xs text-emerald-600">{card.change}</span>
                      <span className="text-xs text-slate-500">vs last period</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <Icon className={card.color} size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cases by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart size={20} />
              <span>Cases by Status</span>
            </CardTitle>
            <CardDescription>Distribution of cases by current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(casesByStatus).map(([status, count]) => {
                const percentage = ((count / mockCases.length) * 100).toFixed(1);
                const statusColor = 
                  status === 'Active' ? 'bg-emerald-500' :
                  status === 'In Review' ? 'bg-blue-500' :
                  'bg-slate-500';
                
                return (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${statusColor}`}></div>
                      <span className="text-sm font-medium text-slate-700">{status}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${statusColor}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 w-12 text-right">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Cases by Priority */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 size={20} />
              <span>Cases by Priority</span>
            </CardTitle>
            <CardDescription>Case distribution by priority level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(casesByPriority).map(([priority, count]) => {
                const percentage = ((count / mockCases.length) * 100).toFixed(1);
                const priorityColor = 
                  priority === 'High' ? 'bg-red-500' :
                  priority === 'Medium' ? 'bg-yellow-500' :
                  'bg-green-500';
                
                return (
                  <div key={priority} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${priorityColor}`}></div>
                      <span className="text-sm font-medium text-slate-700">{priority}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${priorityColor}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 w-12 text-right">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign size={20} />
            <span>Financial Overview</span>
          </CardTitle>
          <CardDescription>Revenue and billing analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">${mockDashboardStats.totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-emerald-600 mt-1">+18.2% from last period</p>
            </div>
            <div className="text-center p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600">Monthly Revenue</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">${mockDashboardStats.monthlyRevenue.toLocaleString()}</p>
              <p className="text-xs text-emerald-600 mt-1">+12.5% from last month</p>
            </div>
            <div className="text-center p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600">Pending Invoices</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{mockDashboardStats.pendingInvoices}</p>
              <p className="text-xs text-yellow-600 mt-1">-2 from last week</p>
            </div>
            <div className="text-center p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600">Overdue Invoices</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{mockDashboardStats.overdueInvoices}</p>
              <p className="text-xs text-red-600 mt-1">+1 from last week</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Generate Custom Reports</CardTitle>
          <CardDescription>Create detailed reports for specific time periods and metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-20 flex-col space-y-2 bg-blue-600 hover:bg-blue-700">
              <BarChart3 size={20} />
              <span className="text-sm">Time Report</span>
            </Button>
            <Button className="h-20 flex-col space-y-2 bg-emerald-600 hover:bg-emerald-700">
              <DollarSign size={20} />
              <span className="text-sm">Financial Report</span>
            </Button>
            <Button className="h-20 flex-col space-y-2 bg-purple-600 hover:bg-purple-700">
              <FolderOpen size={20} />
              <span className="text-sm">Case Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;