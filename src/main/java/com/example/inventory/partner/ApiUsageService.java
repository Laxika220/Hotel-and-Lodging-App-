package com.example.inventory.partner;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class ApiUsageService {

    @Autowired
    private ApiUsageLogRepository logRepository;

    public ApiUsageLog log(Long partnerId, String partnerName, HttpServletRequest request,
                           int statusCode, long responseTimeMs) {
        ApiUsageLog log = new ApiUsageLog();
        log.setPartnerId(partnerId);
        log.setPartnerName(partnerName);
        log.setEndpoint(request.getRequestURI());
        log.setMethod(request.getMethod());
        log.setStatusCode(statusCode);
        log.setIpAddress(request.getRemoteAddr());
        log.setResponseTimeMs(responseTimeMs);
        return logRepository.save(log);
    }

    public Map<String, Object> getDashboardStats(Long partnerId) {
        Map<String, Object> stats = new LinkedHashMap<>();

        LocalDate today = LocalDate.now();
        LocalDateTime startOfToday = today.atStartOfDay();
        LocalDateTime startOfWeek = today.minusDays(today.getDayOfWeek().getValue() - 1).atStartOfDay();
        LocalDateTime startOfMonth = today.withDayOfMonth(1).atStartOfDay();

        long total = logRepository.countByPartnerId(partnerId);
        long todayCount = logRepository.countByPartnerIdAndTimestampAfter(partnerId, startOfToday);
        long weekCount = logRepository.countByPartnerIdAndTimestampAfter(partnerId, startOfWeek);
        long monthCount = logRepository.countByPartnerIdAndTimestampAfter(partnerId, startOfMonth);
        double avgResponseTime = logRepository.averageResponseTime(partnerId);

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalRequests", total);
        summary.put("todayRequests", todayCount);
        summary.put("thisWeekRequests", weekCount);
        summary.put("thisMonthRequests", monthCount);
        summary.put("avgResponseTimeMs", Math.round(avgResponseTime * 10.0) / 10.0);

        List<Object[]> endpointData = logRepository.countByEndpointAndMethod(partnerId);
        List<Map<String, Object>> byEndpoint = new ArrayList<>();
        for (Object[] row : endpointData) {
            Map<String, Object> entry = new LinkedHashMap<>();
            entry.put("endpoint", row[0]);
            entry.put("method", row[1]);
            entry.put("count", row[2]);
            byEndpoint.add(entry);
        }

        List<Object[]> statusData = logRepository.countByStatusCode(partnerId);
        long success = 0;
        long errors = 0;
        for (Object[] row : statusData) {
            int code = ((Number) row[0]).intValue();
            long count = ((Number) row[1]).longValue();
            if (code >= 200 && code < 300) {
                success += count;
            } else {
                errors += count;
            }
        }
        double successRate = total > 0 ? Math.round((success * 1000.0 / total)) / 10.0 : 100.0;

        summary.put("successRate", successRate);
        summary.put("successCount", success);
        summary.put("errorCount", errors);

        stats.put("summary", summary);
        stats.put("byEndpoint", byEndpoint);

        return stats;
    }

    public List<ApiUsageLog> getRecentLogs(Long partnerId, int limit) {
        List<ApiUsageLog> all = logRepository.findByPartnerIdOrderByTimestampDesc(partnerId);
        return all.size() > limit ? all.subList(0, limit) : all;
    }
}
