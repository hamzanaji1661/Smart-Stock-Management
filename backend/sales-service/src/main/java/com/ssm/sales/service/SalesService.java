package com.ssm.sales.service;

import com.ssm.sales.client.ProductClient;
import com.ssm.sales.client.StockClient;
import com.ssm.sales.dto.SalesEvent;
import com.ssm.sales.entity.Sales;
import com.ssm.sales.repository.SalesRepository;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SalesService {

    private final SalesRepository repository;
    private final StockClient stockClient;
    private final ProductClient productClient;
    // private final KafkaTemplate<String, SalesEvent> kafkaTemplate;

    public SalesService(SalesRepository repository, StockClient stockClient, ProductClient productClient
    /* , KafkaTemplate<String, SalesEvent> kafkaTemplate */) {
        this.repository = repository;
        this.stockClient = stockClient;
        this.productClient = productClient;
        // this.kafkaTemplate = kafkaTemplate;
    }

    @Transactional
    public Sales createSale(Sales sales) {
        // 1. Reduce Stock
        stockClient.reduceStock(sales.getProductId(), sales.getQuantity());

        // 2. Fetch Product Price & Calculate Total
        ProductClient.ProductDto product = productClient.getProductById(sales.getProductId());
        if (product != null && product.getPrice() != null) {
            sales.setTotalPrice(product.getPrice().multiply(java.math.BigDecimal.valueOf(sales.getQuantity())));
        }

        // 3. Save Sale
        sales.setDate(LocalDateTime.now());
        Sales savedSale = repository.save(sales);

        // 4. Publish Event
        // kafkaTemplate.send("sales-events", new SalesEvent(savedSale.getProductId(),
        // savedSale.getQuantity()));

        return savedSale;
    }

    public List<Sales> getAllSales() {
        return repository.findAll();
    }
}
