package com.example.inventory.food;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    public List<MenuItem> getAll() {
        return menuItemRepository.findAll();
    }

    public MenuItem getById(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menu item not found with id: " + id));
    }

    public List<MenuItem> getByCategory(String category) {
        return menuItemRepository.findByCategoryIgnoreCase(category);
    }

    public List<MenuItem> getAvailable() {
        return menuItemRepository.findByAvailableTrue();
    }

    public MenuItem create(MenuItem item) {
        if (item.getRestaurant() == null || item.getRestaurant().getId() == null) {
            throw new RuntimeException("Restaurant ID is required to create a menu item");
        }
        Restaurant restaurant = restaurantRepository.findById(item.getRestaurant().getId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found with id: " + item.getRestaurant().getId()));
        item.setRestaurant(restaurant);
        return menuItemRepository.save(item);
    }

    public MenuItem update(Long id, MenuItem updated) {
        MenuItem existing = getById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setCategory(updated.getCategory());
        existing.setImage(updated.getImage());
        existing.setPrepTime(updated.getPrepTime());
        existing.setRating(updated.getRating());
        existing.setAvailable(updated.isAvailable());
        existing.setPopular(updated.isPopular());
        existing.setDietary(updated.getDietary());
        return menuItemRepository.save(existing);
    }

    public void delete(Long id) {
        getById(id);
        menuItemRepository.deleteById(id);
    }
}
