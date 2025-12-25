package com.ssm.stock.controller;

import com.ssm.stock.entity.Stock;
import com.ssm.stock.service.StockService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final StockService service;

    public StockController(StockService service) {
        this.service = service;
    }

    @GetMapping
    public List<Stock> getAllStocks() {
        return service.getAllStocks();
    }

    @GetMapping("/{productId}")
    public Stock getStock(@PathVariable Long productId) {
        return service.getStockByProductId(productId);
    }

    @PostMapping
    public Stock createOrUpdateStock(@RequestBody Stock stock) {
        return service.saveStock(stock);
    }

    @PostMapping("/reduce/{productId}")
    public void reduceStock(@PathVariable Long productId, @RequestParam Integer quantity) {
        service.reduceStock(productId, quantity);
    }

    @PutMapping("/product/{productId}")
    public Stock updateStock(@PathVariable Long productId, @RequestBody Stock stockUpdate) {
        return service.updateStockByProduct(productId, stockUpdate.getQuantity());
    }
}
