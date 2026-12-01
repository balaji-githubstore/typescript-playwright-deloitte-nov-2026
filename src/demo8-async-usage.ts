async function getDBConnection(): Promise<string> {

    for (let i = 1; i <= 10; i++) {
        console.log(i);
        //current task wait for 1 sec
        await new Promise(r => setTimeout(r, 1000));
    }
    return "DB Connection Success";
}

//takes 10s to establish DB connection so triggering the method and moving on to next step
let runDBMethod=getDBConnection();
console.log("some other task like updating excel!!!");
console.log("some other task like updating excel!!!");
console.log("some other task like updating excel!!!");
console.log("some other task like updating excel!!!");
console.log("some other task like updating excel!!!");
console.log("some other task like updating excel!!!");

let output:string=await runDBMethod;
console.log(output);




