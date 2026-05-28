package com.example.inventory.food;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DiningTableRepository extends JpaRepository<DiningTable, Long> {
    List<DiningTable> findByStatusIgnoreCase(String status);
    Optional<DiningTable> findByTableNumber(int tableNumber);
}
