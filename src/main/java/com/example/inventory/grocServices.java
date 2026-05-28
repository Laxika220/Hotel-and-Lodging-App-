package com.example.inventory;

import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.stream.Collectors;

import org.springframework.http.client.SimpleClientHttpRequestFactory;

import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.RestClientException;
import org.springframework.beans.factory.annotation.Value;

import com.fasterxml.jackson.databind.ObjectMapper;

import com.fasterxml.jackson.core.type.TypeReference;

@Service
public class grocServices {

    @Value("${groq.api.key:}")
    private String apiKey;

    public String analyzeInventory(List<InventoryItem> items) {
        String json = toJson(items);
        if (apiKey == null || apiKey.isEmpty()) {
            return simulateAnalysis(items);
        }

        String prompt = """
        You are an AI inventory management assistant.

        Analyze the inventory data and provide:

        1. Critical stock warnings
        2. Low stock items
        3. Reordering suggestions
        4. Supplier efficiency insights
        5. Future risk analysis

        Inventory Data:
        """ + json;

        return callGroq(prompt);
    }

    public String chat(String question, List<InventoryItem> items, String inventoryJson, List<Map<String, String>> history) {
        if (apiKey == null || apiKey.isEmpty()) {
            return simulateResponse(question, items);
        }

        StringBuilder prompt = new StringBuilder();
        prompt.append("You are an AI inventory management assistant for a hotel.\n");
        prompt.append("You have access to the following inventory data in JSON format:\n");
        prompt.append(inventoryJson).append("\n\n");

        if (history != null && !history.isEmpty()) {
            prompt.append("Conversation history:\n");
            for (Map<String, String> msg : history) {
                String role = msg.get("role");
                String content = msg.get("content");
                prompt.append(role).append(": ").append(content).append("\n");
            }
            prompt.append("\n");
        }

        prompt.append("Answer the user's latest question concisely and helpfully. If the answer requires data not in the inventory, suggest what the user could do.\n\n");
        prompt.append("User question: ").append(question);

        return callGroq(prompt.toString());
    }

    private String callGroq(String prompt) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            Map<String, Object> message = Map.of("role", "user", "content", prompt);
            Map<String, Object> body = Map.of("model", "llama3-70b-8192", "messages", new Object[]{message});
            String requestBody = mapper.writeValueAsString(body);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);

            HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);

            SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
            factory.setConnectTimeout(15_000);
            factory.setReadTimeout(60_000);
            RestTemplate restTemplate = new RestTemplate(factory);

            ResponseEntity<String> response = restTemplate.exchange(
                    "https://api.groq.com/openai/v1/chat/completions",
                    HttpMethod.POST,
                    entity,
                    String.class
            );

            String responseBody = response.getBody();
            if (responseBody == null) {
                return "Error: Received empty response from Groq API.";
            }

            Map<String, Object> json = mapper.readValue(responseBody, new TypeReference<Map<String, Object>>() {});
            Object choices = json.get("choices");
            if (choices instanceof java.util.List<?> choicesList && !choicesList.isEmpty()) {
                Object firstChoice = choicesList.get(0);
                if (firstChoice instanceof Map<?, ?> choiceMap) {
                    Object msg = choiceMap.get("message");
                    if (msg instanceof Map<?, ?> messageMap) {
                        Object content = messageMap.get("content");
                        if (content instanceof String) {
                            return (String) content;
                        }
                    }
                }
            }

            return responseBody;

        } catch (RestClientException e) {
            return "Error: Failed to reach Groq AI API - " + e.getMessage();
        } catch (Exception e) {
            return "Error: AI analysis failed - " + e.getMessage();
        }
    }

    private String toJson(List<InventoryItem> items) {
        try {
            return new ObjectMapper().writeValueAsString(items);
        } catch (Exception e) {
            return items.toString();
        }
    }

    private String simulateAnalysis(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "No inventory items found to analyze. Add some items first.";
        }

        StringBuilder sb = new StringBuilder();
        sb.append("📊 Inventory Analysis\n\n");

        List<InventoryItem> critical = items.stream().filter(i -> i.getQuantity() <= 5).collect(Collectors.toList());
        List<InventoryItem> low = items.stream().filter(i -> i.getQuantity() > 5 && i.getQuantity() <= 20).collect(Collectors.toList());

        if (!critical.isEmpty()) {
            sb.append("🔴 Critical Stock Warnings:\n");
            critical.forEach(i -> sb.append("  - ").append(i.getName()).append(" (").append(i.getCategory()).append(") - Only ").append(i.getQuantity()).append(" left!\n"));
            sb.append("\n");
        }

        if (!low.isEmpty()) {
            sb.append("🟡 Low Stock Items (need reorder soon):\n");
            low.forEach(i -> sb.append("  - ").append(i.getName()).append(" (").append(i.getCategory()).append(") - ").append(i.getQuantity()).append(" remaining\n"));
            sb.append("\n");
        }

        sb.append("📈 Reordering Suggestions:\n");
        items.stream()
            .filter(i -> i.getQuantity() <= 20)
            .sorted(Comparator.comparingInt(InventoryItem::getQuantity))
            .forEach(i -> {
                int suggested = Math.max(50 - i.getQuantity(), 30);
                sb.append("  - ").append(i.getName()).append(": Order ~").append(suggested).append(" units\n");
            });

        sb.append("\n💰 Total Inventory Value: $").append(String.format("%.2f", items.stream().mapToDouble(i -> i.getQuantity() * i.getPrice()).sum()));

        return sb.toString();
    }

    private String simulateResponse(String question, List<InventoryItem> items) {
        String q = question.toLowerCase();

        if (q.contains("critical") || q.contains("urgent") || q.contains("out of stock")) {
            return parseCriticalItems(items);
        }

        if (q.contains("low stock") || q.contains("reorder") || q.contains("restock")) {
            return parseLowStockItems(items);
        }

        if (q.contains("value") || q.contains("cost") || q.contains("worth") || q.contains("expensive")) {
            return parseValue(items);
        }

        if (q.contains("waste") || q.contains("wasted") || q.contains("reduce") || q.contains("expir")) {
            return parseWaste(items);
        }

        if (q.contains("category") || q.contains("categories") || q.contains("type") || q.contains("group")) {
            return parseCategories(items);
        }

        if (q.contains("supplier") || q.contains("vendor") || q.contains("delivery")) {
            return "Supplier management is key to smooth operations. Common best practices:\n\n"
                    + "- Maintain relationships with at least 2 suppliers per category\n"
                    + "- Track delivery times and reliability\n"
                    + "- Negotiate bulk discounts for weekly deliveries\n"
                    + "- Have backup suppliers for critical items\n\n"
                    + "Your current inventory spans these categories: "
                    + items.stream().map(InventoryItem::getCategory).distinct().collect(Collectors.joining(", "))
                    + ". Consider diversified sourcing for each.";
        }

        if (q.contains("total") || q.contains("summary") || q.contains("overview") || q.contains("all")) {
            return parseSummary(items);
        }

        if (q.contains("hello") || q.contains("hi") || q.contains("hey") || q.contains("greetings")) {
            return "Hello! I'm your AI Inventory Assistant. I can see you have " + items.size() + " items in your inventory. "
                    + "Ask me about critical stock, reorder suggestions, category breakdowns, or inventory value!";
        }

        if (q.contains("help") || q.contains("what can you") || q.contains("what do you do")) {
            return "I can help you manage your hotel inventory! Here's what I can do:\n\n"
                    + "- Check stock levels (critical, low, in-stock)\n"
                    + "- Suggest reorder quantities\n"
                    + "- Analyze inventory value\n"
                    + "- Provide waste reduction tips\n"
                    + "- Give category-wise breakdown\n"
                    + "- Offer supplier management advice\n\n"
                    + "Just ask me anything about your inventory!";
        }

        if (q.contains("best") || q.contains("top") || q.contains("most")) {
            InventoryItem mostExpensive = items.stream().max(Comparator.comparingDouble(InventoryItem::getPrice)).orElse(null);
            InventoryItem highestQty = items.stream().max(Comparator.comparingInt(InventoryItem::getQuantity)).orElse(null);
            StringBuilder sb = new StringBuilder("Here are some highlights from your inventory:\n\n");
            if (mostExpensive != null) {
                sb.append("💰 Most expensive item: ").append(mostExpensive.getName()).append(" ($").append(String.format("%.2f", mostExpensive.getPrice())).append("/unit)\n");
            }
            if (highestQty != null) {
                sb.append("📦 Highest quantity: ").append(highestQty.getName()).append(" (").append(highestQty.getQuantity()).append(" units)\n");
            }
            return sb.toString();
        }

        if (q.contains("recommend") || q.contains("suggest") || q.contains("advice") || q.contains("tip")) {
            return parseRecommendations(items);
        }

        if (items.isEmpty()) {
            return "Start by adding inventory items using the 'Add Item' button above. Once you have items, I'll help analyze your stock!";
        }

        return "I see you have " + items.size() + " items in your inventory. "
                + "Here's a quick snapshot:\n\n"
                + parseSummary(items)
                + "\n\nWhat specific aspect would you like to dive into? Try asking about stock levels, categories, value, or reorder suggestions.";
    }

    private String parseCriticalItems(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Please add some inventory items first to see critical stock analysis.";
        }
        List<InventoryItem> critical = items.stream().filter(i -> i.getQuantity() <= 5).collect(Collectors.toList());
        if (critical.isEmpty()) {
            return "✅ No critical stock items! All items have sufficient quantity (>5 units).";
        }
        StringBuilder sb = new StringBuilder("🔴 Critical Stock Items (quantity ≤ 5):\n\n");
        critical.forEach(i -> sb.append("  • ").append(i.getName()).append(" (").append(i.getCategory()).append(") — ").append(i.getQuantity()).append(" left\n"));
        sb.append("\nThese need immediate reordering to avoid stockouts.");
        return sb.toString();
    }

    private String parseLowStockItems(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Please add some inventory items first to see low stock recommendations.";
        }
        List<InventoryItem> low = items.stream().filter(i -> i.getQuantity() <= 20).collect(Collectors.toList());
        if (low.isEmpty()) {
            return "✅ All items have sufficient stock (>20 units). No reorder needed right now.";
        }
        StringBuilder sb = new StringBuilder("🟡 Items needing reorder soon (quantity ≤ 20):\n\n");
        low.forEach(i -> {
            int suggested = Math.max(50 - i.getQuantity(), 30);
            sb.append("  • ").append(i.getName()).append(" — ").append(i.getQuantity()).append(" remaining → suggest ordering ").append(suggested).append(" units\n");
        });
        sb.append("\nPrioritize the lowest stock items first.");
        return sb.toString();
    }

    private String parseValue(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Please add some inventory items first to see value analysis.";
        }
        double total = items.stream().mapToDouble(i -> i.getQuantity() * i.getPrice()).sum();
        StringBuilder sb = new StringBuilder();
        sb.append("💰 Inventory Value Analysis\n\n");
        sb.append("Total inventory value: **$").append(String.format("%.2f", total)).append("**\n\n");
        sb.append("Top items by value:\n");
        items.stream()
            .sorted((a, b) -> Double.compare(b.getQuantity() * b.getPrice(), a.getQuantity() * a.getPrice()))
            .limit(5)
            .forEach(i -> sb.append("  • ").append(i.getName()).append(" — $").append(String.format("%.2f", i.getQuantity() * i.getPrice()))
                    .append(" (").append(i.getQuantity()).append(" × $").append(String.format("%.2f", i.getPrice())).append(")\n"));
        return sb.toString();
    }

    private String parseWaste(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Please add some inventory items to get waste management tips tailored to your stock.";
        }
        return "♻️ Waste Management Tips\n\n"
                + "Based on your inventory, here are some recommendations:\n\n"
                + "  • **Track expiry dates** — especially for perishable items like "
                + items.stream().filter(i -> i.getCategory().toLowerCase().contains("produce") || i.getCategory().toLowerCase().contains("dairy") || i.getCategory().toLowerCase().contains("meat"))
                        .findFirst().map(InventoryItem::getName).orElse("your perishable goods")
                + "\n"
                + "  • **Use FIFO** (First-In-First-Out) for all stock rotation\n"
                + "  • **Monitor slow-moving items** — check if you're over-ordering any category\n"
                + "  • **Adjust order quantities** based on actual usage patterns\n"
                + "  • **Consider donating** surplus near-expiry items\n\n"
                + "Would you like specific suggestions for any category?";
    }

    private String parseCategories(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Please add some inventory items to see category breakdowns.";
        }
        Map<String, List<InventoryItem>> grouped = items.stream().collect(Collectors.groupingBy(InventoryItem::getCategory));
        StringBuilder sb = new StringBuilder("📂 Category Breakdown\n\n");
        grouped.forEach((cat, catItems) -> {
            int totalQty = catItems.stream().mapToInt(InventoryItem::getQuantity).sum();
            double totalVal = catItems.stream().mapToDouble(i -> i.getQuantity() * i.getPrice()).sum();
            sb.append("**").append(cat).append("** — ").append(catItems.size()).append(" items, ")
                    .append(totalQty).append(" units, $").append(String.format("%.2f", totalVal)).append("\n");
            catItems.forEach(i -> sb.append("  • ").append(i.getName()).append(" (").append(i.getQuantity()).append(" × $").append(String.format("%.2f", i.getPrice())).append(")\n"));
            sb.append("\n");
        });
        return sb.toString();
    }

    private String parseSummary(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "No items in inventory yet. Add some items to see a summary!";
        }
        int totalItems = items.size();
        int totalUnits = items.stream().mapToInt(InventoryItem::getQuantity).sum();
        double totalValue = items.stream().mapToDouble(i -> i.getQuantity() * i.getPrice()).sum();
        long categories = items.stream().map(InventoryItem::getCategory).distinct().count();
        long critical = items.stream().filter(i -> i.getQuantity() <= 5).count();
        long low = items.stream().filter(i -> i.getQuantity() > 5 && i.getQuantity() <= 20).count();

        return "📋 Inventory Summary\n\n"
                + "  • **" + totalItems + "** total items\n"
                + "  • **" + totalUnits + "** total units\n"
                + "  • **" + categories + "** categories\n"
                + "  • **$" + String.format("%.2f", totalValue) + "** total value\n"
                + "  • 🔴 " + critical + " critical items\n"
                + "  • 🟡 " + low + " low stock items\n"
                + "  • ✅ " + (totalItems - critical - low) + " well-stocked items";
    }

    private String parseRecommendations(List<InventoryItem> items) {
        if (items.isEmpty()) {
            return "Add some inventory items first, and I'll give you tailored recommendations!";
        }
        StringBuilder sb = new StringBuilder("💡 Recommendations\n\n");
        List<InventoryItem> critical = items.stream().filter(i -> i.getQuantity() <= 5).collect(Collectors.toList());
        if (!critical.isEmpty()) {
            sb.append("Urgent: Reorder ").append(critical.stream().map(InventoryItem::getName).collect(Collectors.joining(", ")))
                    .append(" immediately — they're critically low.\n\n");
        }
        List<InventoryItem> low = items.stream().filter(i -> i.getQuantity() > 5 && i.getQuantity() <= 20).collect(Collectors.toList());
        if (!low.isEmpty()) {
            sb.append("Soon: Restock ").append(low.stream().map(InventoryItem::getName).collect(Collectors.joining(", ")))
                    .append(" within the next week.\n\n");
        }
        InventoryItem mostValuable = items.stream().max(Comparator.comparingDouble(i -> i.getQuantity() * i.getPrice())).orElse(null);
        if (mostValuable != null) {
            sb.append("Watch: ").append(mostValuable.getName()).append(" is your highest-value item ($")
                    .append(String.format("%.2f", mostValuable.getQuantity() * mostValuable.getPrice()))
                    .append(") — monitor usage closely.\n");
        }
        return sb.toString();
    }
}
