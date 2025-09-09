package com.employee.crudoperation.controller;

import com.employee.crudoperation.dto.EmployeeDto;
import com.employee.crudoperation.entity.Employee;
import com.employee.crudoperation.service.EmployeeServiceImpl;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employee")
@CrossOrigin(origins = "*")
@Slf4j
public class EmployeeController {

    @Autowired
    private EmployeeServiceImpl employeeService;

    @GetMapping
    public ResponseEntity<List<EmployeeDto>> getAllEmployee(){
        return ResponseEntity.ok(employeeService.getAllEmployee());
    }

    @PostMapping
    public ResponseEntity<Employee> createEmployee(@RequestBody EmployeeDto employeeDto){
        return ResponseEntity.ok(employeeService.createEmployee(employeeDto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(@RequestBody EmployeeDto employeeDto, @PathVariable long id){
        return ResponseEntity.ok(employeeService.updateEmployee(employeeDto, id));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employee> getByEmployeeId(@PathVariable  long id){
        return ResponseEntity.ok(employeeService.getByEmployeeId(id));
    }

//    @DeleteMapping("/{id}")
//    public ResponseEntity<Void> deleteEmployee(@PathVariable  long id){
//        return ResponseEntity.ok(employeeService.deleteEmployee(id);
//    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteEmployee(@PathVariable long id){
        boolean deleted= false;
        deleted=employeeService.deleteEmployee(id);
        Map<String, Boolean> response= new HashMap<>();
        response.put("deleted", deleted);
        return ResponseEntity.ok(response);
    }

}
