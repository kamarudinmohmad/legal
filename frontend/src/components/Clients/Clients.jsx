import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { 
  Search, 
  Plus, 
  Eye, 
  Edit,
  Phone,
  Mail,
  Building,
  DollarSign,
  FolderOpen,
  MoreHorizontal
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { useData } from '../../context/DataContext';
import AddClientModal from '../Modals/AddClientModal';
import ViewClientModal from '../Modals/ViewClientModal';
import EditClientModal from '../Modals/EditClientModal';

const Clients = () => {
  const { clients, addClient, updateClient } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800';
      case 'Inactive': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const handleViewClient = (client) => {
    setSelectedClient(client);
    setIsViewModalOpen(true);
  };

  const handleEditClient = (client) => {
    setSelectedClient(client);
    setIsEditModalOpen(true);
    setIsViewModalOpen(false); // Close view modal if open
  };

  const handleUpdateClient = (clientId, updates) => {
    updateClient(clientId, updates);
    setIsEditModalOpen(false);
    setSelectedClient(null);
  };

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Clients</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Manage your client relationships</p>
        </div>
        <Button 
          className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="mr-2" size={16} />
          Add Client
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <Input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Client Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Total Clients</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900">{clients.length}</p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-blue-50 ml-3">
                <Building className="text-blue-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Active Clients</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900">
                  {clients.filter(c => c.status === 'Active').length}
                </p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-emerald-50 ml-3">
                <FolderOpen className="text-emerald-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs lg:text-sm font-medium text-slate-600 mb-1">Total Revenue</p>
                <p className="text-xl lg:text-2xl font-bold text-slate-900">
                  ${clients.reduce((sum, c) => sum + c.totalBilled, 0).toLocaleString()}
                </p>
              </div>
              <div className="p-2 lg:p-3 rounded-lg bg-orange-50 ml-3">
                <DollarSign className="text-orange-600" size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clients Table/Cards */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Clients ({filteredClients.length})</CardTitle>
          <CardDescription className="text-sm">Manage your client database</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active Cases</TableHead>
                  <TableHead>Total Billed</TableHead>
                  <TableHead>Date Added</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-900">{client.name}</p>
                        <p className="text-sm text-slate-500">ID: {client.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Mail size={14} className="text-slate-400" />
                          <span className="text-sm">{client.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={14} className="text-slate-400" />
                          <span className="text-sm">{client.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Building size={14} className="text-slate-400" />
                        <span>{client.company}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(client.status)}>
                        {client.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <FolderOpen size={14} className="text-slate-400" />
                        <span>{client.activeCases}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <DollarSign size={14} className="text-slate-400" />
                        <span>${client.totalBilled.toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600">{client.dateAdded}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewClient(client)}
                          title="View client details"
                        >
                          <Eye size={14} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditClient(client)}
                          title="Edit client"
                        >
                          <Edit size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-4">
            {filteredClients.map((client) => (
              <Card key={client.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-slate-900">{client.name}</h3>
                      <p className="text-sm text-slate-500">ID: {client.id}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewClient(client)}>
                          <Eye size={14} className="mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditClient(client)}>
                          <Edit size={14} className="mr-2" />
                          Edit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Mail size={14} className="text-slate-400" />
                      <span className="text-sm">{client.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone size={14} className="text-slate-400" />
                      <span className="text-sm">{client.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building size={14} className="text-slate-400" />
                      <span className="text-sm">{client.company}</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <Badge className={getStatusColor(client.status)} variant="outline">
                        {client.status}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <DollarSign size={12} className="text-slate-400" />
                        <span className="text-sm font-medium">${client.totalBilled.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <AddClientModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddClient={addClient}
      />

      <ViewClientModal 
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedClient(null);
        }}
        client={selectedClient}
        onEdit={handleEditClient}
      />

      <EditClientModal 
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedClient(null);
        }}
        client={selectedClient}
        onUpdateClient={handleUpdateClient}
      />
    </div>
  );
};

export default Clients;