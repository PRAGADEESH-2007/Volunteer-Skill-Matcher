package com.volunteer.skillmatcher.repository;

import com.volunteer.skillmatcher.entity.Opportunity;
import com.volunteer.skillmatcher.entity.OrganizationProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OpportunityRepository extends JpaRepository<Opportunity, Long> {

    List<Opportunity> findByStatus(String status);

    List<Opportunity> findByOrganization(OrganizationProfile organization);

    List<Opportunity> findByOrganizationId(Long organizationId);

    @Query("SELECT o FROM Opportunity o WHERE o.status = 'PUBLISHED' " +
           "AND (:category IS NULL OR LOWER(o.category.name) = LOWER(:category)) " +
           "AND (:remote IS NULL OR o.isRemote = :remote) " +
           "AND (:search IS NULL OR LOWER(o.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "     OR LOWER(o.description) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "     OR LOWER(o.location) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "     OR LOWER(o.city) LIKE LOWER(CONCAT('%', :search, '%'))) " +
           "ORDER BY o.createdAt DESC")
    List<Opportunity> searchPublished(
            @Param("search") String search,
            @Param("category") String category,
            @Param("remote") Boolean remote
    );

    long countByStatus(String status);
}
