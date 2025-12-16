-- Initialize database for Support Ticket System
-- This script runs automatically when MySQL container starts for the first time

USE support_tickets_db;

-- Create additional indexes for better performance
CREATE INDEX idx_ticket_number ON support_ticket(ticket_number);
CREATE INDEX idx_status ON support_ticket(status);
CREATE INDEX idx_priority ON support_ticket(priority);
CREATE INDEX idx_created_at ON support_ticket(created_at);
CREATE INDEX idx_requester_name ON support_ticket(requester_name);

-- Insert sample data (optional - for testing)
INSERT INTO support_ticket (ticket_number, requester_name, status, priority, category, estimated_cost, currency, due_date) VALUES
('ST-2025-000001', 'Juan Pérez', 'OPEN', 'HIGH', 'Hardware', 150.00, 'USD', DATE_ADD(CURDATE(), INTERVAL 3 DAY)),
('ST-2025-000002', 'María García', 'IN_PROGRESS', 'MEDIUM', 'Software', 75.50, 'USD', DATE_ADD(CURDATE(), INTERVAL 2 DAY)),
('ST-2025-000003', 'Carlos López', 'RESOLVED', 'LOW', 'Network', 25.00, 'EUR', CURDATE()),
('ST-2025-000004', 'Ana Martínez', 'OPEN', 'HIGH', 'Security', 300.00, 'USD', DATE_ADD(CURDATE(), INTERVAL 1 DAY)),
('ST-2025-000005', 'Luis Rodríguez', 'CLOSED', 'MEDIUM', 'Hardware', 120.00, 'EUR', DATE_SUB(CURDATE(), INTERVAL 1 DAY));
