let a=3
let b=2
let c=6
if(b>a)
{
    console.log("b is greater" )
}
 else if (c>a)
 {
    console.log("c is greater")
 }
 else 
 {
    console.log("b is greater")
 }
 let x=6
let y=2
let z=3
 if(x>y&&x>z)
    console.log("x is greater")
//2 
let y1=2023
if(y1%4==0)
    console.log("its a leap year")
else
    console.log("its is not a leap year")

let y2=1600
if(y2%400==0||(y2%4==0&&y2%100!=0))
    console.log("its a leap year")
else
    console.log("its is not a leap year")
//3
let m=51
if(m==0||m%2==0)
   console.log("its even")
else
    console.log("its odd")
    //4
    let p="A"
    if((p>="A"&& p<="Z")||(p>="a"&& p<="z"))
console.log("its a alphabet")
    else if (p>="0"&& p<="9")
console.log("its digit")
else
    console.log("its a special character")
//5
let angle1=60
let angle2=60
let angle3=60
if ((angle1+angle2+angle3)==180)
    console.log("its a valid triangle")
else
    console.log("its not a triangle")