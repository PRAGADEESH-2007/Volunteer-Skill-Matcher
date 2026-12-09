package com.volunteer.skillmatcher.repository;

import com.volunteer.skillmatcher.entity.Opportunity;
import com.volunteer.skillmatcher.entity.SavedOpportunity;
import com.volunteer.skillmatcher.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SavedOpportunityRepository extends JpaRepository<SavedOpportunity, Long> {
    List<SavedOpportunity> findByUserOrderBySavedAtDesc(User user);
    Optional<SavedOpportunity> findByUserAndOpportunity(User user, Opportunity opportunity);
    boolean existsByUserAndOpportunity(User user, Opportunity opportunity);
    void deleteByUserAndOpportunity(User user, Opportunity opportunity);
}
