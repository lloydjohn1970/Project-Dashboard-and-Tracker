package com.pmtool.backend.repository;

import com.pmtool.backend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee,String>{
    Optional <Employee> findByUsername(String username);
    Optional <Employee> findByEmployeeId(String id);
    boolean existsByUsername(String username);
    boolean existsByEmployeeId(String employeeId);



}
