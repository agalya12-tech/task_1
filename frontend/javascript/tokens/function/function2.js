//-------function declaration or named function or general function


operation1(); // function declaration can be hosted
function operation1(){
    console.log("Operation1 - function declaration or named function or general function")
}
operation1();

// ------------function expression or anonymous function

let operation2=function(){
console.log("operation 2 - function expression or anonymous function");
}
operation2();

//----------- arrow function or anonymous funtion

let operation3=()=>{
    console.log("Operatio3- arrow function or anonymous funtion")
}
operation3();

//------IIFE----- Immedaitely invoked function expression
(function operation4(){
    console.log("operation4 --IIFE---Immedaitely invoked function expression")
})  ();


//------call back function-----

let userName="admin";
let password="admin@123";


function authenticate(para1,para2,para3,para4){
    if(para1=='admin' && para2=='admin@123'){
        para3();
    }else{
        para4();
    }
}

function isSuccess(){
    console.log('authentication is successfull');
    console.log('forwording to home page \n1. dashboard  \n2. profile  \n3. settings')
}

function isFailure(){
    console.log('authentication is failed .enter correct credentails ');
}

authenticate(userName, password, isSuccess, isFailure);


// -----higher order functions------

function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

function mul(a,b){
    return a*b;
}

function div(a,b){
    return a/b;
}

function operations(num1,num2, task){
    return task(num1, num2);
}
  let sum=operations(10, 20,add);
  console.log(sum);

  let minus=operations(10, 20,sub);
  console.log(minus);

  let multiplication=operations(10, 20,mul);
  console.log(multiplication);

  let div=operations(10, 20,div);
  console.log(div);

  //constructor function
  
  function Person(name,age,phone){
    
  }
