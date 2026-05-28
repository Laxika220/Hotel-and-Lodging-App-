package com.example.inventory.food;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FoodOrderService {

    @Autowired
    private FoodOrderRepository foodOrderRepository;

    @Autowired
    private DiningTableRepository diningTableRepository;

    public List<FoodOrder> getAll() {
        return foodOrderRepository.findAll();
    }

    public FoodOrder getById(Long id) {
        return foodOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
    }

    public List<FoodOrder> getActive() {
        return foodOrderRepository.findByStatusNotOrderByCreatedAtDesc("DELIVERED");
    }

    public List<FoodOrder> getByTable(int tableNumber) {
        return foodOrderRepository.findByTableNumber(tableNumber);
    }

    public List<FoodOrder> getByStatus(String status) {
        return foodOrderRepository.findByStatusIgnoreCase(status);
    }

    @Transactional
    public FoodOrder create(FoodOrder order) {
        double total = order.getItems().stream()
                .mapToDouble(item -> item.getUnitPrice() * item.getQuantity())
                .sum();
        order.setTotalAmount(total);

        if (order.getStatus() == null || order.getStatus().isBlank()) {
            order.setStatus("PENDING");
        }

        for (OrderItem item : order.getItems()) {
            item.setOrder(order);
        }

        FoodOrder saved = foodOrderRepository.save(order);

        try {
            DiningTable table = diningTableRepository.findByTableNumber(order.getTableNumber())
                    .orElse(null);
            if (table != null) {
                table.setStatus("OCCUPIED");
                diningTableRepository.save(table);
            }
        } catch (Exception e) {
        }

        return saved;
    }

    @Transactional
    public FoodOrder updateStatus(Long id, String status) {
        FoodOrder existing = getById(id);
        existing.setStatus(status.toUpperCase());

        if (status.equalsIgnoreCase("DELIVERED") || status.equalsIgnoreCase("CANCELLED")) {
            try {
                DiningTable table = diningTableRepository.findByTableNumber(existing.getTableNumber())
                        .orElse(null);
                if (table != null) {
                    table.setStatus("AVAILABLE");
                    diningTableRepository.save(table);
                }
            } catch (Exception e) {
            }
        }

        return foodOrderRepository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        foodOrderRepository.deleteById(id);
    }
}
