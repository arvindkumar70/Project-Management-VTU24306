package com.o2h.repository;

import com.o2h.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findByPublishedDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    List<Announcement> findByTargetAudience(String targetAudience);
    List<Announcement> findByOrderByPublishedDateDesc();
}
