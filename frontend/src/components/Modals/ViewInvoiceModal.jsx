import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  User, 
  FileText,
  Edit,
  Download,
  Send,
  FolderOpen
} from 'lucide-react';

const ViewInvoiceModal = ({ isOpen, onClose, invoice, onEdit }) => {
  if (!invoice) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-100 text-emerald-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      case 'Draft': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const handleDownload = () => {
    // Create invoice data for download
    const invoiceData = {
      invoiceNumber: invoice.invoiceNumber,
      clientName: invoice.clientName,
      caseNumber: invoice.caseNumber,
      amount: invoice.amount,
      dateIssued: invoice.dateIssued,
      dueDate: invoice.dueDate,
      status: invoice.status,
      billedHours: invoice.billedHours
    };

    // Create downloadable content
    const content = `
INVOICE: ${invoice.invoiceNumber}
=====================================

Client: ${invoice.clientName}
Case: ${invoice.caseNumber}
Amount: $${invoice.amount.toLocaleString()}
Hours: ${invoice.billedHours}h
Date Issued: ${invoice.dateIssued}
Due Date: ${invoice.dueDate}
Status: ${invoice.status}

Generated on: ${new Date().toLocaleString()}
    `.trim();

    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.invoiceNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">Invoice {invoice.invoiceNumber}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Invoice details and billing information
              </DialogDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={handleDownload}
                size="sm"
              >
                <Download size={16} className="mr-2" />
                Download
              </Button>
              <Button
                onClick={() => onEdit && onEdit(invoice)}
                className="bg-blue-600 hover:bg-blue-700"
                size="sm"
              >
                <Edit size={16} className="mr-2" />
                Edit
              </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Status */}
          <div className="flex flex-wrap gap-3">
            <Badge className={getStatusColor(invoice.status)} variant="outline">
              {invoice.status}
            </Badge>
          </div>

          {/* Invoice Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Client</p>
                  <p className="text-base text-slate-900">{invoice.clientName}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FolderOpen className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Case Number</p>
                  <p className="text-base text-slate-900">{invoice.caseNumber}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Date Issued</p>
                  <p className="text-base text-slate-900">{invoice.dateIssued}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Due Date</p>
                  <p className="text-base text-slate-900">{invoice.dueDate}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <DollarSign className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Invoice Amount</p>
                  <p className="text-2xl font-bold text-slate-900">${invoice.amount.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Billable Hours</p>
                  <p className="text-base text-slate-900">{invoice.billedHours}h</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Hourly Rate</p>
                  <p className="text-base text-slate-900">
                    ${invoice.billedHours > 0 ? (invoice.amount / invoice.billedHours).toFixed(2) : '0'}/hr
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Summary */}
          <div className="bg-slate-50 p-6 rounded-lg">
            <h4 className="font-medium text-slate-900 mb-4">Invoice Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Billable Hours:</span>
                <span className="font-medium">{invoice.billedHours}h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Rate per Hour:</span>
                <span className="font-medium">
                  ${invoice.billedHours > 0 ? (invoice.amount / invoice.billedHours).toFixed(2) : '0'}
                </span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount:</span>
                <span>${invoice.amount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button variant="outline" onClick={handleDownload}>
              <Download size={16} className="mr-2" />
              Download PDF
            </Button>
            <Button variant="outline">
              <Send size={16} className="mr-2" />
              Send to Client
            </Button>
            <Button
              onClick={() => onEdit && onEdit(invoice)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Edit Invoice
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewInvoiceModal;