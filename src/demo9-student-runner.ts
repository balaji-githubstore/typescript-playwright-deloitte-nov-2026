import { Student } from "./demo5-employee.ts";


let stu1:Student=Student.getStudentInstance();
let stu2:Student=Student.getStudentInstance();
let stu3=new Student();

stu1.id=101;
stu1.name="kevin";
stu1.percentage=90;