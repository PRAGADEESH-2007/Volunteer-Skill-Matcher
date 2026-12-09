package com.volunteer.skillmatcher.config;

import com.volunteer.skillmatcher.entity.*;
import com.volunteer.skillmatcher.repository.*;
import com.volunteer.skillmatcher.service.MatchingService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final CategoryRepository categoryRepository;
    private final VolunteerProfileRepository volunteerProfileRepository;
    private final OrganizationProfileRepository organizationProfileRepository;
    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final PasswordEncoder passwordEncoder;
    private final MatchingService matchingService;

    public DataInitializer(UserRepository userRepository,
                           SkillRepository skillRepository,
                           CategoryRepository categoryRepository,
                           VolunteerProfileRepository volunteerProfileRepository,
                           OrganizationProfileRepository organizationProfileRepository,
                           OpportunityRepository opportunityRepository,
                           ApplicationRepository applicationRepository,
                           PasswordEncoder passwordEncoder,
                           MatchingService matchingService) {
        this.userRepository = userRepository;
        this.skillRepository = skillRepository;
        this.categoryRepository = categoryRepository;
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.organizationProfileRepository = organizationProfileRepository;
        this.opportunityRepository = opportunityRepository;
        this.applicationRepository = applicationRepository;
        this.passwordEncoder = passwordEncoder;
        this.matchingService = matchingService;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (categoryRepository.count() > 0 && userRepository.count() > 0) {
            return;
        }

        // 1. Seed Categories
        Map<String, Category> catMap = new HashMap<>();
        catMap.put("Education", saveCategory("Education & Tutoring", "Empowering students through STEM, literacy, and mentorship", "BookOpen"));
        catMap.put("Health", saveCategory("Health & Wellness", "Community clinics, health education, and medical volunteer support", "HeartPulse"));
        catMap.put("Environment", saveCategory("Environment & Conservation", "Reforestation, climate resilience, and wildlife habitat restoration", "Trees"));
        catMap.put("Community", saveCategory("Community Outreach", "Homeless shelter aid, neighborhood building, and food security", "Users"));
        catMap.put("Crisis", saveCategory("Crisis & Disaster Relief", "Emergency logistics, rapid disaster response, and essential supplies", "AlertCircle"));
        catMap.put("Tech", saveCategory("Technology & Innovation", "Digital literacy, NGO software development, and accessibility tools", "Laptop"));

        // 2. Seed Skills
        Map<String, Skill> skillMap = new HashMap<>();
        skillMap.put("React", saveSkill("React & Frontend", "Technology"));
        skillMap.put("WebDev", saveSkill("Web Development", "Technology"));
        skillMap.put("Python", saveSkill("Python & Data Analysis", "Technology"));
        skillMap.put("GraphicDesign", saveSkill("Graphic Design & UI", "Creative"));
        skillMap.put("ContentWriting", saveSkill("Content Writing & Media", "Communications"));
        skillMap.put("Teaching", saveSkill("Teaching & Tutoring", "Education"));
        skillMap.put("FirstAid", saveSkill("First Aid & CPR", "Healthcare"));
        skillMap.put("MedicalSupport", saveSkill("Medical & Patient Support", "Healthcare"));
        skillMap.put("EventCoordination", saveSkill("Event Coordination", "Management"));
        skillMap.put("ProjectManagement", saveSkill("Project Management", "Management"));
        skillMap.put("Translation", saveSkill("Translation & Language", "Communications"));
        skillMap.put("PublicSpeaking", saveSkill("Public Speaking", "Communications"));
        skillMap.put("EnvironmentalCleanup", saveSkill("Environmental Cleanup", "Environment"));
        skillMap.put("WildlifeCare", saveSkill("Wildlife & Animal Care", "Environment"));
        skillMap.put("FoodDistribution", saveSkill("Food Bank Distribution", "Community"));

        // 3. Seed Admin Account
        if (!userRepository.existsByEmail("admin@volunteerskill.org")) {
            User admin = new User(
                    "admin@volunteerskill.org",
                    passwordEncoder.encode("Admin@123"),
                    "System Administrator",
                    "+1 555-0100",
                    Role.ROLE_ADMIN
            );
            userRepository.save(admin);
        }

        // 4. Seed Organizers
        User orgUser1 = createOrGetUser("greenearth@ngo.org", "Org@123", "Sarah Jenkins", "+1 555-0201", Role.ROLE_ORGANIZER);
        OrganizationProfile org1 = organizationProfileRepository.findByUser(orgUser1).orElseGet(() -> {
            OrganizationProfile p = new OrganizationProfile(orgUser1, "Green Earth Foundation");
            p.setMission("Preserving biodiversity and restoring natural ecosystems through volunteer-powered grassroots mobilization.");
            p.setDescription("Founded in 2018, Green Earth Foundation leads habitat conservation and community reforestation initiatives across the Pacific Northwest.");
            p.setWebsite("https://greenearth-foundation.org");
            p.setContactEmail("contact@greenearth-foundation.org");
            p.setContactPhone("+1 555-0201");
            p.setLocation("Seattle, WA");
            p.setCity("Seattle");
            p.setState("WA");
            p.setVerified(true);
            p.setLogoUrl("https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&auto=format&fit=crop&q=80");
            return organizationProfileRepository.save(p);
        });

        User orgUser2 = createOrGetUser("techforgood@ngo.org", "Org@123", "David Kim", "+1 555-0202", Role.ROLE_ORGANIZER);
        OrganizationProfile org2 = organizationProfileRepository.findByUser(orgUser2).orElseGet(() -> {
            OrganizationProfile p = new OrganizationProfile(orgUser2, "Tech For Good Global");
            p.setMission("Harnessing open-source code and tech volunteers to solve digital inequality and build tools for non-profits.");
            p.setDescription("Tech For Good connects software engineers, designers, and data scientists with non-profits needing technology transformation.");
            p.setWebsite("https://techforgood.global");
            p.setContactEmail("info@techforgood.global");
            p.setContactPhone("+1 555-0202");
            p.setLocation("San Francisco, CA");
            p.setCity("San Francisco");
            p.setState("CA");
            p.setVerified(true);
            p.setLogoUrl("https://images.unsplash.com/photo-1531482615713-2afd69097998?w=150&auto=format&fit=crop&q=80");
            return organizationProfileRepository.save(p);
        });

        User orgUser3 = createOrGetUser("communitycare@ngo.org", "Org@123", "Elena Ramos", "+1 555-0203", Role.ROLE_ORGANIZER);
        OrganizationProfile org3 = organizationProfileRepository.findByUser(orgUser3).orElseGet(() -> {
            OrganizationProfile p = new OrganizationProfile(orgUser3, "Hope Community Outreach");
            p.setMission("Delivering compassionate emergency nutrition, clinic care, and family stabilization programs to high-need communities.");
            p.setDescription("Hope Community operates weekly food pantry distribution, mobile health checkups, and youth educational enrichment programs.");
            p.setWebsite("https://hopecommunitycare.org");
            p.setContactEmail("hello@hopecommunitycare.org");
            p.setContactPhone("+1 555-0203");
            p.setLocation("Austin, TX");
            p.setCity("Austin");
            p.setState("TX");
            p.setVerified(true);
            p.setLogoUrl("https://images.unsplash.com/photo-1593113598332-cd288d649433?w=150&auto=format&fit=crop&q=80");
            return organizationProfileRepository.save(p);
        });

        // 5. Seed Volunteers
        User volUser1 = createOrGetUser("alex@volunteer.org", "Volunteer@123", "Alex Rivera", "+1 555-0301", Role.ROLE_VOLUNTEER);
        VolunteerProfile vol1 = volunteerProfileRepository.findByUser(volUser1).orElseGet(() -> {
            VolunteerProfile p = new VolunteerProfile(volUser1);
            p.setHeadline("Full-Stack Developer passionate about digital equity & STEM education");
            p.setBio("Senior frontend engineer with 5+ years of experience in React and JavaScript. Eager to contribute code to open civic tech projects and mentor underrepresented youth in programming.");
            p.setLocation("San Francisco, CA");
            p.setCity("San Francisco");
            p.setState("CA");
            p.setAvailability("WEEKENDS");
            p.setHoursContributed(48);
            p.setSkills(new HashSet<>(Arrays.asList(skillMap.get("React"), skillMap.get("WebDev"), skillMap.get("GraphicDesign"), skillMap.get("ProjectManagement"))));
            p.setInterests(new HashSet<>(Arrays.asList(catMap.get("Tech"), catMap.get("Education"))));
            return volunteerProfileRepository.save(p);
        });

        User volUser2 = createOrGetUser("priya@volunteer.org", "Volunteer@123", "Priya Sharma", "+1 555-0302", Role.ROLE_VOLUNTEER);
        VolunteerProfile vol2 = volunteerProfileRepository.findByUser(volUser2).orElseGet(() -> {
            VolunteerProfile p = new VolunteerProfile(volUser2);
            p.setHeadline("Certified Nurse & Emergency Healthcare Volunteer");
            p.setBio("Registered Nurse passionate about preventative public health, free medical clinics, and rapid disaster preparedness response.");
            p.setLocation("Austin, TX");
            p.setCity("Austin");
            p.setState("TX");
            p.setAvailability("FLEXIBLE");
            p.setHoursContributed(76);
            p.setSkills(new HashSet<>(Arrays.asList(skillMap.get("FirstAid"), skillMap.get("MedicalSupport"), skillMap.get("PublicSpeaking"), skillMap.get("EventCoordination"))));
            p.setInterests(new HashSet<>(Arrays.asList(catMap.get("Health"), catMap.get("Crisis"))));
            return volunteerProfileRepository.save(p);
        });

        User volUser3 = createOrGetUser("marcus@volunteer.org", "Volunteer@123", "Marcus Chen", "+1 555-0303", Role.ROLE_VOLUNTEER);
        VolunteerProfile vol3 = volunteerProfileRepository.findByUser(volUser3).orElseGet(() -> {
            VolunteerProfile p = new VolunteerProfile(volUser3);
            p.setHeadline("High School Math Educator & Conservation Advocate");
            p.setBio("Bilingual STEM educator dedicated to helping students develop a love for mathematics, while spending weekends participating in forest restoration and clean water initiatives.");
            p.setLocation("Seattle, WA");
            p.setCity("Seattle");
            p.setState("WA");
            p.setAvailability("WEEKDAYS");
            p.setHoursContributed(34);
            p.setSkills(new HashSet<>(Arrays.asList(skillMap.get("Teaching"), skillMap.get("Translation"), skillMap.get("EnvironmentalCleanup"), skillMap.get("WildlifeCare"))));
            p.setInterests(new HashSet<>(Arrays.asList(catMap.get("Education"), catMap.get("Environment"))));
            return volunteerProfileRepository.save(p);
        });

        // 6. Seed Opportunities
        Opportunity opp1 = saveOpportunity(
                org2,
                "Web Portal Overhaul for Rural Community Clinics",
                "Join Tech For Good in modernizing web portals for low-cost community health clinics. You will collaborate with our engineering team to build accessible patient registration pages and intake forms using React.",
                catMap.get("Tech"),
                "San Francisco, CA", "San Francisco", "CA", true,
                new HashSet<>(Arrays.asList(skillMap.get("React"), skillMap.get("WebDev"), skillMap.get("GraphicDesign"))),
                1, LocalDate.now().plusDays(5), LocalDate.now().plusMonths(2), 5, 2, "PUBLISHED", "HIGH"
        );

        Opportunity opp2 = saveOpportunity(
                org1,
                "Pacific Northwest Urban Reforestation & River Restoration",
                "Spend meaningful Saturdays planting indigenous evergreen saplings and cleaning riparian zones along the Cedar River watershed. Tools, gloves, hydration, and guidance provided by forestry specialists.",
                catMap.get("Environment"),
                "Seattle, WA", "Seattle", "WA", false,
                new HashSet<>(Arrays.asList(skillMap.get("EnvironmentalCleanup"), skillMap.get("ProjectManagement"))),
                0, LocalDate.now().plusDays(10), LocalDate.now().plusMonths(1), 20, 5, "PUBLISHED", "MEDIUM"
        );

        Opportunity opp3 = saveOpportunity(
                org3,
                "Mobile Health Screening and Triage Volunteer",
                "Hope Community Outreach is hosting free preventative health fairs across East Austin. We need medical professionals and certified volunteers to assist with blood pressure screenings, patient registration, and health guidance.",
                catMap.get("Health"),
                "Austin, TX", "Austin", "TX", false,
                new HashSet<>(Arrays.asList(skillMap.get("FirstAid"), skillMap.get("MedicalSupport"), skillMap.get("EventCoordination"))),
                1, LocalDate.now().plusDays(7), LocalDate.now().plusMonths(1), 8, 3, "PUBLISHED", "URGENT"
        );

        Opportunity opp4 = saveOpportunity(
                org3,
                "Weekend Food Bank Logistics & Emergency Relief Packing",
                "Help package and distribute emergency grocery hampers and fresh produce to over 600 low-income households every Saturday morning. Volunteers coordinate packing lines and vehicle loading.",
                catMap.get("Crisis"),
                "Austin, TX", "Austin", "TX", false,
                new HashSet<>(Arrays.asList(skillMap.get("FoodDistribution"), skillMap.get("EventCoordination"))),
                0, LocalDate.now().plusDays(3), LocalDate.now().plusMonths(3), 15, 6, "PUBLISHED", "URGENT"
        );

        Opportunity opp5 = saveOpportunity(
                org2,
                "Virtual STEM & Coding Mentor for Underserved Youth",
                "Lead weekly 1-hour interactive virtual coding labs for middle and high school students discovering computer science. Teach basics of web pages, algorithmic logic, and creative problem solving.",
                catMap.get("Education"),
                "Remote, Everywhere", "Remote", "US", true,
                new HashSet<>(Arrays.asList(skillMap.get("Teaching"), skillMap.get("WebDev"), skillMap.get("PublicSpeaking"))),
                1, LocalDate.now().plusDays(14), LocalDate.now().plusMonths(4), 10, 3, "PUBLISHED", "HIGH"
        );

        Opportunity opp6 = saveOpportunity(
                org1,
                "Wildlife Rehabilitation & Bird Sanctuary Habitat Maintenance",
                "Assist our wildlife care team with seasonal nesting box installations, habitat cleaning, and sanctuary trail upkeep. Great for volunteers passionate about avian conservation.",
                catMap.get("Environment"),
                "Seattle, WA", "Seattle", "WA", false,
                new HashSet<>(Arrays.asList(skillMap.get("WildlifeCare"), skillMap.get("EnvironmentalCleanup"))),
                0, LocalDate.now().plusDays(12), LocalDate.now().plusMonths(2), 6, 1, "PUBLISHED", "LOW"
        );

        // 7. Seed Initial Applications
        createApplicationIfAbsent(opp1, volUser1, "I have 5 years of React experience and built multiple responsive accessible web apps. Excited to help clinics modernize their systems!", "Available Saturdays and Sundays 10am-4pm", "ACCEPTED");
        createApplicationIfAbsent(opp5, volUser1, "Passionate about empowering the next generation of engineers. I regularly conduct tech workshops.", "Weekends flexible schedule", "PENDING");
        createApplicationIfAbsent(opp3, volUser2, "As an RN with 6 years in emergency medicine and triage, I am eager to provide hands-on health screenings.", "Available flexible weekday evenings and weekends", "ACCEPTED");
        createApplicationIfAbsent(opp4, volUser2, "Ready to help with food box packing and distribution logistics.", "Available Saturday mornings", "PENDING");
        createApplicationIfAbsent(opp2, volUser3, "Love hands-on outdoor conservation work and have led student groups in tree planting.", "Available weekends and weekday afternoons", "ACCEPTED");
        createApplicationIfAbsent(opp6, volUser3, "Dedicated bird watcher and environmental educator. Excited to assist with sanctuary upkeep.", "Available Fridays", "PENDING");
    }

    private Category saveCategory(String name, String desc, String icon) {
        return categoryRepository.findByNameIgnoreCase(name)
                .orElseGet(() -> categoryRepository.save(new Category(name, desc, icon)));
    }

    private Skill saveSkill(String name, String cat) {
        return skillRepository.findByNameIgnoreCase(name)
                .orElseGet(() -> skillRepository.save(new Skill(name, cat)));
    }

    private User createOrGetUser(String email, String rawPass, String fullName, String phone, Role role) {
        return userRepository.findByEmail(email).orElseGet(() -> {
            User u = new User(email, passwordEncoder.encode(rawPass), fullName, phone, role);
            return userRepository.save(u);
        });
    }

    private Opportunity saveOpportunity(OrganizationProfile org, String title, String desc, Category cat,
                                        String loc, String city, String state, boolean remote,
                                        Set<Skill> skills, int minExp, LocalDate start, LocalDate end,
                                        int needed, int accepted, String status, String urgency) {
        Opportunity opp = new Opportunity();
        opp.setOrganization(org);
        opp.setTitle(title);
        opp.setDescription(desc);
        opp.setCategory(cat);
        opp.setLocation(loc);
        opp.setCity(city);
        opp.setState(state);
        opp.setRemote(remote);
        opp.setRequiredSkills(skills);
        opp.setMinExperienceYears(minExp);
        opp.setStartDate(start);
        opp.setEndDate(end);
        opp.setVolunteersNeeded(needed);
        opp.setVolunteersAcceptedCount(accepted);
        opp.setStatus(status);
        opp.setUrgency(urgency);
        return opportunityRepository.save(opp);
    }

    private void createApplicationIfAbsent(Opportunity opp, User volunteer, String cover, String avail, String status) {
        if (!applicationRepository.existsByOpportunityAndVolunteer(opp, volunteer)) {
            VolunteerProfile vp = volunteerProfileRepository.findByUser(volunteer).orElse(null);
            double score = (vp != null) ? matchingService.calculateMatch(vp, opp).getMatchPercentage() : 75.0;
            Application app = new Application(opp, volunteer, cover, avail, score);
            app.setStatus(status);
            if ("ACCEPTED".equals(status)) {
                app.setReviewedAt(LocalDateTime.now().minusDays(1));
                app.setReviewNotes("Outstanding profile and verified background skills. Excited to have you on our team!");
            }
            applicationRepository.save(app);
        }
    }
}
