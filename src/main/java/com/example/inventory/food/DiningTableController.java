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
@RequestMapping("/api/tables")
@CrossOrigin("*")
public class DiningTableController {

    @Autowired
    private DiningTableService diningTableService;

    @GetMapping
    public List<DiningTable> getAll() {
        return diningTableService.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiningTable> getById(@PathVariable Long id) {
        return ResponseEntity.ok(diningTableService.getById(id));
    }

    @GetMapping("/available")
    public List<DiningTable> getAvailable() {
        return diningTableService.getAvailable();
    }

    @PostMapping
    public ResponseEntity<DiningTable> create(@RequestBody DiningTable table) {
        return ResponseEntity.status(201).body(diningTableService.create(table));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<DiningTable> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String status = body.get("status");
        if (status == null || status.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(diningTableService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        diningTableService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
