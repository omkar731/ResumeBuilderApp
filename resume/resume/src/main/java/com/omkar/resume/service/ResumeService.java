package com.omkar.resume.service;

import com.omkar.resume.model.Resume;

import java.util.List;
import java.util.Optional;

public interface ResumeService {

    Resume createResume(Resume resume);

    Optional<Resume> getResumeById(Long id);

    List<Resume> getAllResumes();

    Resume updateResume(Long id, Resume resume);

    void deleteResume(Long id);
}
