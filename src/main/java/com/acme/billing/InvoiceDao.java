package com.acme.billing;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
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

    private static Invoice map(ResultSet rs) throws SQLException {
        return new Invoice(rs.getLong("id"), rs.getLong("customer_id"), rs.getLong("total_cents"),
            rs.getDate("due_date").toLocalDate(), rs.getString("status"));
    }
}
