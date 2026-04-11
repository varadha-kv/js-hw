console.log("Hello World")
let a="Varadha";
console.log(a)
let b=20;
let c=30;
console.log("sum :",b+c)
let d=4;
if(d%2==0){
    console.log("even number")
}
else{
    console.log("odd number")
}
let age=40;
if(age>=18){
    console.log("major")
}
else{
    console.log("minor")
}
let i=1;
for(i=1;i<=10;i++){
    console.log(i)
}
for(let i=1;i<=20;i++){
    if(i%2==0){
        console.log(i)
    }
}
let sum=0;
for(i=1;i<=10;i++){
    sum+=i
}
console.log(sum)
function greet(){
    console.log("Hello")
}
greet()
function add(x,y){
    return x+y;
}
let result=add(5,4);
console.log(result)
let num=7;
function evenodd(num){
    if(num%2==0){
          console.log("even")
    }
    else{
        console.log("odd") 
    }
}
evenodd(9)
let m=53;
let n=58;
if(m<n){
    console.log(n)
}
else{
     console.log(m)
}
const r=8;
 if(r>0){
     console.log("positive")
 }
 else if(r<0){
     console.log("negative")
 }
 else{
     console.log("zero")
 }
 let k=5;
 for(let i=1;i<=10;i++){
     console.log(k+"x"+i+"="+(k*i))
 }

//print large number

 function numb(num1,num2){
    if(num1>num2){
        console.log(num1)
    }
    else{
        console.log(num2)
    }
 }
 numb(8,15) 

 //factorial using function

 function facto(t){
    let m=1
    for(let i=1;i<=t;i++){
        m*=i
    }
    return m
 } 
console.log(facto(8));