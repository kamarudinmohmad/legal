// Mock data for Casefox clone
export const mockCases = [
  {
    id: 1,
    caseNumber: "CF-2024-001",
    title: "Johnson vs. Smith Insurance Claim",
    client: "Michael Johnson",
    status: "Active",
    priority: "High",
    dateCreated: "2024-01-15",
    lastActivity: "2024-01-20",
    billedHours: 45.5,
    totalBilled: 9100,
    nextDeadline: "2024-02-15",
    assignedLawyer: "Kamarudin Mohmad Chinki",
    description: "Insurance claim dispute involving property damage"
  },
  {
    id: 2,
    caseNumber: "CF-2024-002",
    title: "Corporate Merger - TechCorp",
    client: "TechCorp Inc.",
    status: "In Review",
    priority: "Medium",
    dateCreated: "2024-01-10",
    lastActivity: "2024-01-18",
    billedHours: 32.0,
    totalBilled: 6400,
    nextDeadline: "2024-02-28",
    assignedLawyer: "Kamarudin Mohmad Chinki",
    description: "Legal review and documentation for corporate merger"
  },
  {
    id: 3,
    caseNumber: "CF-2024-003",
    title: "Employment Dispute - Williams",
    client: "Jennifer Williams",
    status: "Closed",
    priority: "Low",
    dateCreated: "2023-11-05",
    lastActivity: "2024-01-05",
    billedHours: 28.5,
    totalBilled: 5700,
    nextDeadline: null,
    assignedLawyer: "Kamarudin Mohmad Chinki",
    description: "Employment contract dispute resolution"
  }
];

export const mockClients = [
  {
    id: 1,
    name: "Michael Johnson",
    email: "m.johnson@email.com",
    phone: "(555) 123-4567",
    company: "Johnson Enterprises",
    address: "123 Main St, New York, NY 10001",
    dateAdded: "2023-12-01",
    totalBilled: 15400,
    activeCases: 2,
    status: "Active"
  },
  {
    id: 2,
    name: "TechCorp Inc.",
    email: "legal@techcorp.com",
    phone: "(555) 987-6543",
    company: "TechCorp Inc.",
    address: "456 Tech Ave, San Francisco, CA 94105",
    dateAdded: "2024-01-05",
    totalBilled: 8900,
    activeCases: 1,
    status: "Active"
  },
  {
    id: 3,
    name: "Jennifer Williams",
    email: "jen.williams@email.com",
    phone: "(555) 456-7890",
    company: "Freelance Consultant",
    address: "789 Oak St, Chicago, IL 60601",
    dateAdded: "2023-10-15",
    totalBilled: 5700,
    activeCases: 0,
    status: "Inactive"
  }
];

export const mockTimeEntries = [
  {
    id: 1,
    caseId: 1,
    date: "2024-01-20",
    description: "Client consultation and case review",
    hours: 2.5,
    rate: 200,
    lawyer: "Kamarudin Mohmad Chinki",
    billable: true
  },
  {
    id: 2,
    caseId: 1,
    date: "2024-01-19",
    description: "Document preparation and research",
    hours: 4.0,
    rate: 200,
    lawyer: "Kamarudin Mohmad Chinki",
    billable: true
  },
  {
    id: 3,
    caseId: 2,
    date: "2024-01-18",
    description: "Contract review and analysis",
    hours: 3.5,
    rate: 200,
    lawyer: "Kamarudin Mohmad Chinki",
    billable: true
  }
];

export const mockTasks = [
  {
    id: 1,
    title: "File motion for summary judgment",
    caseId: 1,
    assignedTo: "Kamarudin Mohmad Chinki",
    dueDate: "2024-02-01",
    priority: "High",
    status: "Pending",
    description: "Prepare and file motion for summary judgment in Johnson case"
  },
  {
    id: 2,
    title: "Review merger documents",
    caseId: 2,
    assignedTo: "David Chen",
    dueDate: "2024-01-25",
    priority: "Medium",
    status: "In Progress",
    description: "Complete review of all merger documentation"
  },
  {
    id: 3,
    title: "Client follow-up call",
    caseId: 1,
    assignedTo: "Kamarudin Mohmad Chinki",
    dueDate: "2024-01-22",
    priority: "Low",
    status: "Completed",
    description: "Follow up with client on case status"
  }
];

export const mockInvoices = [
  {
    id: 1,
    invoiceNumber: "INV-2024-001",
    clientName: "Michael Johnson",
    caseNumber: "CF-2024-001",
    amount: 5200,
    dateIssued: "2024-01-15",
    dueDate: "2024-02-15",
    status: "Paid",
    billedHours: 26.0
  },
  {
    id: 2,
    invoiceNumber: "INV-2024-002",
    clientName: "TechCorp Inc.",
    caseNumber: "CF-2024-002",
    amount: 6400,
    dateIssued: "2024-01-20",
    dueDate: "2024-02-20",
    status: "Pending",
    billedHours: 32.0
  }
];

export const mockDashboardStats = {
  totalCases: 25,
  activeCases: 18,
  totalClients: 42,
  activeClients: 38,
  totalRevenue: 245600,
  monthlyRevenue: 23400,
  billableHours: 156.5,
  pendingInvoices: 8,
  overdueInvoices: 2
};

export const mockCalendarEvents = [
  {
    id: 1,
    title: "Client Meeting - Johnson Case",
    date: "2024-01-22",
    time: "10:00 AM",
    type: "meeting",
    caseId: 1
  },
  {
    id: 2,
    title: "Court Hearing - Williams Case",
    date: "2024-01-25",
    time: "2:00 PM",
    type: "hearing",
    caseId: 3
  },
  {
    id: 3,
    title: "Document Deadline - TechCorp Merger",
    date: "2024-01-28",
    time: "5:00 PM",
    type: "deadline",
    caseId: 2
  }
];