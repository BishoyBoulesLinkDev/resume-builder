package com.resume.app.service;

import com.resume.app.model.Resume;
import com.resume.app.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    public List<Resume> getAllResumes() {
        return resumeRepository.findAll();
    }

    public Resume getResumeById(Long id) {
        return resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found with id: " + id));
    }

    public Resume createResume(Resume resume) {
        return resumeRepository.save(resume);
    }

    public Resume updateResume(Long id, Resume resumeData) {
        Resume resume = getResumeById(id);

        resume.setName(resumeData.getName());
        resume.setTitle(resumeData.getTitle());
        resume.setEmail(resumeData.getEmail());
        resume.setPhone(resumeData.getPhone());
        resume.setLocation(resumeData.getLocation());
        resume.setSummary(resumeData.getSummary());
        resume.setColorIdentity(resumeData.getColorIdentity());

        if (resumeData.getPhotoUrl() != null) {
            resume.setPhotoUrl(resumeData.getPhotoUrl());
        }

        resume.getSkills().clear();
        if (resumeData.getSkills() != null) {
            resume.getSkills().addAll(resumeData.getSkills());
        }

        resume.getHobbies().clear();
        if (resumeData.getHobbies() != null) {
            resume.getHobbies().addAll(resumeData.getHobbies());
        }

        return resumeRepository.save(resume);
    }

    public void deleteResume(Long id) {
        resumeRepository.deleteById(id);
    }
}
