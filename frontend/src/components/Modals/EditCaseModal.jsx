import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

const EditCaseModal = ({ isOpen, onClose, case_, onUpdateCase }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    status: '',
    priority: '',
    assignedLawyer: '',
    description: '',
    nextDeadline: '',
    billedHours: 0,
    totalBilled: 0
  });

  useEffect(() => {
    if (case_) {
      setFormData({
        title: case_.title || '',
        client: case_.client || '',
        status: case_.status || '',
        priority: case_.priority || '',
        assignedLawyer: case_.assignedLawyer || '',
        description: case_.description || '',
        nextDeadline: case_.nextDeadline || '',
        billedHours: case_.billedHours || 0,
        totalBilled: case_.totalBilled || 0
      });
    }
  }, [case_]);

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

    const updatedCase = {
      ...case_,
      ...formData,
      billedHours: parseFloat(formData.billedHours) || 0,
      totalBilled: parseFloat(formData.totalBilled) || 0,
      lastActivity: new Date().toISOString().split('T')[0]
    };

    onUpdateCase(case_.id, updatedCase);
    
    toast({
      title: "Success",
      description: "Case updated successfully!",
    });

    onClose();
  };

  if (!case_) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg">Edit Case</DialogTitle>
          <DialogDescription className="text-sm">
            Update case information for {case_.caseNumber}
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="billedHours" className="text-sm font-medium">Billed Hours</Label>
              <Input
                id="billedHours"
                type="number"
                step="0.1"
                value={formData.billedHours}
                onChange={(e) => handleInputChange('billedHours', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="totalBilled" className="text-sm font-medium">Total Billed ($)</Label>
              <Input
                id="totalBilled"
                type="number"
                step="0.01"
                value={formData.totalBilled}
                onChange={(e) => handleInputChange('totalBilled', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="nextDeadline" className="text-sm font-medium">Next Deadline</Label>
              <Input
                id="nextDeadline"
                type="date"
                value={formData.nextDeadline}
                onChange={(e) => handleInputChange('nextDeadline', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium">Case Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className="mt-1"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
              Update Case
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditCaseModal;