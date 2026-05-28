package com.example.inventory.food;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    List<Restaurant> findByCuisineIgnoreCase(String cuisine);
    List<Restaurant> findByNameContainingIgnoreCase(String name);
    List<Restaurant> findByActiveTrue();
}
