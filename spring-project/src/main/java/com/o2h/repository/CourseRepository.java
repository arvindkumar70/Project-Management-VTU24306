package com.o2h.repository;

import com.o2h.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCode(String code);
    List<Course> findBySemester(Integer semester);
    List<Course> findByProgramId(Long programId);
    List<Course> findByInstructorId(Long instructorId);
}
