"use client";

import "@/public/js/basics";

export default function Page() {
  // <1-ARITHMETIC OPERATORS (2 oprand hote h e.g a + b)

  // let a = 5;
  // let b = 2;

  // (+ , - , /, *)

  // console.log("a=", a, "& b=",b);
  // console.log("a + b=" , a+b );
  // console.log("a - b=" , a-b);
  // console.log("a * b=", a * b);
  // console.log("a / b=" , a/b);

  // // modulus %, divide e.g 5 % 4 so answer will be 1
  // console.log("a % b=" , a % b);

  // Exponentiation (power)** for e.g 5^3 means 5*5*5
  // console.log("a ** b", a**b);

  //unary operator:

  // let a = 5;
  // let b = 2;
  // console.log("a=", a, "& b=",b);
  // a++; // a++ or a-- means +1 or -1 (it has 1 oprand only)
  // console.log("a=",a++);

  //2-ASSIGNMENT OPERATOR (=),(+=),(-=),(*=),(%=),(%=),(**=).
  // let a = 5;
  // let b = 2;

  // a += 4; // a= a+4
  // console.log("a=" , a);

  //3-COMPARISON OPERATOR (equal to ==), (not equal to !=),
  // (equal to & datatype  ===), (not equal to &  datatype !==)

  // let a = 5;
  //  let b = 5;
  //  console.log("5==5", a==b);//true

  //  let a = 5;
  //  let b = 5;
  //  console.log("5!=5", a!=b);//false

  // let a = 5;
  //  let b = "5";
  // console.log("a===b", a===b);

  // let a = 5;
  //  let b = "5";
  // console.log("a!==b", a!==b);

  //  let a = 5;
  //  let b = 3;
  //  console.log("5 > 3", a>b);//true

  // let a = 5;
  // let b = 5;
  // console.log("5 <= 5", a<=b);//true

  // 4-LOGICAL OPERATOR (boolean)
  // AND&& (both cond must be same then true will come or else false),
  // OR|| (if one cond is true so it'll be true),
  //  NOT! (if cond is true it will reverse the ans to false and it need one condition only)
  //   let a = 6;
  //   let b = 5;
  // console.log("!(a<b)=", !(a<b));

  // 7 types of data Primitive(fixed// number(24,23,etc), string(""), boolean(true/false), Undefined(by default all var are undefined mean without value), Null(koi object hona chahiye tha par null hota h), (BigInt, Symbol not used).

  //  non-primitive
  //  object= collection of variables
  //  key:value,

  // object ki types (arrays,function )
  //
  /* 2-CONDITIONAL STATEMENTS (IMPLEMENT CONDITION mean condition lagana)*/
  // if:
  //   let age=16;
  //  if(age>18){console.log(" you can vote")};
  //  if(age<18){console.log(" you can't vote")};

  // let mode="dark";
  // let colour;
  // if (mode==="dark"){colour ="black"};
  // if (mode==="light"){colour= "white"};
  // console.log(colour);

  //if-else:

  // let mode = "light";
  // let color;

  // if (mode === "dark")
  //   { color="black"}
  // else {color="white"}

  // console.log(color);

  // let age=16;
  // if (age>18){console.log("vote");}
  // else {console.log("can't vote");}

  //   let num=10;
  // if(num%2===0){console.log( num, "is even");}
  // else {console.log(num,"is odd");}

  // else-if:

  // let age=16;
  //  if(age<18){console.log("adolescent");}
  //  else if (age>60){console.log("senior");}
  //  else {console.log("adult");}

  // let mode="dark";
  // let color;
  // if(mode=== "dark") {color="black";}
  // else if (mode==="blue") {color="blue";}
  // else if (mode==="pink") {color="pink";}
  // else {color="white";}
  // console.log(color);
  /*TERNARY OPERATOR(conditon?true:false) (3 oprand hote h)(simpler if-else )*/
  /*let age=25; 

// let result= age<=16?"adult":"not adult";
// console.log(result);

// practice Q
// let num=prompt("give a multiplier of 5:");
// if (num % 5 ===0){
//   console.log( num, " is A multiple of 5");}
//   else {console.log(num, "is NOT a multiple of 5");}
  
// let score=prompt("Enter your score (0-100):");
// let grade;

// if(score>=90 && score<=100){grade="A";}
// else if(score>=70 && score<=89){grade="B";}
// else if(score>=60 && score <=69){grade="C";}
// else if (score>=50 && score<= 59){grade="D";}
// else if (score>=0 && score<=49){grade="F";}
// console.log("Your grade was :" ,grade ); */
  //3- LOOPS(to write a code again&again) (for,for-of,for-in)
  //for:
  // for (let i=1; i<=5 ; i++) {console.log("i", i);}

  // for of:(string, arrays)
  //  let string ="JavaScript";
  //  let size=0;
  //  for(let val of string ){console.log("val=", val); size++}
  //  console.log("string size=", size)

  // for in;(object,arrays)
  // let student={
  //   name:"Arhama",
  //   age:16,
  //   gpa:4.0,
  //   isPass: true
  // };
  // for(let key in student){console.log("key=",key , "value=",student[key]);}

  // practice Q
  // for(let i=1; i<=100; i++){if(i%2!==0) console.log("i=", i)}

  // let gameNum=90;
  // let userNum=prompt
  // ("guess the game number:");
  // while(userNum != gameNum)
  //   { userNum=prompt("you entered wrong number, guess again:")}console.log("congratulation, you entered the right number");

  // (initial i=1,stopping i<=,updatingi++)

  // let sum=0;
  // let n=100;
  // for (let i=1; i<=n; i++) {sum=sum+i;}
  // console.log("sum=", sum)
  /*4- STRING (str.length , str[position], template literals)(immutable=cant be changed)*/
  // let str="Arhama";

  // console.log(str[])

  // template literals: ``

  //   let obj=
  // {item:"pen",
  //  price:10};
  // let output=`the cost of ${obj.item} is ${obj.price} rupees`;
  // console.log(output);

  // let specialString=`This is a template literal ${1+2+3}`;
  // console.log(specialString);

  // let str="Arhama\nSiddiqui";
  // console.log(str.length);

  // let upperStr="abc";
  // console.log(upperStr.toUpperCase());

  // let lowerStr="Tony";
  // console.log(lowerStr.toLowerCase());

  // let strTrim="    Arhama Siddiqui   ";
  // console.log(strTrim.trim());

  // let strSlice="0123456";
  // console.log(strSlice.slice(1,6));

  // let str1="Arhama";
  // let str2="Siddiqui";
  // console.log("My name is",str1+str2);

  // let str="hello";
  // console.log(str.replace("lo","p"));

  // let str="ILoveJS";
  // console.log(str.charAt(0));

  // practice question:
  // let fullName= prompt("Enter your fullname without spaces:");
  // let userName="@"+fullName+fullName.length;
  //  console.log(userName);
  /*5- Arrays (collection of items,same type of info,single name,special type of obj,mutable=can be changed) */
  // let marks=[97,82,75,64,45];
  // console.log(marks[3]=68);
  // console.log(marks);

  // let heroes=["ironman","thor","spiderman","hulk"];
  // console.log(heroes);
  // for(let i=0; i < heroes.length; i++) {console.log(heroes[i])};

  // let cities=['Karachi','Lahore','Hyderabad','Punjab','Balochistan'];
  // for(let city of cities){console.log(city.toUpperCase())};
  // practice questions:

  // let marks=[85,97,44,37,76,60];
  // let sum=0;
  // for (let val of marks){sum+=val};
  // let avg= sum/marks.length;
  // console.log(`Avg marks of the class= ${avg}`);

  // let items=[250, 645, 300, 900, 50];
  // for(let i=0; i<items.length; i++)
  //   { let offer=items[i]/10;
  //     items[i]-=offer;
  //     console.log(items); }

  //  let foodItems=['potato','apple','litchi','tomato'];
  //   console.log(foodItems.push('chips'));

  // let foodItems=['potato','apple','litchi','tomato'];
  // let marks=[9,10,11,12];
  // console.log (marks,marks.toString());

  // let marvelHeroes=["ironman","thor","spiderman","hulk"];
  // let dcHeroes=['superman','batman'];
  // let OtherHeroes=['etc'];
  // let Heroes=marvelHeroes.concat(dcHeroes,OtherHeroes);
  // console.log(Heroes);

  // let marvelHeroes=["ironman","thor","spiderman","hulk"];
  // marvelHeroes.unshift('superman');
  // console.log(marvelHeroes);

  //  let marvelHeroes=["ironman","thor","spiderman","hulk","Dr.Strange","superman"];
  // console.log(marvelHeroes.slice(1,3));

  //splice:
  // index(0 se lr kr koi bhi no), element del(jo elemnt delete hoga wahi par replace number yega), replace.
  // (with deleting):
  // let arr=[1,2,3,4,5,6,7];
  // arr.splice(2,2,101,102)
  // console.log(arr);

  // withoutdeleting:
  // let arr=[1,2,3,4,5,6,7];
  // {arr.splice(2,0,101)
  // console.log(arr);}

  // let companies=['Bloomberg','Microsoft','Uber','Google','IBM','Netflix'];{
  // companies.push('Amazon');
  // companies.splice(2,1,'InDrive')
  // console.log(companies)};
  /*6- FUNCTIONS(perform a task&can be called/invoked when needed),functionDefinition(parameter){}, functionCall(argument)*/

  // function myFunction(msg) {console.log(msg);} myFunction("I Love JS");

  // document.title = "Tic-Tac-Toe Game";

  // document.body.style.backgroundColor= "#104401";

  //  const food=document.getElementsByClassName('food');
  //  console.log(food);

  // console.log(food[].style.backgroundColor='Blue');
  // function sayMyName(){console.log("Arhama")} sayMyName();

  // function add(a, b) { // parameters
  //   return a + b;      // output
  // }
  // console.log(add(2, 3)); // arguments

  // function sum(x,y) {return x+y} console.log(sum(10,10));

  // Arrowfunction:chotey kaam ke liye use krte h

  // const arrowMul=(x,y) => {return x*y};  console.log(arrowMul(2,5));

  // const add = (a, b) => {
  //   return a + b;
  // };
  // console.log(add(2, 3)); // 5

  // const printHello= ()=>{console.log("Hello")};  printHello();

  // pratice question:
  // const countVow = (str) => {
  //   let count = 0;
  //   for (const char of str) {
  //     if (
  //       char === "a" ||
  //       char === "e" ||
  //       char === "i" ||
  //       char === "o" ||
  //       char === "u"
  //     ) {
  //       count++;
  //     }
  //   }
  //   console.log(count); };

  //  countVow("arhama");

  // forEach loop: higher order function, (callBackFunction), they take function as:  paramter or return output.

  // let arr =[1,2,3,4,5];
  // arr.forEach ((val)=>{console.log(val)});

  // let arr=['Karachi','Lahore','Islamabad'];
  // arr.forEach (
  //   (val,idx,arr)=>{
  //   console.log(val.toUpperCase(), idx, arr)
  // });

  // let num=[20,30,40];
  // num.forEach(
  //   (num)=>
  //     {console.log(num*num);
  //    });

  // let num=[20,30,40];
  // let newArr=
  // num.map(
  //  (val)=>
  // {return val;}
  // );  {console.log(newArr);}

  // let arr =[1,2,3,4,5,6];
  // let oddArr=arr.filter(
  //   (val)=>
  //   {return val % 2 !== 0;}
  // );
  // console.log(oddArr);

  // arr.reduce (1 value output mai ati h input chahey kitne bhi ho)
  // let arr =[1,2,3,4];
  // const output=arr.reduce(
  //   (prev,current)=>{
  //     return prev+current;
  //   });
  // console.log(output);

  //  let arr=[5,6,7,10,10,11];
  //  const output= arr.reduce(
  //   (prevVal,currentVal)=>
  //   {return prevVal < currentVal ? prevVal :currentVal;} /*agr previous value current se bari < hai tou prev return ? krdo nahi tou : current ko return krdo*/
  //  );
  //  console.log(output);

  // let marks=[97,92,45,68,95,77,90,89,40];
  // let output=marks.filter(
  //   (val)=>
  //   {return val >= 90;}
  // );
  // console.log(output);

  // let n=prompt("enter a number under 10:");
  // let arr=[/*1 se le kr n*/];
  // for(let i=1; i<=n; i++){
  //   arr[i-1]=i; /*1(0),2(1),3(2),4(3),and so on.. (index number)*/
  // };
  // console.log(arr);

  // let sum=arr.reduce(
  //  (prevVal,currVal)=>
  //  {return prevVal+currVal}
  // );
  // console.log("sum=",sum);

  // let factorial=arr.reduce(
  //   (prev,curr)=>
  //   {return prev*curr}
  // );
  // console.log("Product=",factorial);
  // console.dir(document.body);
  // console.log(document.body);

  // Nodes in DOM:
  // Element Node=the box (<p>)(</p>)
  // Text Node= what's written inside the box (Hello World)
  // Comment Node= a note that only dev can see (//Single-line comment , /*Multi-line comment*/) & users can't see.

  //  document.title = "My web";

  // DOM Manipulation:
  // querySelector is to select a element

  // const firstElement = document.querySelector("p");
  // console.dir(firstElement);

  // const allElements=document.querySelectorAll("div");
  // console.dir(allElements);

  //  Properties;

  // document.querySelector("p").tagName  /when we want to know the tag type (H1, P, DIV, etc)
  // document.querySelector("button").innerText  /Gives the visible text of tag only (Click me, etc)
  // document.querySelector("h1").innerHTML  / Gives HTML+text inside the tag     for example: <i className= "text-2xl"> Learning properties: </i>
  // document.querySelector("p").textContent  / Gives All text(visible+hidden) for example, DOM: document object model (dynamic changes krna webpage mai)

  // /*Attributes in dom*/

  // getAttribute(attr) / to get attribute value
  // setAttribute(attr,value)/ to  set/change the attribute val

  // insert elements:
  // node.append(element) / adds at end of node(inside)
  // node.prepend(element)/add at start of node(inside)
  //  node.before(element)/add before node(outside)
  //  node.after(element)/add after node(outside)

  // delete element:
  // node.remove()/delete the node

  // const p = document?.querySelector("p");
  // console.log(p)
  //  p?.getAttribute('id');
  // console.log(p?.setAttribute('id','newBox'));
  // const div = document?.querySelectorAll("div");
  // console.log(div);
  // div?.getAttribute('id');
  // console.log(div?.setAttribute('id','newTesting'));
  // let newBtn=document.createElement('button');
  // newBtn.innerText='New Button';
  // console.log(newBtn);
  //  let p=document.querySelector("p");
  // p?.prepend(newBtn);
  //                  (or)
  // document.querySelector('body')?.prepend(newBtn)
  // let button =document.querySelector('button');
  // button?.remove();
  //   practice question:
  //  let btn = document.createElement("button");
  //   btn.innerText = "Click Me";
  //   console.log(btn);
  //   document.querySelector('body')?.prepend(btn);
  // classList:newclasses ko add krne ke liye in js.
  //  let para=document.querySelector('p');
  //  para?.classList.add('newContent')
  //  console.log(para?.classList);

  /*Events: change in state of object / interesting changes 
  kuch kaam krwana jese agr button click kren tou kya show ho
  3 ways to apply in html or js
  for e.g in js:
  by eventlistener;
node.addEventListener(event,callback) here event is function and callback is handler for e.g:

let btn3=document.querySelector('#btn3');

btn3?.addEventListener('click', (event)=>{
  console.log('button3 was clicked - handler1');
  console.log(event);
});

btn3?.addEventListener('click', ()=>{
  console.log('button3 was clicked - handler2');
});

const handler3=()=>{
  console.log('button3 was clicked - handler3')};

  btn3?.addEventListener('click',handler3);
  // for removing event callback should be same
  btn3?.removeEventListener('click',handler3);

practice question:
let toggleMode=document.querySelector('#toggleMode');
let currMode='dark';

toggleMode?.addEventListener('click',()=>{
  if (currMode==='dark') {
    currMode ='light';
    document.querySelector('body').style.backgroundColor='white'
  }
  else{
    currMode='dark';
    document.querySelector('body').style.backgroundColor='black'
  }
  console.log(currMode);
});




in html: 
   <div onMouseOver={()=>{
    console.log('you r inside a div');
  }}> A box </div>
  



types:
mouse event(click,double click,mouseover,etc)              
keyboard event(keypress,keyup,keydown)
form EventSource(submit)
print event and many more  */

  // const resetBtn = document.querySelector("#resetBtn");
  // const newBtn = document.querySelector("#newBtn");
  // const container = document.querySelector("#container");
  // const msg = document.querySelector("#msg");

  // let turnO = true;
  // const [turnO, setTurnO] = useState(true);

  // const winPatterns = [
  //   [0, 1, 2],
  //   [0, 3, 6],
  //   [0, 4, 8],
  //   [1, 4, 7],
  //   [2, 5, 8],
  //   [2, 4, 6],
  //   [3, 4, 5],
  //   [6, 7, 8],
  // ];

  // const resetGame = useCallback(() => {
  //   // turnO = true;
  //   setTurnO(true);
  //   // enableButtons();
  //   // msg.classList.add("hidden");
  //   console.log("asdasd");
  // }, []);

  // buttons.forEach((button) => {
  //   button.addEventListener("click", () => {
  //     console.log("button was clicked");
  //     if (turnO) {
  //       // button.innerText = "O";
  //       button.textContent = "O";
  //       // turnO = false;
  //       setTurnO(false);
  //     } else {
  //       // button.innerText = "X";
  //       button.textContent = "X";
  //       // turnO = true;
  //       setTurnO(true);
  //     }
  //     // button.disabled = true;
  //     button.setAttribute("disable", "true");
  //     checkWinner();
  //   });
  // });
  // const disableButtons = () => {
  //   for (const button of buttons) {
  //     // button.disabled = true;
  //     button.setAttribute("disable", "true");
  //   }
  // };
  // const enableButtons = useCallback(() => {
  //   // for (const button of buttons) {
  //   //   button.setAttribute("disable", "true");
  //   //   // buttons.innerText("");
  //   //   button.textContent = "";
  //   // }
  // }, []);

  // const showWinner = (winner) => {
  //   msg.innerText = `Congratulation, Winner is ${winner}`;
  //   container.classList.remove("hidden");
  //   disableButtons();
  // };

  // const checkWinner = () => {
  //   for (let pattern of winPatterns) {
  //     let pos1Val = buttons[pattern[0]].innerText;
  //     let pos2Val = buttons[pattern[1]].innerText;
  //     let pos3Val = buttons[pattern[2]].innerText;

  //     if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "")
  //       if (pos1Val === pos2Val && pos2Val === pos3Val) {
  //         console.log("Winner", pos1Val);
  //         showWinner(pos1Val);
  //       }
  //   }
  // };

  return (
    <div>
      {/*  tictactoe Game */}
      {/* <div 
      className="flex h-screen flex-wrap items-center justify-center bg-emerald-700">
        <div 
        className="items-center justify-center space-y-20 p-6 text-center">
          <div className="space-y-8">
            <div
              className="hidden max-h-screen flex-col items-center justify-center gap-4"
              id="container"
            >
              <p
                className="text-5xl text-yellow-400 italic"
                id="msg"
              >
                winner
              </p>

              <button
                id="newBtn"
                className="rounded-xl bg-black p-2 text-xl shadow-2xl transition-colors hover:bg-red-700 hover:text-white"
              >
                New Game
              </button>
            </div>
            <div className="max-h-screen">
              <p className="text-3xl font-semibold uppercase">Tic-Tac-Toe</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
              <button className="btn h-[18vmin] w-[18vmin] rounded-2xl bg-white text-6xl text-black shadow-2xl transition-colors hover:bg-gray-200"></button>
            </div>

            <button
              id="resetBtn"
              className="rounded-xl bg-black p-2 text-xl shadow-2xl transition-colors hover:bg-red-700 hover:text-white"
            >
              Reset Game
            </button>
          </div>
        </div> */}

      {/* Rock paper scissor Game */}
      {/* <div className="h-screen space-y-30 bg-teal-700">
        <p className="flex h-18 items-center justify-center bg-blue-900 text-4xl">
          Rock Paper Scissors
        </p>

        <div className="flex justify-center gap-7 p-4">
          <div
            id="rock"
            className="choices h-64 w-64 overflow-hidden rounded-2xl bg-[url('/images/rock-paper-scissors-icon-set-on-white-background-vector.jpg')] hover:cursor-pointer"
          >
            <div className="h-full w-full flex-1 hover:bg-black/10"></div>
          </div>

          <div
            id="paper"
            className="choices h-64 w-64 overflow-hidden rounded-2xl bg-[url('/images/rock-paper-scissors-icon-set-on-white-background-vector.jpg')] bg-center bg-top hover:cursor-pointer"
          >
            <div className="h-full w-full flex-1 hover:bg-black/10"></div>
          </div>

          <div
            id="scissors"
            className="choices w-64 overflow-hidden rounded-2xl bg-[url('/images/rock-paper-scissors-icon-set-on-white-background-vector.jpg')] bg-top-right hover:cursor-pointer"
          >
            <div className="h-full w-full flex-1 hover:bg-black/10"></div>
          </div>
        </div>
        <div
          id="scoreBoard"
          className="m-10 flex items-center justify-center gap-15 text-3xl"
        >
          <div id="score">
            <p
              id="userScore"
              className="text-center text-6xl"
            >
              0
            </p>
            <p>You</p>
          </div>
          <div id="score">
            <p
              id="compScore"
              className="text-center text-6xl"
            >
              0
            </p>
            <p>Comp</p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <p
            className="rounded-2xl bg-indigo-400 p-3 text-2xl"
            id="msg"
          >
            Play your move
          </p>
        </div> </div>  */}

      {/* CURRENCY CONVERTER */}
      {/* <div className="flex h-screen items-center justify-center bg-olive-600">
        <div className="h-130 w-100 rounded-2xl bg-neutral-800 p-6">
          <div className="space-y-13">
            <div>
              <p className="text-2xl">CURRENCY CONVERTER</p>
              <form className="mt-8">
                <p>Enter Amount</p>
                <input
                  className="w-full rounded-lg border p-2"
                  type="text"
                  id="amount"
                />
              </form>
            </div>

            <div
              className="flex items-center justify-between"
              id="dropdown"
            >
              <div>
                <p>FROM</p>
                <div className="flex items-center rounded-xl border border-gray-500">
                  <img
                    src="https://flagsapi.com/US/flat/64.png"
                    alt="https://flagsapi.com/US/flat/64.png"
                    className="w-10"
                  />
                  <select
                    name="from"
                    id="from"
                    className="text-l w-15 rounded-full bg-neutral-800"
                  ></select>
                </div>
              </div>

              <ArrowLeftRight className="mt-4 h-10 w-20" />

              <div>
                <p>TO</p>
                <div className="flex items-center rounded-xl border border-gray-500">
                  <img
                    src="https://flagsapi.com/PK/flat/64.png"
                    alt="https://flagsapi.com/PK/flat/64.png"
                    className="w-10"
                  />

                  <select
                    name="to"
                    id="to"
                    className="rounded-full bg-neutral-800 text-lg"
                  ></select>
                </div>
              </div>
            </div>

            <div
              className="text-center text-xl"
              id="msg"
            >
              1 USD = 278PKR
            </div>
            <div>
              <button className="w-full rounded-2xl bg-mauve-600 p-4 text-center text-xl transition-colors hover:cursor-pointer hover:bg-mauve-500">
                Get Exchange Rate
              </button>
            </div>
          </div>
        </div>
      </div> */}

           














      {/* <Script
        // src="/js/FetchApiProject.js"
        // src="/js/tictactoe.js"
        // src='/js/Classes&objects.js'
        // src="/js/RockPaperScissors.js"
        // strategy="afterInteractive"
      /> */}
    </div>
  );
}
