// let age=17;
// gender="male";
// if statement
// if(age>=18){
//     console.log("eligible to vote");
//  }

// else if or if else statement
// if(age>=18){
//   console.log("eligible to vote");
// }else{
//    console.log("not eligible to vote");
// }

// nested if statements
// if(age>=18){
//     if(gender=='male'){
//         console.log('enter into Q 1');
//     }
//     else{
//         console.log('enter into Q 2');
//     }
// }
//     else{
//         console.log("not eligible to vote");
//     }


//else if ladder

// 

//switch case...!!!
let choice = prompt("enter the choice \n1.Kids wear" + "\n2.Mens Wear  \n3.Womensa Wear  \n4.Sports Wear" );

let key = parseInt(choice); //converts string to integer
console.log(choice, typeof choice);
console.log(key, typeof key);
switch(key) {
    case 1: console.log('kids wear......!!!'); break;
    case 2: console.log('mens wear......!!!'); break;
    case 3: console.log('womens wear......!!!'); break;
    case 4: console.log('sports wear......!!!'); break;
    // default: console.log('invalid choice......!!!'); break;    //break is used to break the statement , default if optional
}
