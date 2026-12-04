export function areaOfCircle(radius: number): number {
    return 3.14 * radius * radius;
}

export function areaOfRectangle(length: number, width: number): number {
    return length * width;
}

export function areaOfTriange(base: number, height: number): number {
    return (base * height) / 2;
}

export function areaOfSquare(side: number): number {
    return side * side;
}

export function close(): void {

}

export function add(a:number,b:number,c?:number): number {
    return a+b;
}

export function demoLaunch1(option:{ browserName: string, browserVersion: number } | number): void {
    
}

demoLaunch1(2);
demoLaunch1({browserName:"",browserVersion:100});
demoLaunch1({browserName:"edge",browserVersion:455});


interface browserOptions{
    name:string,
    version:number,
    isMobile?:boolean
}

export function demoLaunch2(option?:browserOptions): void {
    
}

demoLaunch2();
demoLaunch2({name:"chrome",version:45});
demoLaunch2({name:"chrome",version:45,isMobile:true});
