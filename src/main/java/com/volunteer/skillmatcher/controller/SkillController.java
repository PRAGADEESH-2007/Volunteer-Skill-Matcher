package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.entity.Skill;
import com.volunteer.skillmatcher.repository.SkillRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class SkillController {

    private final SkillRepository skillRepository;

    public SkillController(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    @GetMapping
    public ResponseEntity<List<Skill>> getAllSkills() {
        return ResponseEntity.ok(skillRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<Skill> createSkill(@RequestBody Skill skill) {
        if (skillRepository.existsByNameIgnoreCase(skill.getName())) {
            return ResponseEntity.ok(skillRepository.findByNameIgnoreCase(skill.getName()).orElse(skill));
        }
        return ResponseEntity.ok(skillRepository.save(skill));
    }
}
