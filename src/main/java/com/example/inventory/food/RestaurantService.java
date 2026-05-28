package com.example.inventory.food;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    public List<Restaurant> getAll() {
        return restaurantRepository.findAll();
    }

    public Restaurant getById(Long id) {
        return restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found with id: " + id));
    }

    public List<Restaurant> searchByCuisine(String cuisine) {
        return restaurantRepository.findByCuisineIgnoreCase(cuisine);
    }

    public List<Restaurant> searchByName(String name) {
        return restaurantRepository.findByNameContainingIgnoreCase(name);
    }

    public List<Restaurant> getActive() {
        return restaurantRepository.findByActiveTrue();
    }

    public List<MenuItem> getMenuItems(Long restaurantId) {
        Restaurant restaurant = getById(restaurantId);
        return menuItemRepository.findByRestaurantId(restaurant.getId());
    }

    @Transactional
    public MenuItem addMenuItem(Long restaurantId, MenuItem item) {
        Restaurant restaurant = getById(restaurantId);
        item.setRestaurant(restaurant);
        return menuItemRepository.save(item);
    }

    public Restaurant create(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    public Restaurant update(Long id, Restaurant updated) {
        Restaurant existing = getById(id);
        existing.setName(updated.getName());
        existing.setCuisine(updated.getCuisine());
        existing.setRating(updated.getRating());
        existing.setImage(updated.getImage());
        existing.setLocation(updated.getLocation());
        existing.setDeliveryTime(updated.getDeliveryTime());
        existing.setDeliveryFee(updated.getDeliveryFee());
        existing.setPhone(updated.getPhone());
        existing.setActive(updated.isActive());
        return restaurantRepository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        restaurantRepository.deleteById(id);
    }
}
