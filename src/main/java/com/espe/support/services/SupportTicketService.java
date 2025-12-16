package com.espe.support.services;

import com.espe.support.dto.SupportTicketDTO;
import com.espe.support.dto.SupportTicketCreateDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.lang.NonNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public interface SupportTicketService {
    
    SupportTicketDTO createTicket(@NonNull SupportTicketCreateDTO createDTO);
    
    Page<SupportTicketDTO> getTicketsWithFilters(
            String q,
            String status,
            String priority,
            String currency,
            BigDecimal minCost,
            BigDecimal maxCost,
            LocalDateTime from,
            LocalDateTime to,
            Pageable pageable);
    
    SupportTicketDTO getTicketById(@NonNull Long id);
    
    SupportTicketDTO updateTicket(@NonNull Long id, SupportTicketCreateDTO updateDTO);
    
    boolean existsById(@NonNull Long id);
    
    void deleteById(@NonNull Long id);
}
