package com.example.inventory;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository repository;

    public List<InventoryItem> getAll() {
        return repository.findAll();
    }

    public InventoryItem getById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException(
                "Inventory item not found with id: " + id));
    }

    public InventoryItem create(InventoryItem item) {
        return repository.save(item);
    }

    public InventoryItem update(Long id, InventoryItem updated) {
        InventoryItem existing = getById(id);
        existing.setName(updated.getName());
        existing.setQuantity(updated.getQuantity());
        existing.setPrice(updated.getPrice());
        existing.setCategory(updated.getCategory());
        return repository.save(existing);
    }

    public void delete(Long id) {
        getById(id); 
        repository.deleteById(id);
    }
}