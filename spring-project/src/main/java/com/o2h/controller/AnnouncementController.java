package com.o2h.controller;

import com.o2h.entity.Announcement;
import com.o2h.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/announcements")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AnnouncementController {

    @Autowired
    private AnnouncementRepository announcementRepository;

    @GetMapping
    public ResponseEntity<List<Announcement>> getAllAnnouncements() {
        List<Announcement> announcements = announcementRepository.findAll();
        return ResponseEntity.ok(announcements);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Announcement> getAnnouncementById(@PathVariable Long id) {
        Optional<Announcement> announcement = announcementRepository.findById(id);
        return announcement.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/audience/{audience}")
    public ResponseEntity<List<Announcement>> getAnnouncementsByAudience(@PathVariable String audience) {
        List<Announcement> announcements = announcementRepository.findByTargetAudience(audience);
        return ResponseEntity.ok(announcements);
    }

    @GetMapping("/latest")
    public ResponseEntity<List<Announcement>> getLatestAnnouncements() {
        List<Announcement> announcements = announcementRepository.findByOrderByPublishedDateDesc();
        return ResponseEntity.ok(announcements);
    }

    @PostMapping
    public ResponseEntity<Announcement> createAnnouncement(@RequestBody Announcement announcement) {
        Announcement savedAnnouncement = announcementRepository.save(announcement);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAnnouncement);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Announcement> updateAnnouncement(@PathVariable Long id, @RequestBody Announcement announcementDetails) {
        Optional<Announcement> optional = announcementRepository.findById(id);
        if (optional.isPresent()) {
            Announcement announcement = optional.get();
            if (announcementDetails.getTitle() != null) announcement.setTitle(announcementDetails.getTitle());
            if (announcementDetails.getContent() != null) announcement.setContent(announcementDetails.getContent());
            if (announcementDetails.getPriority() != null) announcement.setPriority(announcementDetails.getPriority());
            Announcement updated = announcementRepository.save(announcement);
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id) {
        if (announcementRepository.existsById(id)) {
            announcementRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
