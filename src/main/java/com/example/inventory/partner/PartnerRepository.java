package com.example.inventory.partner;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PartnerRepository extends JpaRepository<Partner, Long> {
    Optional<Partner> findByApiKey(String apiKey);
    Optional<Partner> findByEmail(String email);
    boolean existsByApiKey(String apiKey);
}
