function employee_salary(fixedsalary,bonus,shiftallowance){
return fixedsalary+bonus+shiftallowance;
}
console.log(`Total Salary: ${employee_salary(40000,5000,3000)}`);