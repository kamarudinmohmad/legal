import React, { createContext, useContext, useState } from 'react';
import { 
  mockCases as initialCases, 
  mockClients as initialClients, 
  mockTimeEntries as initialTimeEntries,
  mockTasks as initialTasks,
  mockInvoices as initialInvoices,
  mockCalendarEvents as initialEvents
} from '../data/mockData';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [cases, setCases] = useState(initialCases);
  const [clients, setClients] = useState(initialClients);
  const [timeEntries, setTimeEntries] = useState(initialTimeEntries);
  const [tasks, setTasks] = useState(initialTasks);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [calendarEvents, setCalendarEvents] = useState(initialEvents);

  const addCase = (newCase) => {
    setCases(prev => [newCase, ...prev]);
  };

  const addClient = (newClient) => {
    setClients(prev => [newClient, ...prev]);
  };

  const addTimeEntry = (newEntry) => {
    setTimeEntries(prev => [newEntry, ...prev]);
  };

  const addTask = (newTask) => {
    setTasks(prev => [newTask, ...prev]);
  };

  const createInvoice = (newInvoice) => {
    setInvoices(prev => [newInvoice, ...prev]);
  };

  const addCalendarEvent = (newEvent) => {
    setCalendarEvents(prev => [newEvent, ...prev]);
  };

  const updateCase = (caseId, updates) => {
    setCases(prev => prev.map(case_ => 
      case_.id === caseId ? { ...case_, ...updates } : case_
    ));
  };

  const updateClient = (clientId, updates) => {
    setClients(prev => prev.map(client => 
      client.id === clientId ? { ...client, ...updates } : client
    ));
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const updateInvoice = (invoiceId, updates) => {
    setInvoices(prev => prev.map(invoice => 
      invoice.id === invoiceId ? { ...invoice, ...updates } : invoice
    ));
  };

  const getCaseById = (caseId) => {
    return cases.find(case_ => case_.id === caseId);
  };

  const getClientById = (clientId) => {
    return clients.find(client => client.id === clientId);
  };

  const value = {
    // Data
    cases,
    clients,
    timeEntries,
    tasks,
    invoices,
    calendarEvents,
    
    // Add functions
    addCase,
    addClient,
    addTimeEntry,
    addTask,
    createInvoice,
    addCalendarEvent,
    
    // Update functions
    updateCase,
    updateClient,
    updateTask,
    updateInvoice,
    
    // Get functions
    getCaseById,
    getClientById
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;