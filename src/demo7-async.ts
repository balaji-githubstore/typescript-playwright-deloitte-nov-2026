export async function getHello(): Promise<string> {
    return "hello";
}


let output:string=await getHello();
console.log(output);