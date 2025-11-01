package com.pmtool.backend.services;

import com.pmtool.backend.DTO.ProjectDTO;
import com.pmtool.backend.DTO.ProjectResponseDTO;
import com.pmtool.backend.entity.Project;
import com.pmtool.backend.repository.DisciplineRepository;
import com.pmtool.backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.pmtool.backend.entity.Discipline;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private DisciplineRepository disciplineRepository;


    // Helper method to convert an entity to a simple DTO
    private ProjectDTO convertToDTO(Project project) {
        return new ProjectDTO(project.getId(), project.getName(), project.getClientName());
    }

    @Transactional(readOnly = true)
    public List<ProjectDTO> getAllProjects() {
        return projectRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }


    @Transactional
    public ProjectDTO createProject(ProjectDTO projectDTO) {
        Project project = new Project();
        project.setName(projectDTO.getName());
        project.setClientName(projectDTO.getClientName());
        Project savedProject = projectRepository.save(project); // Save project first to get an ID

        // Now, associate the disciplines
        if (projectDTO.getDisciplineIds() != null && !projectDTO.getDisciplineIds().isEmpty()) {
            List<Discipline> disciplinesToUpdate = disciplineRepository.findAllById(projectDTO.getDisciplineIds());
            for (Discipline discipline : disciplinesToUpdate) {
                discipline.setProject(savedProject); // Link each discipline to the new project
            }
            disciplineRepository.saveAll(disciplinesToUpdate);
        }

        return new ProjectDTO(savedProject.getId(), savedProject.getName(), savedProject.getClientName());
    }

    @Transactional
    public ProjectDTO updateProject(Long id, ProjectDTO projectDTO) {
        Project existingProject = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        existingProject.setName(projectDTO.getName());
        existingProject.setClientName(projectDTO.getClientName());
        Project updatedProject = projectRepository.save(existingProject);

        // Handle discipline updates (this is a more complex operation,
        // often involving clearing old associations and setting new ones)
        // For now, we will focus on the create logic.

        return new ProjectDTO(updatedProject.getId(), updatedProject.getName(), updatedProject.getClientName());
    }

    @Transactional
    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new RuntimeException("Project not found with id: " + id);
        }
        projectRepository.deleteById(id);
    }

    /**
     * This is the special method that fetches projects along with their consumed hours.
     * It's used by the admin's main project table.
     */
    @Transactional(readOnly = true)
    public List<ProjectResponseDTO> getAllProjectsWithHours() {
        return projectRepository.findAllWithHoursConsumed();
    }

} // <-- The closing brace for the class now correctly goes at the end of the file.