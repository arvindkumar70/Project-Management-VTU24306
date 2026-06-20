package com.o2h.repository;

import com.o2h.entity.StudentFee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentFeeRepository extends JpaRepository<StudentFee, Long> {
    List<StudentFee> findByStudentId(Long studentId);
    List<StudentFee> findByStatus(String status);
    List<StudentFee> findByStudentIdAndStatus(Long studentId, String status);
}
