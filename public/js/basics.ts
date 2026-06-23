/* tuples: fixed element kya rhenge agr zyada krne hon tou 
 const tuple1: [string,number]=['Arhama',16];

 const price:number[]=[10,20]

  let t: [string,number]=['chai',10]
 t.push('extra')
 console.log(t);

 let userInfo:[string,number,boolean?]
 userInfo=['Arhama',16,true];

 readonly means we cant change the value
 const location: readonly[number,number]=[16,19]

 const tuple2:[name:string, age:number]=['Arhama',16]*/

/* enumeration:object type kya hoti h and we can make it by using enum &variable= and can call whenever in future we want to, always written in CAPS for e.g:

enum UserRoles{
    ADMIN='admin',
    GUEST='guest',
    Super_Admin='super_admin'
}
UserRoles.Super_Admin

enum StatusCode{
    ABANDONED='abandoned status code 500',
    NOTFOUND='not found status code 404',
    SERVED,      //101 code automatic ajyega
    CANCELLED   //102 code automatic ajyega
}
StatusCode.NOTFOUND

enum CupSize {
    Small,
    Medium,
    Large    
}
 const size = CupSize.Large
*/

/* 1-Any(no type define and typescript-off, aik cheez ke liye chal jayega and second keliye fail hojata h)
let a;
a=12;
a='Arhama';
a.toUpperCase()

 2-Unknown(type define unknown,have to tell type if its string/no/etc in if state)
let a;
a=12;
a='Arhama';
if(typeof a==='string')
a.toUpperCase();

 3-Void: function not returning anything
function noReturn():void{
    console.log('No-returning')
} 

4- Null: when we try to find smth and dont find it we return null
let a:string | null;
a='Arhama';
a=null

5-undefined:variable m koi value nhi*/

/* type inference(automatic type btana for e.g  let a=24)
type annotations(multiple types btana can also put in func parameter for e.g
    function abcd(a:number, b:string):void{}) */

    /*Interface:object k shape btana


interface User{
    name:string,
    email:string,
    password:number,
    gender?:string
} 

function abc(obj:User){ }
    abc (
    {name:'Arhama', email:'arhama@gmail.com',password:1000,gender:'male'} 
    )

signature: 
[data kis type ka]:value kis type ki
    interface ChaiRatings{
     [flavour:string]:number
}
const rating:ChaiRatings= {
    masala:4.5,
    ginger:5.0
}

extending interface: naye interface mai wo sab tou hoga jo 1 interface ke pas hoga& also kuch extra bhi hoga

interface User{
    name:string,
    email:string,
    password:number,
    gender?:string
} 
interface Admin extends User{ 
admin: boolean,
}
function abc(obj:Admin){ } */

/*Generic <>: code ko resuseable bnate h
function wrapInArray <T> (item: T):T[] {return[item]}
wrapInArray('Arhama');
wrapInArray(16);
wrapInArray({flavor:'ginger'});

interface Box <Type> {content: Type}
const numberBox:Box<string>={content:'Arhama'}
const stringBox:Box<number>={content:16}

interface ApiPromise <T> {
    status:number,
    data:T
}
 const res:ApiPromise <{flavor:string}> ={
    status:200,
    data:{flavor:'masala'}
}

/*type aliases:type apni marzi se create krskte h & agey ja kr refer krskte h
type value=number|string|null;
 let a: value;

 type val=string|number;
 function abcd(obj:val){}
 abcd('Arhama') */

/*  Intersection types 
 ( union | it means or) for e.g: number | string
intersection & (similar to interface but we cant merge object in intersection like we do in interface )
type User={
name: string,
email:string
}

type Admin=User & {
getDetails(user:string) :void
}
function abcd(a:Admin){
    a.
}*/

 /* Classes/Objects (constructor->its maker that we want to set with access modifiers:public/#priv/protected lga kr, actual result nhi hota) 

 class BottleMaker {
    constructor (public name:string, public price:number, public isAvailable:boolean) { }
   };
console.log(new BottleMaker('Aquafina',1000,true)); 
console.log(new BottleMaker('Pakola',700,false));

class Chai{
    public flavor:string='Masala';
     private secretIngredient='Cinnamon';
    reveal(){ return this.secretIngredient};
};

class Shop{
       protected shopName='Chai Corner'
} class Branch extends Shop{
    getName(){return this.shopName}
}
new Branch().getName

 get&Set
class Modern{
    private _property=3
    get property(){return this._property}

    set property(value:number)
    {if(value>5)throw new Error('Not available')
        this._property=value
    }
}

console.log(new Modern().property=6)*/

/* types: 
type ChaiOrder={
    type:string;
    sugarSpoons: number;
    strong:boolean;
}
function makeChai (order:ChaiOrder){console.log(order)}

type Config={
readonly appName:string,
version:number;
}
const cfg:Config={appName:'Amazon',version:1}

type Item={name:string,quantity:number}
type Address={street:string,pin:number}
type Order={
id:string; items: Item[], address: Address[]
}

type Chai={
    name:string;
    price: number;
    isHot: boolean;
}
const updateChai=(updates:Partial<Chai>)=>{
console.log('updating chai with',updates);}
    updateChai({price:20,isHot:true})

type ChaiOrder={
    name?:string;
    quantity?:number
}
const placeOrder=(order:Required<ChaiOrder>)=>{
    console.log('Place order',order);}
    placeOrder({//error});
type chai={
    name:string;
    price: number;
    isHot: boolean;
}

type BasicInfo=Pick <chai,'name'|'price'>
const chaiInfo:BasicInfo={
    name:'Lemon Tea',
    price:20
} */

  /* functions 
 function makeChai(type:string, cups:number){
    console.log(`Making ${cups} cups of ${type}`);
 }
 makeChai('Masala',2);

 function getChaiPrice():number {
    return 20
 }
function createOrder(order:{type:string, sugar:number,
    size:'small'|'large'
}):number{return 10}

function noReturn():void{
    console.log('No-returning')}
*/

 