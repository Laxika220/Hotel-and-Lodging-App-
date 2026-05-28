package com.example.inventory.partner;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PartnerService {

    @Autowired
    private PartnerRepository partnerRepository;

    public List<Partner> getAll() {
        return partnerRepository.findAll();
    }

    public Partner getById(Long id) {
        return partnerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partner not found with id: " + id));
    }

    public Partner getByApiKey(String apiKey) {
        return partnerRepository.findByApiKey(apiKey)
                .orElseThrow(() -> new RuntimeException("Invalid API key"));
    }

    public Partner create(String name, String email, String company) {
        Partner partner = new Partner();
        partner.setName(name);
        partner.setEmail(email);
        partner.setCompany(company);
        partner.setApiKey(UUID.randomUUID().toString());
        partner.setActive(true);
        return partnerRepository.save(partner);
    }

    public String regenerateApiKey(Long id) {
        Partner partner = getById(id);
        partner.setApiKey(UUID.randomUUID().toString());
        partnerRepository.save(partner);
        return partner.getApiKey();
    }

    public Partner validateApiKey(String apiKey) {
        Partner partner = getByApiKey(apiKey);
        if (!partner.isActive()) {
            throw new RuntimeException("Partner account is deactivated");
        }
        return partner;
    }

    public void deactivate(Long id) {
        Partner partner = getById(id);
        partner.setActive(false);
        partnerRepository.save(partner);
    }

    public void delete(Long id) {
        getById(id);
        partnerRepository.deleteById(id);
    }
}
