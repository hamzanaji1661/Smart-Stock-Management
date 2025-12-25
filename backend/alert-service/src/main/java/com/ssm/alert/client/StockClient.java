package com.ssm.alert.client;

import com.ssm.alert.dto.StockDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "stock-service")
public interface StockClient {

    @GetMapping("/api/stock/{productId}")
    StockDTO getStock(@PathVariable("productId") Long productId);
}
