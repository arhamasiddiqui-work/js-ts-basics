// Objects
// const currEmployee = {
//   calcTax() {
//     console.log("tax rate is 10%");
//   },
// };

const { resolve } = "node:dns";

// const newEmployee = {
//   salary: 50000,
//   calcTax() {
//     console.log("tax rate is 20%");
//   },
// };
// .__proto__ is a special property, its a reference of object for e.g we have made an currEmployee name obj and we want to add newEmployee object to it, so we can access it directly through currEmployee.
// If object and prototype have same method/function,obj method will be used in this currEmployee is obj.

// newEmployee.__proto__ = currEmployee;

// Classes: same template pr multiple objects
// class ToyotaCar {
//     constructor(brand,mileage) {
//     console.log("creating new object");
//     this.brand = brand;
//     this.milage= mileage;
//   }
//   start() {
//     console.log("start");
//   }
//   stop() {
//     console.log("stop");
//   }
// }
// to create a new object in class
// let fortuner = new ToyotaCar('fortuner',10);
// let Corolla = new ToyotaCar('Corolla');

// Inheritance: agr child aur parent ka same method h tou child methos use hoga its also called method overriding
// class Parent {
//     hello() {
//         console.log('hello');
//     }
// }
// class Child extends Parent{}
// let obj=new Child();

// class Person {
//     constructor(name){
//         this.name=name;
//     }
//     eat(){
//     console.log('eat');
//     }

//    }
// class Engineer extends Person{
//   constructor(name){
//     super(name);
//   }
//     work(){
//       super.eat();
//     console.log('solve problems and build smth')
//     }
// }
// let engObj=new Engineer('Arhama');
/*practice Q
let Data = "secret info";

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  viewData() {
    console.log("WebData");
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email);
  }
  editData() {
    Data = "some new value";
  }
}

let student1 = new User("Arhama", "abc@gmail.com");
let student2 = new User("Ayesha", "abc@gmail.com");
let teacher1 = new User("Zainab", "Madam@gmail.com");
let admin = new Admin("Admin", "Admin@gmail.com");*/
/*Error Handling

let a = 5;
let b = 10;
console.log("a=", a);
console.log("b=", b);
console.log(a + b);

try {
  console.log(a + c); //error
} catch (err) {
  console.log(err);
}

console.log(a + b);
console.log(a + b); */
/* Sync in Js
// Synchronous (sequence m instructions run hona & each instruction wait for previous one to execute )
//  console.log('1');
//  console.log('2');
//  console.log('3');
// Asynchronous (sequence m instruction run hona & agr beech m kuch instruction delay hojaye tou agey waley wait nhi krti previous ko execute hone keliye & output m ata h delay instruction)
//  console.log('1');
//  console.log('2');
//  setTimeout(()=>
//  {console.log('Waiting');},2000) //timeout; 2s=2000ms
//  console.log('3'); */


// New topic

// AsyncAwait->Promises->Callback (from best -> worst)

/* callback (argument pass krna dosre function ko)
// const hello=()=>{
//   console.log('hello');
// };
// setTimeout(hello,3000);

//callback Hell (nesting: aik cheez ke andar dosri cheez ko likhna for e.g if ke andar aikaur if, for loop ke andar aikaur for.Callback ko nested form m use krte h tou usse callbackhell kehte hai and its difficult to understand & manage tabhi promises r use)

// function getData(data, nextData) {
//   setTimeout(() => {
//     console.log("data", data);
//     if (nextData) {
//       nextData();
//     }
//   }, 2000);
// }

// getData(1, () => {
//   getData(2, () => {
//     getData(3, () => {
//       getData(4);
//     });
//   });
// });*/

/* Promises: jo kaam hum kar rhe hai wo eventually hoga tou wo resolve/success hoga ya reject/cancel hoga and they r a solution for callbackkhell and 3 states hoti h pending,fulfilled(resolved),rejected

//then(resolve),  catch(error)
//  let promise=getPromise();
//  promise.then((result)=>{
//   console.log('promise fulfilled',result)
//  });

// promise.catch((error)=>{
//   console.log('promise failed',error)
// });*/

/* promise chaining(aik then ke andar aik aur then)

function getData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", data);
      resolve("success");
    }, 2000);
  });
}

getData(1)
  .then((res) => {
    return getData(2);
  })
  .then((res) => {
    return getData(3);
  })
  .then((res) => {
    console.log(res);
  });*/

/*Async-Await (async returns promise ,await promise ka wait krta hai aur pause krta h execution async function ka)


function getData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", data);
      resolve("success");
    }, 2000);
  });
}

async function getAllData () {
  console.log("getting data1....");
  await getData(1);
  console.log("getting data2....");
  await getData(2);
  console.log("getting data3....");
  await getData(3);
};
                       (OR)

   IIFE (immediately invoked function as soon its defined and used 1 time, we dont have to call) (2 parts ()=>() )

(async function () {
  console.log("getting data1....");
  await getData(1);
  console.log("getting data2....");
  await getData(2);
  console.log("getting data3....");
  await getData(3);
})();  */




