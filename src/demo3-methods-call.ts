import { areaOfCircle, areaOfRectangle, areaOfSquare, close } from "./demo2-methods.ts";

// import * as mtd from "./demo2-methods.js"


let result: number =areaOfCircle(10);
console.log(result);

result = areaOfCircle(20);
console.log(result);

result = areaOfCircle(30);
console.log(result);

result = areaOfRectangle(4, 5);
console.log(result);

console.log(areaOfRectangle(9, 8));

result = areaOfCircle(60);
console.log(result);

console.log(areaOfSquare(3));

close();