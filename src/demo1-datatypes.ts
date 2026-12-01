console.log("hello world");

let a: number = 10; //a is reserved for number
let b: number = 20.2;
let c: boolean = true; //c is reserved for boolean
let d: string = "Balaji Dinakaran";  //d is reserved for string 

a = 90;

console.log(a);
console.log(b);
console.log(c);
console.log(d);

let num1: number = 10;
let num2: number = 20.3;

let result: number = num1 + num2;
console.log(result);
console.log("The output is", result);
console.log("The output is " + result);
console.log(`The output is ${result}`);

let radius: number = 10;
// area of circle - 3.14
// print the result 
result = 3.14 * radius * radius;
console.log(result);

let name: string = "hello";
console.log(name);
console.log(name.length);
console.log(name.toUpperCase());
console.log(name.charAt(1));
console.log(typeof name);

//array
let marks: number[] = [34, 55.5, 66, 88];
console.log(marks);
console.log(marks.length);
console.log(marks[0]);

console.log(typeof marks);


// create a array and store - red, green, yellow
let colors: string[] = ["red", "green", "yellow"];

console.log(colors, colors.length);
console.log(colors[0]?.length);

//object type
let browserDetail: { browserName: string, browserVersion: number, isMobile: boolean }

browserDetail = { browserName: "chrome", browserVersion: 101.2, isMobile: true };
console.log(browserDetail);

console.log(browserDetail.browserName);
console.log(browserDetail.browserVersion);
console.log(browserDetail.isMobile);

let browserDetail1: { browserName: string, browserVersion: number, isMobile: boolean } = { browserName: "chrome", browserVersion: 101.2, isMobile: true };
console.log(browserDetail1.browserName);

// create a object type with property empId, empName, empSalary
let employeeDetail: { empId: number, empName: string, empSalary: number } = { empId: 101, empName: "jack", empSalary: 9000 };
console.log(employeeDetail.empId);

// union 
let policyNumber: string | number
policyNumber = 877878;
policyNumber = "j338838";

//any - can store any datatype into it. // not recommended - use unknown instead of any. 
let z: any = 10
z = "fs";
z = true;
// z="king";

// console.log(z.toUpperCase());


//unknown - before using unknown datatype, we need to check the type. 
let x: unknown = 10
x = "fs";
x = true;
x="king";
x=12;

if (typeof x === "string") {
    console.log(x.toUpperCase());
}
else if (typeof x === "number") {
    console.log(x+x);
}



//tuple
//fixed number of elements
//each position specific type 
//order must be followed
let data:[number,string];
data=[101,"jack"];
console.log(data[1]);

