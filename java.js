// 🔹 1. Functions Basics 

// টাস্ক ১: যোগফল বের করো
function add(a,b){
    return a+b;
}
console.log(add(5,6));
console.log(add(39,435));
console.log(add(10,55));

// gunfoll বের করো
function addgunfull(x,y){
    return x*y;
}
console.log(addgunfull(23,19));
console.log(addgunfull(10,45));
console.log(addgunfull(28,77));

// vagfoll বের করো
function addvagfoll(x,y){
    return x/y;
}
console.log(addvagfoll(50,5));
console.log(addvagfoll(100,2));

// টাস্ক ২: নাম্বার জোড় না বিজোড় চেক করো
function addevenodd(num){
    if(num % 2 === 0){
        return "Even";
    } else{
        return "Odd"
    }
}
console.log(addevenodd(257));
console.log(addevenodd(376));

// টাস্ক ৩: বর্গ বের করো
function squer(num){
    return num *num;
}
console.log(squer(5));
console.log(squer(10));

// টাস্ক ৪: অভিবাদন (Greeting)nএকটা ফাংশন বানাও, যেখানে নাম দিলে সে বলবে "Good Morning [name]"

function value(name){
    return(`"Good Morning" ${name} !`)
}
console.log(value("Siam"));
console.log(value ("Tusher"));

// টাস্ক ৫: অ্যারের যোগফল
function addsum(arr){
    let sum = 0;
    for(let i =0; i < arr.length; i++){
        sum += arr[i]
    }
    return sum;
}
console.log(addsum([1,2,3,4,5,6]));

// ৬: Leap year 
function leapyear(year){
    if(year % 4 === 0 && year % 100 !== 0 || (year % 400 === 0)){
        return "This Is Leap Year"
    }else {
        return "This Is Not Leap Year"
    }
}
console.log(leapyear(2007));
console.log(leapyear(2000));

// 7: global Scope;
let x = 20;
function global(){
    let y = 30;
    console.log(x * y);
}
global();

let name = "Alvi";  // global Scope;
function alvi(){
    console.log(`Jannat ${name} !`);
}
alvi();

let number = 10; // global scope;
function numbercount(){
    for(let i = 1; i <=number; i++){
        console.log(i);
    }
}
numbercount();

//  8: Local Scope;
function addnumber(){
    let {x, y} = {x: 23, y:54}
    console.log(x+y);
}
addnumber();

function showmsg(){  // local scope
    let msg = "Hi Iam Alvi";
    console.log(msg);
}
showmsg();

// Block Scope;
{
    let tusher = 20;
    let alvi = 23;
    console.log(tusher + alvi);
}

{
    let age = 8; //block Scope
let msg;
if(age>=18){
   msg = "You are voter";
   console.log(msg);
}else{
   console.log("You are not voter");
}

}

{
  let outer = "outside"; // block scope
  {
    let inner = "inside";
    console.log(outer + " and " + inner);
  }
}

// 5. Recursive Functions;
function countDown(num) {
  if(num ===1){
    console.log( num)
    console.log('done')
    return
  }

  console.log(num)
  countDown(num-1)
}

countDown(25);

// 6. Callback Functions 
function sayHello() {
  console.log("Hello!");
}

function greet(callback) {
  console.log("Good Morning!");
  callback(); 
}

greet(sayHello);


function processData(data, callback) {  // callback function
  console.log("Processing:", data);
  callback();
}

processData("User Info", function() {
  console.log("Data saved successfully!");
});

function checkamount(amount, callback){
    if(amount > 500 || amount < 100){
        callback(amount);
    }else{
        console.log("I will do something shoping");
    }
}
        function theamount(value){
        console.log("The Amount is", value);
}

checkamount(600, theamount)

 
// ✅ Write a recursive function to reverse a string ;

function reverseString(str) {
  if (str === "") {
    return "";
  } else {
    return reverseString(str.slice(1)) + str[0];
  }
}
console.log(reverseString("Tusher"));

// ✅ Write a function that checks if a number is prime  ;

function checkprime(num){
  if(num <=1){
    return "false"
  }
  else if(num % 2 === 0){
    return"false";
  }
  else if (num % 3 === 0){
    return "false";
  }
  else if(num % 5 === 0){
    return "false"
  }
  else if(num % 7 === 0){
    return "false"
  }else{
    return "Ture"
  }
}
console.log(checkprime(32));
console.log(checkprime(47));






