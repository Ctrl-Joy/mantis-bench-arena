package com.acme.stats;

import java.util.HashMap;
import java.util.Map;
import org.springframework.stereotype.Component;

/** Per-route request counters shared by the whole application. */
@Component
public class RequestStats {

    private final Map<String, Long> hitsByRoute = new HashMap<>();

    public void record(String route) {
        hitsByRoute.merge(route, 1L, Long::sum);
    }

    public Map<String, Long> snapshot() {
        return Map.copyOf(hitsByRoute);
    }
}
