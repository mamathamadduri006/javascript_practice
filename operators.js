console.log("91">"950");//here the both are strings  
console.log(9>"100")//one is string and one is number so thestring will convert into numbers and compare one by one
console.log("5"==5&&"5"==5)//after coversion string into number there are eqaul so it will print true
console.log(null==0)//null means absence of a value not a zero
console.log(undefined==null)//
//

let a=5
console.log(a=="5");//true because the number convert into string
//
console.log(0 && "hello");//here 0 is falsy value and hello is the truthy value and we used logical and operato so true and false will get false i.e 0
console.log("world"||0)//world is truthy value and 0 is falsy value it will print true i.e world ,
console.log(null||undefined && "js");//null is falsy value and it will get true and we used and operator so we will get undefined
console.log(" "&& 55 && [] && "done")//empty spaces will assign as truthy value
//
let x=10;
x+=5
x-=3
x*=2
console.log(x)
let p=7
let q=12
let r=5
p=p&r;
q=q|r
r=r^p;
console.log(p,q,r)
//
let a1=4,b="6",c=2;
console.log(a1+b*c)//here first is multiplied with c because as operator preceding * as higher precedence than the +
console.log((a1+b))*c//first brackets evalutes as per operator precedence 
console.log(a1++ + --c + b);//a is post incremented but not stored in the variable so a is 4 and c is pre decremented so it decreasess to 1 and perform operation
