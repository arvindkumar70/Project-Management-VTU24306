package com.o2h.controller;

import com.o2h.service.ProjectService;
import com.o2h.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class DashboardController {
    private final ProjectService projectService;
    private final TaskService taskService;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProjects", projectService.getTotalProjects());
        stats.put("activeProjects", projectService.getActiveProjects());
        stats.put("totalTasks", taskService.getTotalTasks());
        stats.put("completedTasks", taskService.getCompletedTasks());
        stats.put("pendingTasks", taskService.getPendingTasks());
        
        // Calculate completion percentage
        Long total = taskService.getTotalTasks();
        Long completed = taskService.getCompletedTasks();
        Double completionPercentage = total > 0 ? (completed * 100.0 / total) : 0.0;
        stats.put("completionPercentage", completionPercentage);
        
        return ResponseEntity.ok(stats);
    }
}
