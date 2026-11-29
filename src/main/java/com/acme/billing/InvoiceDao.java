package com.acme.billing;

import java.sql.Connection;
import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import javax.sql.DataSource;

public class InvoiceDao {

    private final DataSource dataSource;

    public InvoiceDao(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public Optional<Invoice> findById(long id) throws SQLException {
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(
                 "SELECT id, customer_id, total_cents, due_date, status FROM invoices WHERE id = ?")) {
            ps.setLong(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(map(rs)) : Optional.empty();
            }
        }
    }

    public List<Invoice> findOverdue(LocalDate asOf) throws SQLException {
        Connection conn = dataSource.getConnection();
        PreparedStatement ps = conn.prepareStatement(
            "SELECT id, customer_id, total_cents, due_date, status FROM invoices "
                + "WHERE status = 'OPEN' AND due_date < ? ORDER BY due_date");
        ps.setDate(1, Date.valueOf(asOf));
        ResultSet rs = ps.executeQuery();
        List<Invoice> overdue = new ArrayList<>();
        while (rs.next()) {
            overdue.add(map(rs));
        }
        return overdue;
    }

    private static Invoice map(ResultSet rs) throws SQLException {
        return new Invoice(rs.getLong("id"), rs.getLong("customer_id"), rs.getLong("total_cents"),
            rs.getDate("due_date").toLocalDate(), rs.getString("status"));
    }
}
