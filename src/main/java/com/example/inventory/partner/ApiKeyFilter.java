package com.example.inventory.partner;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
@Order(1)
public class ApiKeyFilter implements Filter {

    @Autowired
    private PartnerService partnerService;

    @Autowired
    private ApiUsageService apiUsageService;

    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI();

        if (!path.startsWith("/api/partner/")) {
            chain.doFilter(request, response);
            return;
        }

        String apiKey = req.getHeader("X-API-Key");

        if (apiKey == null || apiKey.isBlank()) {
            res.setStatus(401);
            res.setContentType("application/json");
            mapper.writeValue(res.getWriter(),
                    java.util.Map.of("error", "Missing X-API-Key header"));
            return;
        }

        Partner partner;
        try {
            partner = partnerService.validateApiKey(apiKey);
        } catch (RuntimeException e) {
            res.setStatus(401);
            res.setContentType("application/json");
            mapper.writeValue(res.getWriter(),
                    java.util.Map.of("error", e.getMessage()));
            return;
        }

        long startTime = System.currentTimeMillis();

        try {
            req.setAttribute("partnerId", partner.getId());
            req.setAttribute("partnerName", partner.getName());
            chain.doFilter(request, response);
        } finally {
            long responseTime = System.currentTimeMillis() - startTime;
            try {
                apiUsageService.log(partner.getId(), partner.getName(), req,
                        res.getStatus(), responseTime);
            } catch (Exception e) {
            }
        }
    }
}
