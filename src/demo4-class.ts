class Demo4Var {
    //static variable or class variable 
    public static aS: number = 10;
    public static bS: number = 20;

    //non-static variable or instance variable 
    public aNS: number = 10;
    public bNS: number = 20;
}

console.log(Demo4Var.aS);
Demo4Var.aS = 1000;
console.log(Demo4Var.aS);
console.log(Demo4Var.bS);

let obj1:Demo4Var = new Demo4Var();
let obj2:Demo4Var = new Demo4Var();

console.log(obj1.aNS);
obj1.aNS = 5000;

console.log(obj1.aNS);
console.log(obj1.bNS);
console.log(obj2.aNS);
console.log(obj2.bNS);

