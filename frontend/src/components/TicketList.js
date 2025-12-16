import React, { useState, useEffect } from 'react';
import ticketService from '../services/ticketService';
import TicketForm from './TicketForm';
import './TicketList.css';

const TicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchTickets();
  }, [currentPage, filters]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await ticketService.getTickets({
        ...filters,
        page: currentPage,
        size: 10,
        sortBy: 'createdAt',
        sortDir: 'desc'
      });
      
      setTickets(response.content || []);
      setTotalPages(response.totalPages || 0);
      setError('');
    } catch (err) {
      setError('Error al cargar los tickets. Por favor intente nuevamente.');
      console.error('Error fetching tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = () => {
    setEditingTicket(null);
    setShowForm(true);
  };

  const handleEditTicket = (ticket) => {
    setEditingTicket(ticket);
    setShowForm(true);
  };

  const handleDeleteTicket = async (ticketId) => {
    if (window.confirm('¿Está seguro de que desea eliminar este ticket?')) {
      try {
        await ticketService.deleteTicket(ticketId);
        setSuccessMessage('Ticket eliminado exitosamente');
        fetchTickets();
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        setError('Error al eliminar el ticket');
        console.error('Error deleting ticket:', err);
      }
    }
  };

  const handleSaveTicket = async (ticketData) => {
    try {
      if (editingTicket) {
        await ticketService.updateTicket(editingTicket.id, ticketData);
        setSuccessMessage('Ticket actualizado exitosamente');
      } else {
        await ticketService.createTicket(ticketData);
        setSuccessMessage('Ticket creado exitosamente');
      }
      
      setShowForm(false);
      setEditingTicket(null);
      fetchTickets();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(editingTicket ? 'Error al actualizar el ticket' : 'Error al crear el ticket');
      console.error('Error saving ticket:', err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(0); // Reset to first page when filters change
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'OPEN': 'badge-open',
      'IN_PROGRESS': 'badge-progress',
      'RESOLVED': 'badge-resolved',
      'CLOSED': 'badge-closed',
      'CANCELLED': 'badge-cancelled'
    };
    
    const statusLabels = {
      'OPEN': 'Abierto',
      'IN_PROGRESS': 'En Progreso',
      'RESOLVED': 'Resuelto',
      'CLOSED': 'Cerrado',
      'CANCELLED': 'Cancelado'
    };
    
    return (
      <span className={`badge ${statusColors[status] || 'badge-default'}`}>
        {statusLabels[status] || status}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityColors = {
      'LOW': 'badge-low',
      'MEDIUM': 'badge-medium',
      'HIGH': 'badge-high'
    };
    
    const priorityLabels = {
      'LOW': 'Baja',
      'MEDIUM': 'Media',
      'HIGH': 'Alta'
    };
    
    return (
      <span className={`badge ${priorityColors[priority] || 'badge-default'}`}>
        {priorityLabels[priority] || priority}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (showForm) {
    return (
      <div className="ticket-list-container">
        <TicketForm
          ticket={editingTicket}
          onSave={handleSaveTicket}
          onCancel={() => {
            setShowForm(false);
            setEditingTicket(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="ticket-list-container">
      <div className="ticket-list-header">
        <h2>Gestión de Tickets de Soporte</h2>
        <button className="btn btn-primary" onClick={handleCreateTicket}>
          Nuevo Ticket
        </button>
      </div>

      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="filters">
        <div className="filter-row">
          <div className="form-group">
            <input
              type="text"
              name="search"
              placeholder="Buscar por número de ticket o solicitante..."
              className="form-control"
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
          <div className="form-group">
            <select name="status" className="form-control" value={filters.status} onChange={handleFilterChange}>
              <option value="">Todos los estados</option>
              <option value="OPEN">Abierto</option>
              <option value="IN_PROGRESS">En Progreso</option>
              <option value="RESOLVED">Resuelto</option>
              <option value="CLOSED">Cerrado</option>
              <option value="CANCELLED">Cancelado</option>
            </select>
          </div>
          <div className="form-group">
            <select name="priority" className="form-control" value={filters.priority} onChange={handleFilterChange}>
              <option value="">Todas las prioridades</option>
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">Cargando tickets...</div>
      ) : tickets.length === 0 ? (
        <div className="no-tickets">
          <p>No se encontraron tickets</p>
          <button className="btn btn-primary" onClick={handleCreateTicket}>
            Crear primer ticket
          </button>
        </div>
      ) : (
        <>
          <div className="tickets-table">
            <table>
              <thead>
                <tr>
                  <th>Número</th>
                  <th>Solicitante</th>
                  <th>Categoría</th>
                  <th>Estado</th>
                  <th>Prioridad</th>
                  <th>Costo</th>
                  <th>Fecha Creación</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map(ticket => (
                  <tr key={ticket.id}>
                    <td className="ticket-number">{ticket.ticketNumber}</td>
                    <td>{ticket.requesterName}</td>
                    <td>{ticket.category}</td>
                    <td>{getStatusBadge(ticket.status)}</td>
                    <td>{getPriorityBadge(ticket.priority)}</td>
                    <td>
                      {ticket.estimatedCost ? 
                        `${ticket.currency} ${ticket.estimatedCost.toFixed(2)}` : 
                        'N/A'
                      }
                    </td>
                    <td>{formatDate(ticket.createdAt)}</td>
                    <td className="actions">
                      <button 
                        className="btn btn-warning btn-sm" 
                        onClick={() => handleEditTicket(ticket)}
                        title="Editar"
                      >
                        Editar
                      </button>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => handleDeleteTicket(ticket.id)}
                        title="Eliminar"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="btn btn-secondary" 
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
              >
                Anterior
              </button>
              <span className="page-info">
                Página {currentPage + 1} de {totalPages}
              </span>
              <button 
                className="btn btn-secondary" 
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPage === totalPages - 1}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TicketList;
