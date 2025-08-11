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
  FolderOpen,
  Plus,
  FileText
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useData } from '../../context/DataContext';
import CreateReportModal from '../Modals/CreateReportModal';

const Reports = () => {
  const { cases, clients, timeEntries, invoices } = useData();
  const [dateRange, setDateRange] = useState('month');
  const [reportType, setReportType] = useState('overview');
  const [isCreateReportModalOpen, setIsCreateReportModalOpen] = useState(false);

  const reportCards = [
    {
      title: 'Revenue Report',
      description: 'Monthly revenue breakdown and trends',
      icon: DollarSign,
      value: `$${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}`,
      change: '+12.5%',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Time Analytics',
      description: 'Billable hours and productivity metrics',
      icon: Clock,
      value: `${timeEntries.reduce((sum, entry) => sum + entry.hours, 0).toFixed(1)}h`,
      change: '+8.3%',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Case Performance',
      description: 'Case completion and success rates',
      icon: FolderOpen,
      value: `${cases.filter(c => c.status === 'Active').length}`,
      change: '+5.2%',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Client Growth',
      description: 'New clients and retention metrics',
      icon: Users,
      value: `${clients.filter(c => c.status === 'Active').length}`,
      change: '+15.7%',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const casesByStatus = {
    Active: cases.filter(c => c.status === 'Active').length,
    'In Review': cases.filter(c => c.status === 'In Review').length,
    Closed: cases.filter(c => c.status === 'Closed').length
  };

  const casesByPriority = {
    High: cases.filter(c => c.priority === 'High').length,
    Medium: cases.filter(c => c.priority === 'Medium').length,
    Low: cases.filter(c => c.priority === 'Low').length
  };

  const quickReports = [
    {
      title: 'Financial Summary',
      description: 'Revenue, expenses, and profitability analysis',
      icon: DollarSign,
      type: 'financial',
      color: 'bg-emerald-600'
    },
    {
      title: 'Time Report',
      description: 'Billable hours breakdown and efficiency metrics',
      icon: Clock,
      type: 'time',
      color: 'bg-blue-600'
    },
    {
      title: 'Case Analysis',
      description: 'Case status, outcomes, and performance metrics',
      icon: FolderOpen,
      type: 'cases',
      color: 'bg-purple-600'
    },
    {
      title: 'Client Overview',
      description: 'Client retention, satisfaction, and revenue per client',
      icon: Users,
      type: 'clients',
      color: 'bg-orange-600'
    }
  ];

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Reports</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Analytics and insights for your practice</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last Week</SelectItem>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="quarter">Last Quarter</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            className="bg-orange-600 hover:bg-orange-700"
            onClick={() => setIsCreateReportModalOpen(true)}
          >
            <Plus className="mr-2" size={16} />
            Create Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {reportCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">{card.title}</p>
                    <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">{card.value}</p>
                    <div className="flex items-center space-x-1">
                      <TrendingUp size={12} className="text-emerald-500" />
                      <span className="text-xs text-emerald-600">{card.change}</span>
                      <span className="text-xs text-slate-500">vs last period</span>
                    </div>
                  </div>
                  <div className={`p-2 lg:p-3 rounded-lg ${card.bgColor} ml-3`}>
                    <Icon className={card.color} size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Cases by Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <PieChart size={20} />
              <span>Cases by Status</span>
            </CardTitle>
            <CardDescription className="text-sm">Distribution of cases by current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(casesByStatus).map(([status, count]) => {
                const percentage = cases.length > 0 ? ((count / cases.length) * 100).toFixed(1) : 0;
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
                      <div className="w-20 lg:w-24 bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${statusColor}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 w-8 text-right">{count}</span>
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
            <CardTitle className="flex items-center space-x-2 text-lg">
              <BarChart3 size={20} />
              <span>Cases by Priority</span>
            </CardTitle>
            <CardDescription className="text-sm">Case distribution by priority level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(casesByPriority).map(([priority, count]) => {
                const percentage = cases.length > 0 ? ((count / cases.length) * 100).toFixed(1) : 0;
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
                      <div className="w-20 lg:w-24 bg-slate-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${priorityColor}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 w-8 text-right">{count}</span>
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
          <CardTitle className="flex items-center space-x-2 text-lg">
            <DollarSign size={20} />
            <span>Financial Overview</span>
          </CardTitle>
          <CardDescription className="text-sm">Revenue and billing analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div className="text-center p-4 lg:p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600 mb-1">Total Revenue</p>
              <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">
                ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </p>
              <p className="text-xs text-emerald-600">+18.2% from last period</p>
            </div>
            <div className="text-center p-4 lg:p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600 mb-1">Paid Invoices</p>
              <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">
                ${invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </p>
              <p className="text-xs text-emerald-600">+12.5% from last month</p>
            </div>
            <div className="text-center p-4 lg:p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600 mb-1">Pending Invoices</p>
              <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">
                {invoices.filter(inv => inv.status === 'Pending').length}
              </p>
              <p className="text-xs text-yellow-600">-2 from last week</p>
            </div>
            <div className="text-center p-4 lg:p-6 bg-slate-50 rounded-lg">
              <p className="text-sm font-medium text-slate-600 mb-1">Billable Hours</p>
              <p className="text-xl lg:text-2xl font-bold text-slate-900 mb-1">
                {timeEntries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0).toFixed(1)}h
              </p>
              <p className="text-xs text-emerald-600">+8.3% efficiency</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Reports</CardTitle>
          <CardDescription className="text-sm">Generate common reports with one click</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickReports.map((report, index) => {
              const Icon = report.icon;
              return (
                <Button
                  key={index}
                  className={`h-20 lg:h-24 flex-col space-y-2 ${report.color} hover:opacity-90 text-white`}
                  onClick={() => setIsCreateReportModalOpen(true)}
                >
                  <Icon size={20} />
                  <div className="text-center">
                    <div className="text-sm font-medium">{report.title}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Create Report Modal */}
      <CreateReportModal 
        isOpen={isCreateReportModalOpen}
        onClose={() => setIsCreateReportModalOpen(false)}
        cases={cases}
        clients={clients}
        timeEntries={timeEntries}
        invoices={invoices}
      />
    </div>
  );
};

export default Reports;