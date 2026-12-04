import { Employee } from "./demo5-employee.ts";

Employee.companyName="Deloitte";

let emp1:Employee=new Employee();
let emp2:Employee=new Employee();
let emp3:Employee=new Employee();

emp1.empId=101;
emp1.empName="Jack";
emp1.empSalary=9000;

emp2.empId=102;
emp2.empName="Saul";
emp2.empSalary=8000;


emp2.displayEmployeeDetail();
emp1.displayEmployeeDetail();
emp3.displayEmployeeDetail();

let name:string=Employee.getAuthorName();
console.log(name);


let emp4:Employee=Employee.getEmployeeInstance();
emp4.displayEmployeeDetail();

Employee.printEmployeeDetail(emp4);