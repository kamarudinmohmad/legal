import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

const EditInvoiceModal = ({ isOpen, onClose, invoice, onUpdateInvoice, cases, clients }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    clientName: '',
    caseNumber: '',
    amount: 0,
    billedHours: 0,
    dateIssued: '',
    dueDate: '',
    status: 'Pending'
  });

  useEffect(() => {
    if (invoice) {
      setFormData({
        clientName: invoice.clientName || '',
        caseNumber: invoice.caseNumber || '',
        amount: invoice.amount || 0,
        billedHours: invoice.billedHours || 0,
        dateIssued: invoice.dateIssued || '',
        dueDate: invoice.dueDate || '',
        status: invoice.status || 'Pending'
      });
    }
  }, [invoice]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.clientName || !formData.amount) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const updatedInvoice = {
      ...invoice,
      ...formData,
      amount: parseFloat(formData.amount) || 0,
      billedHours: parseFloat(formData.billedHours) || 0
    };

    onUpdateInvoice(invoice.id, updatedInvoice);
    
    toast({
      title: "Success",
      description: "Invoice updated successfully!",
    });

    onClose();
  };

  if (!invoice) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg">Edit Invoice</DialogTitle>
          <DialogDescription className="text-sm">
            Update invoice information for {invoice.invoiceNumber}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="clientName" className="text-sm font-medium">Client Name *</Label>
              <Input
                id="clientName"
                value={formData.clientName}
                onChange={(e) => handleInputChange('clientName', e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="caseNumber" className="text-sm font-medium">Case Number</Label>
              <Input
                id="caseNumber"
                value={formData.caseNumber}
                onChange={(e) => handleInputChange('caseNumber', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount" className="text-sm font-medium">Invoice Amount *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="billedHours" className="text-sm font-medium">Billable Hours</Label>
              <Input
                id="billedHours"
                type="number"
                step="0.1"
                min="0"
                value={formData.billedHours}
                onChange={(e) => handleInputChange('billedHours', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dateIssued" className="text-sm font-medium">Date Issued</Label>
              <Input
                id="dateIssued"
                type="date"
                value={formData.dateIssued}
                onChange={(e) => handleInputChange('dateIssued', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="dueDate" className="text-sm font-medium">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="status" className="text-sm font-medium">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Calculated Fields Display */}
          {formData.amount > 0 && formData.billedHours > 0 && (
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-medium text-slate-900 mb-2">Calculated Rate</h4>
              <p className="text-sm text-slate-600">
                Hourly Rate: <span className="font-medium">${(formData.amount / formData.billedHours).toFixed(2)}/hour</span>
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
              Update Invoice
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditInvoiceModal;