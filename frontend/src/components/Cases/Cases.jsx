import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit,
  Calendar,
  DollarSign,
  Clock,
  MoreHorizontal
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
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
import AddCaseModal from '../Modals/AddCaseModal';
import ViewCaseModal from '../Modals/ViewCaseModal';
import EditCaseModal from '../Modals/EditCaseModal';

const Cases = () => {
  const { cases, addCase, updateCase } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  const filteredCases = cases.filter(case_ => {
    const matchesSearch = case_.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.caseNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || case_.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || case_.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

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

  const handleViewCase = (case_) => {
    setSelectedCase(case_);
    setIsViewModalOpen(true);
  };

  const handleEditCase = (case_) => {
    setSelectedCase(case_);
    setIsEditModalOpen(true);
    setIsViewModalOpen(false); // Close view modal if open
  };

  const handleUpdateCase = (caseId, updates) => {
    updateCase(caseId, updates);
    setIsEditModalOpen(false);
    setSelectedCase(null);
  };

  return (
    <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Cases</h1>
          <p className="text-slate-600 mt-1 text-sm lg:text-base">Manage all your legal cases</p>
        </div>
        <Button 
          className="bg-orange-600 hover:bg-orange-700 w-full sm:w-auto"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="mr-2" size={16} />
          New Case
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative md:col-span-2 lg:col-span-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <Input
                type="text"
                placeholder="Search cases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="In Review">In Review</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="hidden lg:flex">
              <Filter className="mr-2" size={16} />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Cases Table/Cards */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Cases ({filteredCases.length})</CardTitle>
          <CardDescription className="text-sm">Overview of all your legal cases</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assigned Lawyer</TableHead>
                  <TableHead>Billed Hours</TableHead>
                  <TableHead>Total Billed</TableHead>
                  <TableHead>Next Deadline</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCases.map((case_) => (
                  <TableRow key={case_.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-900">{case_.title}</p>
                        <p className="text-sm text-slate-500">{case_.caseNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-900">{case_.client}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(case_.status)}>
                        {case_.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(case_.priority)}>
                        {case_.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-900">{case_.assignedLawyer}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} className="text-slate-400" />
                        <span>{case_.billedHours}h</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <DollarSign size={14} className="text-slate-400" />
                        <span>${case_.totalBilled.toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {case_.nextDeadline ? (
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} className="text-slate-400" />
                          <span className="text-sm">{case_.nextDeadline}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">No deadline</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewCase(case_)}
                          title="View case details"
                        >
                          <Eye size={14} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditCase(case_)}
                          title="Edit case"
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
            {filteredCases.map((case_) => (
              <Card key={case_.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-slate-900 truncate">{case_.title}</h3>
                      <p className="text-sm text-slate-500">{case_.caseNumber}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewCase(case_)}>
                          <Eye size={14} className="mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditCase(case_)}>
                          <Edit size={14} className="mr-2" />
                          Edit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Client:</span>
                      <span className="text-sm font-medium">{case_.client}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Status:</span>
                      <Badge className={getStatusColor(case_.status)} variant="outline">
                        {case_.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Priority:</span>
                      <Badge className={getPriorityColor(case_.priority)} variant="outline">
                        {case_.priority}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Billed Hours:</span>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} className="text-slate-400" />
                        <span className="text-sm">{case_.billedHours}h</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Total Billed:</span>
                      <div className="flex items-center space-x-1">
                        <DollarSign size={12} className="text-slate-400" />
                        <span className="text-sm font-medium">${case_.totalBilled.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    {case_.nextDeadline && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Next Deadline:</span>
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} className="text-slate-400" />
                          <span className="text-sm">{case_.nextDeadline}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <AddCaseModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCase={addCase}
      />

      <ViewCaseModal 
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedCase(null);
        }}
        case_={selectedCase}
        onEdit={handleEditCase}
      />

      <EditCaseModal 
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCase(null);
        }}
        case_={selectedCase}
        onUpdateCase={handleUpdateCase}
      />
    </div>
  );
};

export default Cases;