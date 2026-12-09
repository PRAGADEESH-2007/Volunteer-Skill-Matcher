package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.entity.SystemNotification;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.repository.SystemNotificationRepository;
import com.volunteer.skillmatcher.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final SystemNotificationRepository notificationRepository;
    private final AuthService authService;

    public NotificationController(SystemNotificationRepository notificationRepository, AuthService authService) {
        this.notificationRepository = notificationRepository;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<SystemNotification>> getNotifications() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(notificationRepository.findByRecipientOrderByCreatedAtDesc(user));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<Map<String, String>> markRead(@PathVariable Long id) {
        User user = authService.getCurrentAuthenticatedUser();
        notificationRepository.findById(id).ifPresent(n -> {
            if (n.getRecipient().getId().equals(user.getId())) {
                n.setRead(true);
                notificationRepository.save(n);
            }
        });
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Notification marked as read");
        return ResponseEntity.ok(resp);
    }

    @PutMapping("/read-all")
    public ResponseEntity<Map<String, String>> markAllRead() {
        User user = authService.getCurrentAuthenticatedUser();
        List<SystemNotification> list = notificationRepository.findByRecipientAndIsReadFalseOrderByCreatedAtDesc(user);
        for (SystemNotification n : list) {
            n.setRead(true);
        }
        notificationRepository.saveAll(list);
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "All notifications marked as read");
        return ResponseEntity.ok(resp);
    }
}
