package com.volunteer.skillmatcher.repository;

import com.volunteer.skillmatcher.entity.SystemNotification;
import com.volunteer.skillmatcher.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SystemNotificationRepository extends JpaRepository<SystemNotification, Long> {
    List<SystemNotification> findByRecipientOrderByCreatedAtDesc(User recipient);
    List<SystemNotification> findByRecipientAndIsReadFalseOrderByCreatedAtDesc(User recipient);
    long countByRecipientAndIsReadFalse(User recipient);
}
