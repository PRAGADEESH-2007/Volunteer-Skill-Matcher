package com.volunteer.skillmatcher.repository;

import com.volunteer.skillmatcher.entity.OrganizationProfile;
import com.volunteer.skillmatcher.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OrganizationProfileRepository extends JpaRepository<OrganizationProfile, Long> {
    Optional<OrganizationProfile> findByUser(User user);
    Optional<OrganizationProfile> findByUserId(Long userId);
    Optional<OrganizationProfile> findByOrgName(String orgName);
}
