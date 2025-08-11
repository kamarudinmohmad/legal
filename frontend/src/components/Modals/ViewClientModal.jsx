import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Mail, 
  Phone, 
  Building, 
  MapPin,
  Calendar,
  DollarSign,
  FolderOpen,
  Edit,
  User
} from 'lucide-react';

const ViewClientModal = ({ isOpen, onClose, client, onEdit }) => {
  if (!client) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'Inactive': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{client.name}</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Client ID: {client.id}
              </DialogDescription>
            </div>
            <Button
              onClick={() => onEdit && onEdit(client)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Edit Client
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Status */}
          <div className="flex flex-wrap gap-3">
            <Badge className={getStatusColor(client.status)} variant="outline">
              {client.status}
            </Badge>
          </div>

          {/* Client Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Full Name</p>
                  <p className="text-base text-slate-900">{client.name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Email Address</p>
                  <p className="text-base text-slate-900">{client.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Phone Number</p>
                  <p className="text-base text-slate-900">{client.phone || 'Not provided'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Building className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Company</p>
                  <p className="text-base text-slate-900">{client.company}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FolderOpen className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Active Cases</p>
                  <p className="text-base text-slate-900">{client.activeCases}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Total Billed</p>
                  <p className="text-base text-slate-900">${client.totalBilled.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="text-slate-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-700">Date Added</p>
                  <p className="text-base text-slate-900">{client.dateAdded}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Address */}
          {client.address && (
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <MapPin className="text-slate-400" size={20} />
                <p className="text-sm font-medium text-slate-700">Address</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-900 whitespace-pre-wrap">{client.address}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              onClick={() => onEdit && onEdit(client)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit size={16} className="mr-2" />
              Edit Client
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewClientModal;