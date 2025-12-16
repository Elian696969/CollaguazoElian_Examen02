import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1/support-tickets';

const ticketService = {
  // Obtener todos los tickets con filtros opcionales
  getTickets: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      // Agregar filtros solo si tienen valores válidos (no vacíos ni nulos)
      if (filters.q && filters.q.trim()) params.append('q', filters.q.trim());
      if (filters.status && filters.status.trim()) params.append('status', filters.status.trim());
      if (filters.currency && filters.currency.trim()) params.append('currency', filters.currency.trim());
      if (filters.minCost && filters.minCost > 0) params.append('minCost', filters.minCost);
      if (filters.maxCost && filters.maxCost > 0) params.append('maxCost', filters.maxCost);
      if (filters.from && filters.from.trim()) params.append('from', filters.from.trim());
      if (filters.to && filters.to.trim()) params.append('to', filters.to.trim());
      
      // Parámetros de paginación siempre se envían
      params.append('page', filters.page || 0);
      params.append('size', filters.size || 10);
      params.append('sortBy', filters.sortBy || 'createdAt');
      params.append('sortDir', filters.sortDir || 'desc');

      console.log('Enviando petición con filtros:', params.toString());
      const response = await axios.get(`${API_BASE_URL}?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching tickets:', error);
      throw error;
    }
  },

  // Obtener un ticket por ID
  getTicketById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching ticket:', error);
      throw error;
    }
  },

  // Crear un nuevo ticket
  createTicket: async (ticketData) => {
    try {
      const response = await axios.post(API_BASE_URL, ticketData);
      return response.data;
    } catch (error) {
      console.error('Error creating ticket:', error);
      throw error;
    }
  },

  // Actualizar un ticket
  updateTicket: async (id, ticketData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, ticketData);
      return response.data;
    } catch (error) {
      console.error('Error updating ticket:', error);
      throw error;
    }
  },

  // Eliminar un ticket
  deleteTicket: async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting ticket:', error);
      throw error;
    }
  }
};

export default ticketService;
