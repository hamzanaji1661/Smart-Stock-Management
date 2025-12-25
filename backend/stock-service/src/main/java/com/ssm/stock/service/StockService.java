package com.ssm.stock.service;

import com.ssm.stock.entity.Stock;
import com.ssm.stock.repository.StockRepository;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class StockService {

    private final StockRepository repository;

    public StockService(StockRepository repository) {
        this.repository = repository;
    }

    public Stock getStockByProductId(Long productId) {
        return repository.findByProductId(productId)
                .orElse(new Stock(productId, 0, 10)); // Default if not exists
    }

    public Stock saveStock(Stock stock) {
        return repository.save(stock);
    }

    public void reduceStock(Long productId, Integer quantity) {
        Stock stock = getStockByProductId(productId);
        if (stock.getQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock for product: " + productId);
        }
        stock.setQuantity(stock.getQuantity() - quantity);
        repository.save(stock);
    }

    public List<Stock> getAllStocks() {
        return repository.findAll();
    }

    public Stock updateStockByProduct(Long productId, Integer quantity) {
        Stock stock = getStockByProductId(productId);
        stock.setQuantity(quantity);
        return repository.save(stock);
    }
}
