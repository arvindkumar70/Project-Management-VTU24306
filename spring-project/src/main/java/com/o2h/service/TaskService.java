package com.o2h.service;

import com.o2h.entity.Task;
import com.o2h.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public List<Task> getTasksByProjectId(Long projectId) {
        return taskRepository.findByProjectId(projectId);
    }

    public List<Task> getTasksByAssignedTo(Long assignedToId) {
        return taskRepository.findByAssignedToId(assignedToId);
    }

    public List<Task> getTasksByStatus(String status) {
        return taskRepository.findByStatus(status);
    }

    public List<Task> getTasksByPriority(String priority) {
        return taskRepository.findByPriority(priority);
    }

    public Task updateTask(Long id, Task taskDetails) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(taskDetails.getTitle());
            task.setDescription(taskDetails.getDescription());
            task.setStatus(taskDetails.getStatus());
            task.setPriority(taskDetails.getPriority());
            task.setStartDate(taskDetails.getStartDate());
            task.setDueDate(taskDetails.getDueDate());
            task.setAssignedTo(taskDetails.getAssignedTo());
            return taskRepository.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    public Long getTotalTasks() {
        return taskRepository.count();
    }

    public Long getCompletedTasks() {
        return taskRepository.findByStatus("COMPLETED").stream().count();
    }

    public Long getPendingTasks() {
        List<Task> pending = taskRepository.findByStatus("TO_DO");
        pending.addAll(taskRepository.findByStatus("IN_PROGRESS"));
        return (long) pending.size();
    }
}
