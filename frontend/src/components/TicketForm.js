import React, { useState, useEffect } from 'react';
import './TicketForm.css';

const TicketForm = ({ ticket, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    requesterName: '',
    status: 'OPEN',
    priority: 'MEDIUM',
    category: '',
    estimatedCost: '',
    currency: 'USD',
    dueDate: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (ticket) {
      setFormData({
        requesterName: ticket.requesterName || '',
        status: ticket.status || 'OPEN',
        priority: ticket.priority || 'MEDIUM',
        category: ticket.category || '',
        estimatedCost: ticket.estimatedCost || '',
        currency: ticket.currency || 'USD',
        dueDate: ticket.dueDate ? ticket.dueDate.split('T')[0] : ''
      });
    }
  }, [ticket]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.requesterName.trim()) {
      newErrors.requesterName = 'El nombre del solicitante es requerido';
    }
    
    if (!formData.category.trim()) {
      newErrors.category = 'La categoría es requerida';
    }
    
    if (formData.estimatedCost && (isNaN(formData.estimatedCost) || parseFloat(formData.estimatedCost) < 0)) {
      newErrors.estimatedCost = 'El costo estimado debe ser un número positivo';
    }
    
    if (formData.dueDate && new Date(formData.dueDate) < new Date()) {
      newErrors.dueDate = 'La fecha de vencimiento no puede ser anterior a hoy';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const ticketData = {
      ...formData,
      estimatedCost: formData.estimatedCost ? parseFloat(formData.estimatedCost) : null,
      dueDate: formData.dueDate || null
    };
    
    onSave(ticketData);
  };

  return (
    <div className="ticket-form">
      <h2>{ticket ? 'Editar Ticket' : 'Crear Nuevo Ticket'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="requesterName">Nombre del Solicitante *</label>
            <input
              type="text"
              id="requesterName"
              name="requesterName"
              className={`form-control ${errors.requesterName ? 'error' : ''}`}
              value={formData.requesterName}
              onChange={handleChange}
              placeholder="Ingrese nombre del solicitante"
            />
            {errors.requesterName && <span className="error-message">{errors.requesterName}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="category">Categoría *</label>
            <input
              type="text"
              id="category"
              name="category"
              className={`form-control ${errors.category ? 'error' : ''}`}
              value={formData.category}
              onChange={handleChange}
              placeholder="Ej: Hardware, Software, Red"
            />
            {errors.category && <span className="error-message">{errors.category}</span>}
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Estado</label>
            <select
              id="status"
              name="status"
              className="form-control"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="OPEN">Abierto</option>
              <option value="IN_PROGRESS">En Progreso</option>
              <option value="RESOLVED">Resuelto</option>
              <option value="CLOSED">Cerrado</option>
              <option value="CANCELLED">Cancelado</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="priority">Prioridad</label>
            <select
              id="priority"
              name="priority"
              className="form-control"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="estimatedCost">Costo Estimado</label>
            <input
              type="number"
              id="estimatedCost"
              name="estimatedCost"
              className={`form-control ${errors.estimatedCost ? 'error' : ''}`}
              value={formData.estimatedCost}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
            {errors.estimatedCost && <span className="error-message">{errors.estimatedCost}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="currency">Moneda</label>
            <select
              id="currency"
              name="currency"
              className="form-control"
              value={formData.currency}
              onChange={handleChange}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="dueDate">Fecha de Vencimiento</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            className={`form-control ${errors.dueDate ? 'error' : ''}`}
            value={formData.dueDate}
            onChange={handleChange}
          />
          {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-success">
            {ticket ? 'Actualizar' : 'Crear'} Ticket
          </button>
          <button type="button" className="btn btn-danger" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;
