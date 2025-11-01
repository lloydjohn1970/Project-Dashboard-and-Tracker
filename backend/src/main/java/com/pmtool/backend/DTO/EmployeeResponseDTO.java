package com.pmtool.backend.DTO;
import com.pmtool.backend.entity.Employee;
import com.pmtool.backend.enums.Role;
import lombok.Getter;

import java.time.LocalDate;

@Getter
public class EmployeeResponseDTO {
    // All fields from the entity EXCEPT the password
    private String employeeId;
    private String name;
    private String username;
    private Role role;
    private String departmentName;

    private String contactNo;
    private Integer age;
    private LocalDate dateOfBirth;
    private String address;
    private String emailId;

    private String fatherName;
    private String motherName;

    private String aadharNo;
    private String panNo;

    private String bankName;
    private String accountNo;
    private String ifscCode;
    private String branch;

    public EmployeeResponseDTO(Employee employee) {
        this.employeeId = employee.getEmployeeId();
        this.name = employee.getName();
        this.username = employee.getUsername();
        this.role = employee.getRole();
        this.departmentName = employee.getDepartment() != null ? employee.getDepartment().getName() : "N/A";

        // Map all the new fields
    }
}