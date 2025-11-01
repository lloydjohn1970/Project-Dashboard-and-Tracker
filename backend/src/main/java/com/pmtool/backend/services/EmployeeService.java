package com.pmtool.backend.services;

import com.pmtool.backend.DTO.CreateEmployeeDTO;
import com.pmtool.backend.DTO.EmployeeResponseDTO;
import com.pmtool.backend.entity.Department;
import com.pmtool.backend.entity.Employee;
import com.pmtool.backend.repository.DepartmentRepository;
import com.pmtool.backend.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.pmtool.backend.DTO.CreateEmployeeDTO; // You will need to update this DTO
import com.pmtool.backend.DTO.UpdateEmployeeDTO; // You will need to create this DTO
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    @Autowired private EmployeeRepository employeeRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Autowired // <-- FIX: You were missing this injection
    private DepartmentRepository departmentRepository;

    @Transactional
    public EmployeeResponseDTO createEmployee(CreateEmployeeDTO dto) {
        if (employeeRepository.findByUsername(dto.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists!");
        }
        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new RuntimeException("Department not found"));

        Employee newEmployee = new Employee();
        newEmployee.setEmployeeId(dto.getEmployeeId());
        newEmployee.setName(dto.getName());
        newEmployee.setUsername(dto.getUsername());
        newEmployee.setPassword(dto.getPassword());
        newEmployee.setRole(dto.getRole());
        newEmployee.setDepartment(department);

        Employee savedEmployee = employeeRepository.save(newEmployee);
        return new EmployeeResponseDTO(savedEmployee);
    }

    // <-- FIX: The duplicate method is now removed. This is the only getAllEmployees() method.
    @Transactional(readOnly = true) // <-- FIX: Correct annotation syntax
    public List<EmployeeResponseDTO> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(EmployeeResponseDTO::new)
                .collect(Collectors.toList());
    }

    // --- We will add the deleteEmployee method here in the next step to fix the controller error ---
    @Transactional
    public void deleteEmployee(String employeeId) {
        if (!employeeRepository.existsById(employeeId)) {
            throw new RuntimeException("Employee not found with id: " + employeeId);
        }
        employeeRepository.deleteById(employeeId);
    }
    @Transactional
    public EmployeeResponseDTO updateEmployee(String employeeId, UpdateEmployeeDTO dto) {
        Employee existingEmployee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new RuntimeException("Department not found"));

        // Update fields from the DTO
        existingEmployee.setName(dto.getName());
        existingEmployee.setDepartment(department);
        existingEmployee.setRole(dto.getRole());

        // You can add more fields to update here as needed

        Employee updatedEmployee = employeeRepository.save(existingEmployee);
        return new EmployeeResponseDTO(updatedEmployee);
    }

}