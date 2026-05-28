package com.example.inventory.partner;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ApiUsageLogRepository extends JpaRepository<ApiUsageLog, Long> {

    List<ApiUsageLog> findByPartnerIdOrderByTimestampDesc(Long partnerId);

    List<ApiUsageLog> findByPartnerIdAndTimestampBetweenOrderByTimestampDesc(
            Long partnerId, LocalDateTime from, LocalDateTime to);

    long countByPartnerId(Long partnerId);

    long countByPartnerIdAndTimestampAfter(Long partnerId, LocalDateTime after);

    @Query("SELECT l.endpoint, l.method, COUNT(l) FROM ApiUsageLog l WHERE l.partnerId = ?1 GROUP BY l.endpoint, l.method")
    List<Object[]> countByEndpointAndMethod(Long partnerId);

    @Query("SELECT l.statusCode, COUNT(l) FROM ApiUsageLog l WHERE l.partnerId = ?1 GROUP BY l.statusCode")
    List<Object[]> countByStatusCode(Long partnerId);

    @Query("SELECT COALESCE(AVG(l.responseTimeMs), 0) FROM ApiUsageLog l WHERE l.partnerId = ?1")
    double averageResponseTime(Long partnerId);
}
