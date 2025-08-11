import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { useToast } from '../../hooks/use-toast';
import { 
  FileText, 
  Download, 
  Calendar,
  BarChart3,
  DollarSign,
  Clock,
  Users,
  FolderOpen
} from 'lucide-react';

const CreateReportModal = ({ isOpen, onClose, cases, clients, timeEntries, invoices }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    reportType: 'financial',
    reportName: '',
    dateFrom: '',
    dateTo: '',
    includeCharts: true,
    includeSummary: true,
    includeDetails: true,
    format: 'pdf'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateReportData = () => {
    const currentDate = new Date().toISOString().split('T')[0];
    const fromDate = formData.dateFrom || '2024-01-01';
    const toDate = formData.dateTo || currentDate;

    let reportData = {
      title: formData.reportName || `${getReportTypeName(formData.reportType)} Report`,
      generatedDate: currentDate,
      dateRange: `${fromDate} to ${toDate}`,
      type: formData.reportType,
      includeCharts: formData.includeCharts,
      includeSummary: formData.includeSummary,
      includeDetails: formData.includeDetails
    };

    switch (formData.reportType) {
      case 'financial':
        reportData.data = {
          totalRevenue: invoices.reduce((sum, inv) => sum + inv.amount, 0),
          paidInvoices: invoices.filter(inv => inv.status === 'Paid').length,
          pendingInvoices: invoices.filter(inv => inv.status === 'Pending').length,
          overdueInvoices: invoices.filter(inv => inv.status === 'Overdue').length,
          averageInvoiceAmount: invoices.length > 0 ? invoices.reduce((sum, inv) => sum + inv.amount, 0) / invoices.length : 0,
          monthlyRevenue: invoices.reduce((sum, inv) => sum + inv.amount, 0) / 12
        };
        break;
      
      case 'time':
        reportData.data = {
          totalHours: timeEntries.reduce((sum, entry) => sum + entry.hours, 0),
          billableHours: timeEntries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0),
          totalEntries: timeEntries.length,
          averageHoursPerEntry: timeEntries.length > 0 ? timeEntries.reduce((sum, entry) => sum + entry.hours, 0) / timeEntries.length : 0,
          totalBillableAmount: timeEntries.filter(entry => entry.billable).reduce((sum, entry) => sum + (entry.hours * entry.rate), 0)
        };
        break;
      
      case 'cases':
        reportData.data = {
          totalCases: cases.length,
          activeCases: cases.filter(c => c.status === 'Active').length,
          closedCases: cases.filter(c => c.status === 'Closed').length,
          highPriorityCases: cases.filter(c => c.priority === 'High').length,
          totalBilledHours: cases.reduce((sum, c) => sum + c.billedHours, 0),
          totalBilledAmount: cases.reduce((sum, c) => sum + c.totalBilled, 0)
        };
        break;
      
      case 'clients':
        reportData.data = {
          totalClients: clients.length,
          activeClients: clients.filter(c => c.status === 'Active').length,
          inactiveClients: clients.filter(c => c.status === 'Inactive').length,
          totalClientRevenue: clients.reduce((sum, c) => sum + c.totalBilled, 0),
          averageRevenuePerClient: clients.length > 0 ? clients.reduce((sum, c) => sum + c.totalBilled, 0) / clients.length : 0
        };
        break;
    }

    return reportData;
  };

  const getReportTypeName = (type) => {
    switch (type) {
      case 'financial': return 'Financial';
      case 'time': return 'Time Tracking';
      case 'cases': return 'Case Analysis';
      case 'clients': return 'Client Overview';
      default: return 'Custom';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.reportName) {
      toast({
        title: "Error",
        description: "Please enter a report name.",
        variant: "destructive",
      });
      return;
    }

    const reportData = generateReportData();
    
    // Generate and download the report
    downloadReport(reportData);
    
    toast({
      title: "Report Generated!",
      description: `${reportData.title} has been created and downloaded successfully.`,
    });

    // Reset form
    setFormData({
      reportType: 'financial',
      reportName: '',
      dateFrom: '',
      dateTo: '',
      includeCharts: true,
      includeSummary: true,
      includeDetails: true,
      format: 'pdf'
    });

    onClose();
  };

  const downloadReport = (reportData) => {
    let content = '';
    
    if (formData.format === 'csv') {
      content = generateCSVReport(reportData);
    } else {
      content = generateTextReport(reportData);
    }
    
    const mimeType = formData.format === 'csv' ? 'text/csv' : 'text/plain';
    const fileExtension = formData.format === 'csv' ? '.csv' : '.txt';
    
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportData.title.replace(/\s+/g, '_')}${fileExtension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const generateCSVReport = (reportData) => {
    let csv = `Report: ${reportData.title}\n`;
    csv += `Generated: ${reportData.generatedDate}\n`;
    csv += `Date Range: ${reportData.dateRange}\n\n`;
    
    if (reportData.type === 'financial') {
      csv += 'Financial Data\n';
      csv += 'Metric,Value\n';
      csv += `Total Revenue,$${reportData.data.totalRevenue}\n`;
      csv += `Paid Invoices,${reportData.data.paidInvoices}\n`;
      csv += `Pending Invoices,${reportData.data.pendingInvoices}\n`;
      csv += `Overdue Invoices,${reportData.data.overdueInvoices}\n`;
      csv += `Average Invoice,$${reportData.data.averageInvoiceAmount.toFixed(2)}\n`;
    } else if (reportData.type === 'time') {
      csv += 'Time Tracking Data\n';
      csv += 'Metric,Value\n';
      csv += `Total Hours,${reportData.data.totalHours}\n`;
      csv += `Billable Hours,${reportData.data.billableHours}\n`;
      csv += `Total Entries,${reportData.data.totalEntries}\n`;
      csv += `Average Hours per Entry,${reportData.data.averageHoursPerEntry.toFixed(2)}\n`;
      csv += `Total Billable Amount,$${reportData.data.totalBillableAmount}\n`;
    } else if (reportData.type === 'cases') {
      csv += 'Case Data\n';
      csv += 'Metric,Value\n';
      csv += `Total Cases,${reportData.data.totalCases}\n`;
      csv += `Active Cases,${reportData.data.activeCases}\n`;
      csv += `Closed Cases,${reportData.data.closedCases}\n`;
      csv += `High Priority Cases,${reportData.data.highPriorityCases}\n`;
      csv += `Total Billed Hours,${reportData.data.totalBilledHours}\n`;
      csv += `Total Billed Amount,$${reportData.data.totalBilledAmount}\n`;
    } else if (reportData.type === 'clients') {
      csv += 'Client Data\n';
      csv += 'Metric,Value\n';
      csv += `Total Clients,${reportData.data.totalClients}\n`;
      csv += `Active Clients,${reportData.data.activeClients}\n`;
      csv += `Inactive Clients,${reportData.data.inactiveClients}\n`;
      csv += `Total Client Revenue,$${reportData.data.totalClientRevenue}\n`;
      csv += `Average Revenue per Client,$${reportData.data.averageRevenuePerClient.toFixed(2)}\n`;
    }
    
    return csv;
  };

  const generateTextReport = (reportData) => {
    let content = `
${reportData.title.toUpperCase()}
${'='.repeat(reportData.title.length + 20)}

Generated: ${reportData.generatedDate}
Date Range: ${reportData.dateRange}
Report Type: ${getReportTypeName(reportData.type)}

`;

    if (formData.includeSummary) {
      content += `EXECUTIVE SUMMARY
==================

`;
      if (reportData.type === 'financial') {
        content += `This financial report provides a comprehensive overview of revenue, invoicing, and payment patterns.

Key Financial Highlights:
• Total Revenue: $${reportData.data.totalRevenue.toLocaleString()}
• Payment Success Rate: ${((reportData.data.paidInvoices / (reportData.data.paidInvoices + reportData.data.pendingInvoices + reportData.data.overdueInvoices)) * 100).toFixed(1)}%
• Average Invoice Value: $${reportData.data.averageInvoiceAmount.toFixed(2)}

`;
      } else if (reportData.type === 'time') {
        content += `This time tracking report analyzes productivity and billable hour utilization.

Key Time Metrics:
• Total Hours Tracked: ${reportData.data.totalHours.toFixed(1)} hours
• Billable Hour Percentage: ${((reportData.data.billableHours / reportData.data.totalHours) * 100).toFixed(1)}%
• Total Billable Revenue: $${reportData.data.totalBillableAmount.toLocaleString()}

`;
      } else if (reportData.type === 'cases') {
        content += `This case analysis report examines case distribution and performance metrics.

Key Case Insights:
• Case Completion Rate: ${((reportData.data.closedCases / reportData.data.totalCases) * 100).toFixed(1)}%
• High Priority Cases: ${reportData.data.highPriorityCases} (${((reportData.data.highPriorityCases / reportData.data.totalCases) * 100).toFixed(1)}%)
• Average Revenue per Case: $${(reportData.data.totalBilledAmount / reportData.data.totalCases).toFixed(2)}

`;
      } else if (reportData.type === 'clients') {
        content += `This client overview report analyzes client relationships and revenue generation.

Key Client Metrics:
• Client Retention Rate: ${((reportData.data.activeClients / reportData.data.totalClients) * 100).toFixed(1)}%
• Average Revenue per Client: $${reportData.data.averageRevenuePerClient.toFixed(2)}
• Total Client Value: $${reportData.data.totalClientRevenue.toLocaleString()}

`;
      }
    }

    if (formData.includeDetails) {
      content += `DETAILED BREAKDOWN
==================

`;
      
      if (reportData.type === 'financial') {
        content += `Revenue Analysis:
-----------------
Total Revenue Generated: $${reportData.data.totalRevenue.toLocaleString()}
Monthly Average Revenue: $${reportData.data.monthlyRevenue.toFixed(2)}

Invoice Status Distribution:
---------------------------
Paid Invoices: ${reportData.data.paidInvoices}
Pending Invoices: ${reportData.data.pendingInvoices}
Overdue Invoices: ${reportData.data.overdueInvoices}

Average Invoice Amount: $${reportData.data.averageInvoiceAmount.toFixed(2)}

`;
      } else if (reportData.type === 'time') {
        content += `Time Utilization Analysis:
-------------------------
Total Hours Logged: ${reportData.data.totalHours.toFixed(1)} hours
Billable Hours: ${reportData.data.billableHours.toFixed(1)} hours
Non-billable Hours: ${(reportData.data.totalHours - reportData.data.billableHours).toFixed(1)} hours

Productivity Metrics:
--------------------
Total Time Entries: ${reportData.data.totalEntries}
Average Hours per Entry: ${reportData.data.averageHoursPerEntry.toFixed(2)} hours
Total Billable Amount: $${reportData.data.totalBillableAmount.toLocaleString()}

`;
      } else if (reportData.type === 'cases') {
        content += `Case Distribution Analysis:
--------------------------
Total Cases: ${reportData.data.totalCases}
Active Cases: ${reportData.data.activeCases}
Closed Cases: ${reportData.data.closedCases}
High Priority Cases: ${reportData.data.highPriorityCases}

Financial Performance:
---------------------
Total Billed Hours: ${reportData.data.totalBilledHours.toFixed(1)} hours
Total Billed Amount: $${reportData.data.totalBilledAmount.toLocaleString()}
Average Hours per Case: ${(reportData.data.totalBilledHours / reportData.data.totalCases).toFixed(2)} hours

`;
      } else if (reportData.type === 'clients') {
        content += `Client Portfolio Analysis:
--------------------------
Total Clients: ${reportData.data.totalClients}
Active Clients: ${reportData.data.activeClients}
Inactive Clients: ${reportData.data.inactiveClients}

Revenue Analysis:
----------------
Total Client Revenue: $${reportData.data.totalClientRevenue.toLocaleString()}
Average Revenue per Client: $${reportData.data.averageRevenuePerClient.toFixed(2)}
Client Retention Rate: ${((reportData.data.activeClients / reportData.data.totalClients) * 100).toFixed(1)}%

`;
      }
    }

    content += `

REPORT SPECIFICATIONS
=====================
Report Generated By: CaseFox Legal Practice Management
Generated On: ${new Date().toLocaleString()}
Report Format: ${formData.format.toUpperCase()}
Include Charts: ${formData.includeCharts ? 'Yes' : 'No'}
Include Summary: ${formData.includeSummary ? 'Yes' : 'No'}
Include Details: ${formData.includeDetails ? 'Yes' : 'No'}

This report was automatically generated and contains confidential information.
Please handle according to your organization's data security policies.
`;

    return content;
  };

  const reportTypes = [
    {
      value: 'financial',
      label: 'Financial Report',
      icon: DollarSign,
      description: 'Revenue, invoices, and billing analysis'
    },
    {
      value: 'time',
      label: 'Time Tracking Report',
      icon: Clock,
      description: 'Billable hours and time analysis'
    },
    {
      value: 'cases',
      label: 'Case Analysis Report',
      icon: FolderOpen,
      description: 'Case status, priorities, and metrics'
    },
    {
      value: 'clients',
      label: 'Client Overview Report',
      icon: Users,
      description: 'Client relationships and revenue'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg flex items-center space-x-2">
            <BarChart3 size={20} />
            <span>Create Custom Report</span>
          </DialogTitle>
          <DialogDescription className="text-sm">
            Generate detailed reports for your legal practice analytics.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Report Type Selection */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Report Type</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <div
                    key={type.value}
                    className={`cursor-pointer border rounded-lg p-3 transition-colors ${
                      formData.reportType === type.value
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => handleInputChange('reportType', type.value)}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon size={18} className={formData.reportType === type.value ? 'text-orange-600' : 'text-slate-400'} />
                      <div>
                        <p className="font-medium text-sm">{type.label}</p>
                        <p className="text-xs text-slate-500 mt-1">{type.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Report Details */}
          <div>
            <Label htmlFor="reportName" className="text-sm font-medium">Report Name *</Label>
            <Input
              id="reportName"
              value={formData.reportName}
              onChange={(e) => handleInputChange('reportName', e.target.value)}
              placeholder={`e.g., ${getReportTypeName(formData.reportType)} Report - ${new Date().toLocaleDateString()}`}
              required
              className="mt-1"
            />
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dateFrom" className="text-sm font-medium">From Date</Label>
              <Input
                id="dateFrom"
                type="date"
                value={formData.dateFrom}
                onChange={(e) => handleInputChange('dateFrom', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="dateTo" className="text-sm font-medium">To Date</Label>
              <Input
                id="dateTo"
                type="date"
                value={formData.dateTo}
                onChange={(e) => handleInputChange('dateTo', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {/* Report Options */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Report Options</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeCharts"
                  checked={formData.includeCharts}
                  onCheckedChange={(checked) => handleInputChange('includeCharts', checked)}
                />
                <Label htmlFor="includeCharts" className="text-sm">Include Charts and Visualizations</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeSummary"
                  checked={formData.includeSummary}
                  onCheckedChange={(checked) => handleInputChange('includeSummary', checked)}
                />
                <Label htmlFor="includeSummary" className="text-sm">Include Executive Summary</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeDetails"
                  checked={formData.includeDetails}
                  onCheckedChange={(checked) => handleInputChange('includeDetails', checked)}
                />
                <Label htmlFor="includeDetails" className="text-sm">Include Detailed Breakdown</Label>
              </div>
            </div>
          </div>

          {/* Output Format */}
          <div>
            <Label htmlFor="format" className="text-sm font-medium">Output Format</Label>
            <Select value={formData.format} onValueChange={(value) => handleInputChange('format', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF Document</SelectItem>
                <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                <SelectItem value="csv">CSV Data</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto">
              <Download size={16} className="mr-2" />
              Generate Report
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateReportModal;