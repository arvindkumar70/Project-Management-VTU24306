package com.o2h.repository;

import com.o2h.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByEnrollmentId(Long enrollmentId);
    List<Attendance> findByEnrollmentIdAndClassDateBetween(Long enrollmentId, LocalDate startDate, LocalDate endDate);
    List<Attendance> findByClassDate(LocalDate classDate);
}
