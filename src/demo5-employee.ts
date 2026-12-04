// user defined datatype or template
export class Employee {
    public empId?: number;
    public empName?: string;
    public empSalary?: number;
    public static companyName?: string;

    //non-static method
    public displayEmployeeDetail(): void {
        console.log(this.empId);
        console.log(this.empName);
        console.log(this.empSalary);
        console.log(Employee.companyName);
        console.log("-------------------------")
    }

    //static method 
    public static getAuthorName(): string {
        return "Balaji Dinakaran";
    }

    public static getEmployeeInstance(): Employee {
        const emp = new Employee();
        emp.empId=0;
        return emp;
    }

    public static printEmployeeDetail(emp:Employee):void{
        console.log(emp.empId);
        console.log(emp.empName);
    }
}



export class Student{
    public id?:number;
    public name?:string;
    public percentage?:number;

    public static getStudentInstance():Student{
       const s=new Student();
       return s;
    }
}