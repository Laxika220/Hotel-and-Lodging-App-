package com.example.inventory.partner;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.inventory.food.MenuItem;
import com.example.inventory.food.Restaurant;
import com.example.inventory.food.RestaurantRepository;
import com.example.inventory.food.RestaurantService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/partner/listings")
public class PartnerListingController {

    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private RestaurantRepository restaurantRepository;

    private Long getPartnerId(HttpServletRequest req) {
        return (Long) req.getAttribute("partnerId");
    }

    @GetMapping
    public List<Restaurant> list(HttpServletRequest req) {
        Long partnerId = getPartnerId(req);
        return restaurantRepository.findAll().stream()
                .filter(r -> partnerId.equals(r.getPartnerId()))
                .toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> get(HttpServletRequest req, @PathVariable Long id) {
        Restaurant restaurant = restaurantService.getById(id);
        if (!getPartnerId(req).equals(restaurant.getPartnerId())) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(restaurant);
    }

    @PostMapping
    public ResponseEntity<Restaurant> create(HttpServletRequest req, @RequestBody Restaurant restaurant) {
        restaurant.setPartnerId(getPartnerId(req));
        restaurant.setActive(true);
        return ResponseEntity.status(201).body(restaurantService.create(restaurant));
    }

    @PostMapping("/{id}/menu-items")
    public ResponseEntity<MenuItem> addMenuItem(
            HttpServletRequest req,
            @PathVariable Long id,
            @RequestBody MenuItem item) {
        Restaurant restaurant = restaurantService.getById(id);
        if (!getPartnerId(req).equals(restaurant.getPartnerId())) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.status(201).body(restaurantService.addMenuItem(id, item));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Restaurant> update(
            HttpServletRequest req,
            @PathVariable Long id,
            @RequestBody Restaurant restaurant) {
        Restaurant existing = restaurantService.getById(id);
        if (!getPartnerId(req).equals(existing.getPartnerId())) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(restaurantService.update(id, restaurant));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> cancel(HttpServletRequest req, @PathVariable Long id) {
        Restaurant existing = restaurantService.getById(id);
        if (!getPartnerId(req).equals(existing.getPartnerId())) {
            return ResponseEntity.status(403).build();
        }
        existing.setActive(false);
        restaurantRepository.save(existing);
        return ResponseEntity.ok(Map.of("message", "Listing cancelled successfully", "id", String.valueOf(id)));
    }
}
