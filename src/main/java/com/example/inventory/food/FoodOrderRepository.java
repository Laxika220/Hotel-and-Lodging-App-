package com.example.inventory.food;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FoodOrderRepository extends JpaRepository<FoodOrder, Long> {
    List<FoodOrder> findByStatusIgnoreCase(String status);
    List<FoodOrder> findByTableNumber(int tableNumber);
    List<FoodOrder> findByStatusNotOrderByCreatedAtDesc(String status);
}
