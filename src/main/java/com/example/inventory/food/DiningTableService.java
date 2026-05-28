package com.example.inventory.food;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DiningTableService {

    @Autowired
    private DiningTableRepository diningTableRepository;

    public List<DiningTable> getAll() {
        return diningTableRepository.findAll();
    }

    public DiningTable getById(Long id) {
        return diningTableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dining table not found with id: " + id));
    }

    public List<DiningTable> getAvailable() {
        return diningTableRepository.findByStatusIgnoreCase("AVAILABLE");
    }

    public DiningTable create(DiningTable table) {
        return diningTableRepository.save(table);
    }

    public DiningTable updateStatus(Long id, String status) {
        DiningTable existing = getById(id);
        existing.setStatus(status.toUpperCase());
        return diningTableRepository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        diningTableRepository.deleteById(id);
    }
}
