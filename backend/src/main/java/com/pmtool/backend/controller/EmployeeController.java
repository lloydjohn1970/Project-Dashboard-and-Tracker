package com.pmtool.backend.controller;

import com.pmtool.backend.DTO.CreateEmployeeDTO;
import com.pmtool.backend.DTO.EmployeeResponseDTO;
import com.pmtool.backend.DTO.UpdateEmployeeDTO;
import com.pmtool.backend.services.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @GetMapping
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<List<EmployeeResponseDTO>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    @PostMapping
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<EmployeeResponseDTO> createEmployee(@RequestBody CreateEmployeeDTO createDto) {
        EmployeeResponseDTO newEmployee = employeeService.createEmployee(createDto);
        return new ResponseEntity<>(newEmployee, HttpStatus.CREATED);
    }

    @DeleteMapping("/{employeeId}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<Void> deleteEmployee(@PathVariable String employeeId) {
        // This call will now work because the method exists in the corrected service
        employeeService.deleteEmployee(employeeId);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{employeeId}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<EmployeeResponseDTO> updateEmployee(@PathVariable String employeeId, @RequestBody UpdateEmployeeDTO updateDto) {
        EmployeeResponseDTO updatedEmployee = employeeService.updateEmployee(employeeId, updateDto);
        return ResponseEntity.ok(updatedEmployee);
    }
}