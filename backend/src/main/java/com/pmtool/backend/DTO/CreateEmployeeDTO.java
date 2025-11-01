package com.pmtool.backend.DTO;


import com.pmtool.backend.enums.Role;

import java.time.LocalDate;

public class CreateEmployeeDTO {
    private String employeeId;
    private String name;
    private String username;
    private String password;
    private String email;
    private Role role;
    private Long departmentId;



    // Family Information
    private String fatherName;
    private String motherName;

    // Document Information
    private String aadharNo;
    private String panNo;

    // Bank Information
    private String bankName;
    private String accountNo;
    private String ifscCode;
    private String branch;

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
}