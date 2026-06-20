package com.o2h.repository;

import com.o2h.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByStatus(String status);
    List<Project> findByProjectManagerId(Long projectManagerId);
    
    @Query("SELECT p FROM Project p WHERE p.name LIKE %:search%")
    List<Project> searchByName(@Param("search") String search);
}
