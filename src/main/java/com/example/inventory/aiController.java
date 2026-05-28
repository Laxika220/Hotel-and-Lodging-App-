package com.example.inventory;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")
public class aiController {

    @Autowired
    private InventoryRepository repository;

    @Autowired
    private grocServices groqService;

    private final ObjectMapper mapper = new ObjectMapper();

    @GetMapping("/analyze")
    public ResponseEntity<String> analyzeInventory() {
        try {
            List<InventoryItem> items = repository.findAll();
            if (items.isEmpty()) {
                return ResponseEntity.ok("No inventory items found to analyze. Add some items first.");
            }
            String result = groqService.analyzeInventory(items);
            if (result.startsWith("Error:")) {
                return ResponseEntity.status(502).body(result);
            }
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: AI analysis failed - " + e.getMessage());
        }
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(@RequestBody Map<String, Object> body) {
        try {
            String question = (String) body.get("question");
            if (question == null || question.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of("answer", "Please provide a question."));
            }

            @SuppressWarnings("unchecked")
            List<Map<String, String>> history = (List<Map<String, String>>) body.get("history");

            List<InventoryItem> items = repository.findAll();
            String inventoryJson = items.isEmpty()
                    ? "[]"
                    : mapper.writeValueAsString(items);

            String answer = groqService.chat(question, items, inventoryJson, history);
            return ResponseEntity.ok(Map.of("answer", answer));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("answer", "Error: Chat failed - " + e.getMessage()));
        }
    }
}
