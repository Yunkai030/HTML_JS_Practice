console.log("js")

//embed variable by using the `` 
console.log(`${"This is a super logging"}`)
console.error("Error")
console.warn("Warning")



// single comment
/*
multi line comment
hi
*/

// Using the npm init -y can generate a requirement.txt but in json

// const prompt = require("prompt-sync")()

// const v = prompt("Type something")
// console.log(v)

// Data types
// string '' "" ``
// boolean true or false
// number 1    2.0    12.34
// undefined  you don't know yet you are gonna assign for 
// null  you want to sign something as null/empty


//Assign a variable  -> let, var, const
/*
var is changable 
*/
var helloWorld = "Hello"
const x = 6
const y = false

console.log(y+x)
console.log(y)

// ==  loose equal 
// === strict equal 
console.log("2"=== "2")

/*
Logical Operator
&& and 
|| or 
*/
console.log(true && false);
console.log(true || false);
console.log('hello' || true);

/*
Conditionals
if 
else if 
else 
*/
if (true){
    console.log('Hello');
}
else{
    console.log('run');

console.log('');
}

const cond = 2 < 3 ? "Okay cool" : "No"  //If true take the first option, if not take the second option  Templete: (condition ? option 1 : option 2)
console.log(cond);

//Switch statement

const value = 5
switch(value){
    case 3:
        console.log('3 is cool?');
        break;
    case 4:
        console.log('4 is bad');
        break;
    case 5:
        console.log('okay 5 is fine');
        break;
    default:
        console.log('Okay this is the default');
        break;
}

//Array
const arr = [1,2,3,true]
const arr2 = new Array(5)
console.log(arr2);

// do {
//     console.log('hello');
// }
// while (true) {

// }

for (let i = 0; i< 10; i ++){
    console.log('Hello~');
}

// Let's say you want to iterate the arr
const arr3 = [4,5,6]
for (let value of arr3){
    console.log(value);
}

// Let's say i want to know the index as well
for (let [i,value] of arr3.entries()){
    console.log(i, value);
}

const obj = {
    name: "Alive",
    age: 13,
    sayhello: function(){
        return hello
    }
}

console.log(obj.sayhello);
console.log(Object.values(obj));

for (let key in obj){
    console.log(key);
}

const obj2 = {
    hairColor: "black",
    arr: [1,2,3]
}

const obj3 = {...obj2, ...obj}
console.log(obj);

const{hairColor, name} = obj3
console.log(hairColor, name );


// Sets

const myset = new Set();
console.log(myset.add(1))
myset.delete(1)
console.log(myset.has(1))
console.log(myset.size)

myset.clear()
const arr7 = [...myset]
console.log(arr7);

//Map
const mymap = new Map();
const numberMap = new Map([[1, 'one'], [2, 'two']]);

mymap.set(4,"four")
console.log(mymap);
console.log(numberMap);

try{
    riskyFunction()
} catch (error){
    console.log('An error occurred:', error.message);
} finally {
    console.log('This is being cleared');
}

// throw new Error("This is not good")


//Functions 
function greet(name, age){
    console.log("hi " + name + " Your age is " + age);
}

greet("blice",999)

const greet2 = (name) => name + "!"

console.log(greet2("pp"));

const function3 = (variable) => variable + "This is the variable: "



const myPromise = new Promise((resolve, reject) => {
    if(false){
    resolve("good")

}else{
    reject("bad")

}
})


myPromise.then((value) => {
    console.log(value)
}).catch((value) => {
    console.log(value);
}).finally(() => {
    console.log('it was always you');
})

