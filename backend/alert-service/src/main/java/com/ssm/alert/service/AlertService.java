package com.ssm.alert.service;

import com.ssm.alert.client.StockClient;
import com.ssm.alert.dto.SalesEvent;
import com.ssm.alert.dto.StockDTO;
import com.ssm.alert.entity.Alert;
import com.ssm.alert.repository.AlertRepository;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {

    private final AlertRepository repository;
    private final StockClient stockClient;

    public AlertService(AlertRepository repository, StockClient stockClient) {
        this.repository = repository;
        this.stockClient = stockClient;
    }

    @KafkaListener(topics = "sales-events", groupId = "alert-group")
    public void consumeSalesEvent(SalesEvent event) {
        // Check current stock
        try {
            StockDTO stock = stockClient.getStock(event.getProductId());
            // Since sales service already reduced stock, the value in StockDTO is current.
            if (stock.getQuantity() <= stock.getMinThreshold()) {
                Alert alert = new Alert(event.getProductId(), "Low stock alert: " + stock.getQuantity()
                        + " remaining (Threshold: " + stock.getMinThreshold() + ")");
                repository.save(alert);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public List<Alert> getAllAlerts() {
        return repository.findAll();
    }
}
