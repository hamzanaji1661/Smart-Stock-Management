package com.ssm.sales.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "stock-service")
public interface StockClient {

    @PostMapping("/api/stock/reduce/{productId}")
    void reduceStock(@PathVariable("productId") Long productId, @RequestParam("quantity") Integer quantity);
}
