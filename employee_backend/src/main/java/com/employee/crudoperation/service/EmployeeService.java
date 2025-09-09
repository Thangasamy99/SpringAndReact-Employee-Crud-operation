package com.employee.crudoperation.service;

import com.employee.crudoperation.dto.EmployeeDto;
import com.employee.crudoperation.entity.Employee;

import java.util.List;

public interface EmployeeService {

    Employee createEmployee(EmployeeDto employeeDto);

    List<EmployeeDto> getAllEmployee();

    Employee getByEmployeeId( long id);

    Employee updateEmployee(EmployeeDto employeeDto , long id);

    boolean deleteEmployee(long id);

}
