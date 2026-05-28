package com.example.inventory.food;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class FoodOrderController {

    @Autowired
    private FoodOrderService foodOrderService;

    @GetMapping
    public List<FoodOrder> getAll() {
        return foodOrderService.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<FoodOrder> getById(@PathVariable Long id) {
        return ResponseEntity.ok(foodOrderService.getById(id));
    }

    @GetMapping("/active")
    public List<FoodOrder> getActive() {
        return foodOrderService.getActive();
    }

    @GetMapping("/status/{status}")
    public List<FoodOrder> getByStatus(@PathVariable String status) {
        return foodOrderService.getByStatus(status);
    }

    @GetMapping("/table/{tableNumber}")
    public List<FoodOrder> getByTable(@PathVariable int tableNumber) {
        return foodOrderService.getByTable(tableNumber);
    }

    @PostMapping
    public ResponseEntity<FoodOrder> create(@RequestBody FoodOrder order) {
        return ResponseEntity.status(201).body(foodOrderService.create(order));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<FoodOrder> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String status = body.get("status");
        if (status == null || status.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(foodOrderService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        foodOrderService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
