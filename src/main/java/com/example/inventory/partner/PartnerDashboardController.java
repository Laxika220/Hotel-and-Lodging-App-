package com.example.inventory.partner;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/partner/dashboard")
public class PartnerDashboardController {

    @Autowired
    private ApiUsageService apiUsageService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> dashboard(HttpServletRequest req) {
        Long partnerId = (Long) req.getAttribute("partnerId");
        Map<String, Object> stats = apiUsageService.getDashboardStats(partnerId);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/logs")
    public ResponseEntity<List<ApiUsageLog>> logs(
            HttpServletRequest req,
            @RequestParam(defaultValue = "50") int limit) {
        Long partnerId = (Long) req.getAttribute("partnerId");
        return ResponseEntity.ok(apiUsageService.getRecentLogs(partnerId, limit));
    }
}
