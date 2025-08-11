import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

const CreateInvoiceModal = ({ isOpen, onClose, onCreateInvoice, cases, clients }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    clientId: '',
    caseId: '',
    amount: '',
    billedHours: '',
    dueDate: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.clientId || !formData.caseId || !formData.amount) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const client = clients.find(c => c.id === parseInt(formData.clientId));
    const selectedCase = cases.find(c => c.id === parseInt(formData.caseId));

    const newInvoice = {
      id: Date.now(),
      invoiceNumber: `INV-2024-${String(Date.now()).slice(-3)}`,
      clientName: client?.name || 'Unknown Client',
      caseNumber: selectedCase?.caseNumber || 'Unknown Case',
      amount: parseFloat(formData.amount),
      dateIssued: new Date().toISOString().split('T')[0],
      dueDate: formData.dueDate,
      status: 'Pending',
      billedHours: parseFloat(formData.billedHours) || 0
    };

    onCreateInvoice(newInvoice);
    
    // Reset form
    setFormData({
      clientId: '',
      caseId: '',
      amount: '',
      billedHours: '',
      dueDate: ''
    });

    toast({
      title: "Success",
      description: "Invoice created successfully!",
    });

    onClose();
  };

  const filteredCases = formData.clientId 
    ? cases.filter(case_ => {
        const client = clients.find(c => c.id === parseInt(formData.clientId));
        return case_.client === client?.name;
      })
    : cases;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create Invoice</DialogTitle>
          <DialogDescription>
            Generate a new invoice for client billing.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="clientId">Client *</Label>
              <Select value={formData.clientId} onValueChange={(value) => handleInputChange('clientId', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id.toString()}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="caseId">Case *</Label>
              <Select 
                value={formData.caseId} 
                onValueChange={(value) => handleInputChange('caseId', value)}
                disabled={!formData.clientId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a case" />
                </SelectTrigger>
                <SelectContent>
                  {filteredCases.map((case_) => (
                    <SelectItem key={case_.id} value={case_.id.toString()}>
                      {case_.caseNumber} - {case_.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Invoice Amount *</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
            <div>
              <Label htmlFor="billedHours">Billable Hours</Label>
              <Input
                id="billedHours"
                type="number"
                step="0.1"
                value={formData.billedHours}
                onChange={(e) => handleInputChange('billedHours', e.target.value)}
                placeholder="0.0"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleInputChange('dueDate', e.target.value)}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
              Create Invoice
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateInvoiceModal;