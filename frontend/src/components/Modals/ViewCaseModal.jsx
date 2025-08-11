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
  Edit
} from 'lucide-react';

const ViewCaseModal = ({ isOpen, onClose, case_, onEdit }) => {
  if (!case_) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'In Review': return 'bg-blue-100 text-blue-800';
      case 'Closed': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{case_.title}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Case #{case_.caseNumber}
              </DialogDescription>
            </div>
            <Button
              onClick={() => onEdit && onEdit(case_)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Edit Case
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Status and Priority */}
          <div className="flex flex-wrap gap-3">
            <Badge className={getStatusColor(case_.status)} variant="outline">
              {case_.status}
            </Badge>
            <Badge className={getPriorityColor(case_.priority)} variant="outline">
              {case_.priority}
            </Badge>
          </div>

          {/* Case Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Client</p>
                  <p className="text-base text-slate-900">{case_.client}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <User className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Assigned Lawyer</p>
                  <p className="text-base text-slate-900">{case_.assignedLawyer}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Date Created</p>
                  <p className="text-base text-slate-900">{case_.dateCreated}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Last Activity</p>
                  <p className="text-base text-slate-900">{case_.lastActivity}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Clock className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Billed Hours</p>
                  <p className="text-base text-slate-900">{case_.billedHours}h</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Total Billed</p>
                  <p className="text-base text-slate-900">${case_.totalBilled.toLocaleString()}</p>
                </div>
              </div>

              {case_.nextDeadline && (
                <div className="flex items-center space-x-3">
                  <Calendar className="text-slate-400" size={20} />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Next Deadline</p>
                    <p className="text-base text-slate-900">{case_.nextDeadline}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          {case_.description && (
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="text-slate-400" size={20} />
                <p className="text-sm font-medium text-slate-700">Description</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-900 whitespace-pre-wrap">{case_.description}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              onClick={() => onEdit && onEdit(case_)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Edit Case
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewCaseModal;