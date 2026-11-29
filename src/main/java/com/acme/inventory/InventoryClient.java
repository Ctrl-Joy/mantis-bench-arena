package com.acme.inventory;

import com.acme.http.JsonHttp;
import com.acme.http.RetryPolicy;

public class InventoryClient {

    private static final RetryPolicy RETRY = new RetryPolicy(5, 200);

    private final JsonHttp http;

    public InventoryClient(JsonHttp http) {
        this.http = http;
    }

    public StockLevel stockFor(String sku) {
        return http.get("/stock/" + sku, StockLevel.class, RETRY);
    }
}
