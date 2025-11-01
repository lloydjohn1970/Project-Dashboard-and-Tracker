package com.pmtool.backend.DTO;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class EmployeeDTO {

    @NotBlank(message = "EmployeeId is required")
    private String employeeId;

    @Valid
    @NotNull(message = "Department is required")
    private DepartmentDTO department;

    @NotBlank(message = "EmployeeName is required")
    private String employeeName;

    @NotBlank(message = "Role is required")
    private String role;

    // ✅ No-args constructor
    public EmployeeDTO() {
    }

    // ✅ Getters and Setters
    public String getEmployeeId() {
        return employeeId;
    }
    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public DepartmentDTO getDepartment() {   // ✅ Use DepartmentDTO correctly
        return department;
    }
    public void setDepartment(DepartmentDTO department) {
        this.department = department;
    }

    public String getEmployeeName() {
        return employeeName;
    }
    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getRole() {
        return role;
    }
    public void setRole(String role) {
        this.role = role;
    }
}
