package com.acme.billing;

import java.sql.SQLException;
import java.time.Clock;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/invoices")
@PreAuthorize("hasRole('BILLING_ADMIN')")
public class InvoiceController {

    private final InvoiceDao invoices;
    private final Clock clock;

    public InvoiceController(InvoiceDao invoices, Clock clock) {
        this.invoices = invoices;
        this.clock = clock;
    }

    @GetMapping("/{id}")
    public Invoice byId(@PathVariable long id) throws SQLException {
        return invoices.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "invoice not found"));
    }

    @GetMapping("/overdue")
    public List<Invoice> overdue() throws SQLException {
        return invoices.findOverdue(LocalDate.now(clock));
    }
}
