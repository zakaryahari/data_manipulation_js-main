import { employees } from './dataset.js';

function getFirstEmployeeFirstName(employees) {
    console.log(`EX1 : ${employees[0].firstName}`);
}

function getLastEmployeeLastName(employees) {
    const length_val = employees.length;
    console.log(`EX2 : ${employees[length_val].lastName}`);
}

function getEmployeeDepartmentById(employees,ID) {
    ID -=1;
    console.log(`EX3 : ${employees[ID].department}`);
}

function countEmployees(employees) {
    console.log(`EX4 : ${employees.length}`);
    return employees.length;
}

function hasInactiveEmployees(employees) {
    let isActive_val = false ;
    let taile = countEmployees(employees);
    for (let index = 0; index < employees.length; index++) {
        if (employees[index].isActive === false) {
            isActive_val = true ;
        }
    }

    console.log(`EX5 : ${isActive_val}`);
}

function calculateAverageAge(employees) {
    let sum = 0;
    let taile = countEmployees(employees);

    for (let index = 0; index < taile; index++) {
        sum += employees[index].age;
    }
    let avg = sum / taile;
    console.log(`EX5 : ${avg}`);
}

function getHighestPaidEmployee(employees) {
    let max = employees[0].salary;
    let employeesobject;

    for (let index = 0; index < employees.length; index++) {
        if (max < employees[index].salary) {
            max = employees[index].salary;
            employeesobject = employees[index];
        }
    }

    console.log(employeesobject);

}

function countEmployeesInDepartment(employees, departmentName) {
    let count = 0;
    let i = 0;

    while (i < employees.length) {
        if (employees[i].department === departmentName) {
            count++;
        }
        i++;
    }

    console.log(`EX8 : ${count}`);
    return count;
}

function getUniqueDepartments(employees) {
    let uniqueDepartments = [];
  
    for (let i = 0; i < employees.length; i++) {
        let currentDepartment = employees[i].department;
        let isUnique = true;
      
        for (let j = 0; j < uniqueDepartments.length; j++) {
            if (uniqueDepartments[j] === currentDepartment) {
                isUnique = false;
                break;
            }
        }
        
        if (isUnique) {
            uniqueDepartments.push(currentDepartment);
        }
    }

    console.log(`EX9 : [${uniqueDepartments.join(', ')}]`);
    return uniqueDepartments;
}

function hasEmployeesWithoutProjects(employees) {
    let hasNoProjects = false;

    for (let i = 0; i < employees.length; i++) {
        
        if (!employees[i].projects || employees[i].projects.length === 0) {
            hasNoProjects = true;
            break;
        }
    }

    console.log(`EX10 : ${hasNoProjects}`);
    return hasNoProjects;
}

// console.log(employees);