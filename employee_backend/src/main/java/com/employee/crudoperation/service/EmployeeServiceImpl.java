package com.employee.crudoperation.service;

import com.employee.crudoperation.dto.EmployeeDto;
import com.employee.crudoperation.entity.Employee;
import com.employee.crudoperation.repository.EmployeeRepository;
import com.fasterxml.jackson.databind.util.BeanUtil;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EmployeeServiceImpl implements  EmployeeService{
    @Autowired
    private EmployeeRepository employeeRepository;
    @Override
    public Employee createEmployee(EmployeeDto employeeDto) {
        Employee emp= new Employee();
        BeanUtils.copyProperties(employeeDto, emp);
        return employeeRepository.save(emp);
    }

    @Override
    public List<EmployeeDto> getAllEmployee() {
        List<Employee> listEmployee= employeeRepository.findAll();
        List<EmployeeDto> employees= new ArrayList<>();
        for(Employee employee: listEmployee){
            EmployeeDto emp= new EmployeeDto();
            emp.setId(employee.getId());
            emp.setFirstName(employee.getFirstName());
            emp.setLastName(employee.getLastName());
            emp.setEmailId(employee.getEmailId());
            employees.add(emp);
        }
        return  employees;
    }

    @Override
    public Employee getByEmployeeId( long id) {

        return employeeRepository.findById(id).orElseThrow(()-> new RuntimeException("Id Not Found"));
    }

    @Override
    public Employee updateEmployee(EmployeeDto employeeDto, long id) {
        Employee emp=employeeRepository.findById(id).orElseThrow(()-> new RuntimeException("Id Not Found"));
        emp.setId(employeeDto.getId());
        emp.setFirstName(employeeDto.getFirstName());
        emp.setLastName(employeeDto.getLastName());
        emp.setEmailId(employeeDto.getEmailId());
        employeeRepository.save(emp);
        return emp;
    }

    @Override
    public boolean deleteEmployee(long id) {
        employeeRepository.deleteById(id);
        return true;
    }
}
