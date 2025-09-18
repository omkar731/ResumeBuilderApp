package com.omkar.resume.service;

import com.omkar.resume.model.*;
import com.omkar.resume.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ResumeServiceImpl implements ResumeService {

    private final ResumeRepository resumeRepository;

    @Autowired
    public ResumeServiceImpl(ResumeRepository resumeRepository) {
        this.resumeRepository = resumeRepository;
    }

    @Override
    public Resume createResume(Resume resume) {
        setParentForChildren(resume);
        return resumeRepository.save(resume);
    }

    @Override
    public Optional<Resume> getResumeById(Long id) {
        return resumeRepository.findById(id);
    }

    @Override
    public List<Resume> getAllResumes() {
        return resumeRepository.findAll();
    }

    @Override
    public Resume updateResume(Long id, Resume resume) {
        return resumeRepository.findById(id).map(existingResume -> {

            // Update basic fields
            existingResume.setTitle(resume.getTitle());
            existingResume.setFullName(resume.getFullName());
            existingResume.setEmail(resume.getEmail());
            existingResume.setPhone(resume.getPhone());
            existingResume.setSummary(resume.getSummary());

            // Update child entities safely
            updateChildList(existingResume.getExperiences(), resume.getExperiences(), existingResume);
            updateChildList(existingResume.getEducationList(), resume.getEducationList(), existingResume);
            updateChildList(existingResume.getSkills(), resume.getSkills(), existingResume);
            updateChildList(existingResume.getProjects(), resume.getProjects(), existingResume);
            updateChildList(existingResume.getCertifications(), resume.getCertifications(), existingResume);

            return resumeRepository.save(existingResume);

        }).orElseGet(() -> {
            resume.setId(id);
            setParentForChildren(resume);
            return resumeRepository.save(resume);
        });
    }

    @Override
    public void deleteResume(Long id) {
        if (!resumeRepository.existsById(id)) {
            throw new IllegalArgumentException("Resume not found with id: " + id);
        }
        resumeRepository.deleteById(id);
    }

    // ===== Helper Methods =====

    private <T> void updateChildList(List<T> existingList, List<T> newList, Resume parent) {
        existingList.clear();
        if (newList != null) {
            for (T item : newList) {
                if (item instanceof Experience) ((Experience) item).setResume(parent);
                else if (item instanceof Education) ((Education) item).setResume(parent);
                else if (item instanceof Skill) ((Skill) item).setResume(parent);
                else if (item instanceof Project) ((Project) item).setResume(parent);
                else if (item instanceof Certification) ((Certification) item).setResume(parent);

                existingList.add(item);
            }
        }
    }

    private void setParentForChildren(Resume resume) {
        if (resume.getExperiences() != null)
            resume.getExperiences().forEach(exp -> exp.setResume(resume));

        if (resume.getEducationList() != null)
            resume.getEducationList().forEach(edu -> edu.setResume(resume));

        if (resume.getSkills() != null)
            resume.getSkills().forEach(skill -> skill.setResume(resume));

        if (resume.getProjects() != null)
            resume.getProjects().forEach(proj -> proj.setResume(resume));

        if (resume.getCertifications() != null)
            resume.getCertifications().forEach(cert -> cert.setResume(resume));
    }
}
