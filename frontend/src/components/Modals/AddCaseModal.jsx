import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

const AddCaseModal = ({ isOpen, onClose, onAddCase }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    status: 'Active',
    priority: 'Medium',
    assignedLawyer: 'Kamarudin Mohmad Chinki',
    description: '',
    nextDeadline: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.client) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newCase = {
      id: Date.now(), // Simple ID generation
      caseNumber: `CF-2024-${String(Date.now()).slice(-3)}`,
      title: formData.title,
      client: formData.client,
      status: formData.status,
      priority: formData.priority,
      dateCreated: new Date().toISOString().split('T')[0],
      lastActivity: new Date().toISOString().split('T')[0],
      billedHours: 0,
      totalBilled: 0,
      nextDeadline: formData.nextDeadline || null,
      assignedLawyer: formData.assignedLawyer,
      description: formData.description
    };

    onAddCase(newCase);
    
    // Reset form
    setFormData({
      title: '',
      client: '',
      status: 'Active',
      priority: 'Medium',
      assignedLawyer: 'Kamarudin Mohmad Chinki',
      description: '',
      nextDeadline: ''
    });

    toast({
      title: "Success",
      description: "Case created successfully!",
    });

    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg">Add New Case</DialogTitle>
          <DialogDescription className="text-sm">
            Create a new case for your practice. Fill in the details below.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title" className="text-sm font-medium">Case Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g., Smith vs. Jones Contract Dispute"
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="client" className="text-sm font-medium">Client Name *</Label>
              <Input
                id="client"
                value={formData.client}
                onChange={(e) => handleInputChange('client', e.target.value)}
                placeholder="e.g., John Smith"
                required
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="status" className="text-sm font-medium">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="In Review">In Review</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="priority" className="text-sm font-medium">Priority</Label>
              <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="assignedLawyer" className="text-sm font-medium">Assigned Lawyer</Label>
              <Select value={formData.assignedLawyer} onValueChange={(value) => handleInputChange('assignedLawyer', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Kamarudin Mohmad Chinki">Kamarudin Mohmad Chinki</SelectItem>
                  <SelectItem value="David Chen">David Chen</SelectItem>
                  <SelectItem value="Robert Turner">Robert Turner</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="nextDeadline" className="text-sm font-medium">Next Deadline (Optional)</Label>
            <Input
              id="nextDeadline"
              type="date"
              value={formData.nextDeadline}
              onChange={(e) => handleInputChange('nextDeadline', e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium">Case Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Brief description of the case..."
              rows={3}
              className="mt-1"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto">
              Create Case
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCaseModal;