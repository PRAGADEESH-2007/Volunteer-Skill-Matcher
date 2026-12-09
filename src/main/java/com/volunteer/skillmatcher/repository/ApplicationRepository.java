package com.volunteer.skillmatcher.repository;

import com.volunteer.skillmatcher.entity.Application;
import com.volunteer.skillmatcher.entity.Opportunity;
import com.volunteer.skillmatcher.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByVolunteerOrderByAppliedAtDesc(User volunteer);

    List<Application> findByVolunteerIdOrderByAppliedAtDesc(Long volunteerId);

    List<Application> findByOpportunityOrderByAppliedAtDesc(Opportunity opportunity);

    List<Application> findByOpportunityIdOrderByAppliedAtDesc(Long opportunityId);

    Optional<Application> findByOpportunityAndVolunteer(Opportunity opportunity, User volunteer);

    boolean existsByOpportunityAndVolunteer(Opportunity opportunity, User volunteer);

    long countByOpportunityOrganizationId(Long organizationId);

    long countByOpportunityOrganizationIdAndStatus(Long organizationId, String status);

    long countByStatus(String status);

    @Query("SELECT a FROM Application a WHERE a.opportunity.organization.id = :orgId ORDER BY a.appliedAt DESC")
    List<Application> findAllByOrganizationId(@Param("orgId") Long orgId);
}
