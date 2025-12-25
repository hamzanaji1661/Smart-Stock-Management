package com.ssm.sales.controller;

import com.ssm.sales.entity.Sales;
import com.ssm.sales.service.SalesService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/sales")
public class SalesController {

    private final SalesService service;

    public SalesController(SalesService service) {
        this.service = service;
    }

    @GetMapping
    public List<Sales> getAllSales() {
        return service.getAllSales();
    }

    @PostMapping
    public Sales registerSale(@RequestBody Sales sales) {
        return service.createSale(sales);
    }
}
