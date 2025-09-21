/*
// find second largest duplicate number in Array

var arr = [1,3,5,6,3,1,22,43,55,100,2,1,3,4,2,2,2,4,6];
var newarr = [...new Set(arr)];
var ans = newarr.sort(function(a,b){
    return b-a;

    var arr = [1,3,5,6,3,1,22,43,55,100,2,1,3,4,2,2,2,4,6];
console.log([...new Set(arr)].sort(function(a,b){
    return b-a;
})[1]);
})
console.log(ans[1]);
*/
/*
// remov duplicate element from array;

var arr = [1,3,5,6,3,1,22,43,55,100,2,1,3,4,2,2,2,4,6];
var ans = [...new Set(arr)];
console.log(ans);
*/
/*

// find how many time elemnt present in array

var arr = [1,2,3,2,3,1,4,5,2,1,3,4,4,4,4,4,4,4,4,4,4,4,3];
obj={};

arr.forEach(function(value)
{
    obj[value]===undefined? (obj[value]=1):obj[value]++ ;
})
console.log(obj);
var mostfrqt = 0;
var maxcount = 0;

for(let key in obj){
    if (obj[key] > maxcount){
        maxcount= obj[key];
        mostfrqt= key;
    }

}
console.log("most frequent ellment ",mostfrqt);
console.log("element appier ",maxcount,"times");

*/
/*

// create a func that take argument as a func and it run after 3 second s  (HOF + calllback);

function caller (fn){
    console.log("hey mahesh how are you !!!!");
    
    setTimeout(fn,3000);
    console.log("do you want something !!");
    
}
caller(function(){ 
    console.log('nothing else !!!');
    
})
    */
/*
//  create your own map fiunction and modify on your own way !!!!

function mapkicopy (arr, fn )
{
newarr = [];
for ( var i =0 ; i <= arr.length - 1 ; i++)
{
newarr.push(fn(arr[i]))
}
return newarr ;
}

var ans = mapkicopy([1,2,3,4,5], function (value)
{
return value + 3 ;
})

console.log("map ki new  copy ",ans );
*/

/*
// Create closure fun and when call then value get counter ;

function counter ( ){
    let count = 0;
    return function (){
        count ++
        console.log(count);
        
    }
}

var fn = counter();
fn ()
fn()
fn()
*/
/*
// implement  a function that limits how many times another function can called ( CLOSURE + HOF`s)

function fnlimiter (fn , limits){
   let  total =0;
 return function(){
    if( total < limits){
        total ++;
         fn()
    }
 }
}
var callreturnfn = fnlimiter (function(){
    console.log("hello  mahesh !!!");
    
}, 2)
callreturnfn()
callreturnfn()
callreturnfn()
callreturnfn()
callreturnfn()
*/
/*

// cretae a fun that take a callback and execute it after every "n" seconds !!!

function babarbarchalao (fun,time){
    setInterval(fun,time)
}
babarbarchalao(function()
{
    console.log("hello bhai sarya ne !!");
    
},2000)
*/
/*

// Greeting fnc 

function greetkaro (greeting){
return function(name){
    console.log(`${greeting} ${name}`);
    
}
}
var greet = greetkaro("hello");
greet("mahesh")
greet('nilesh')
greet("swapnil")

var spanfnc = greetkaro("Hola ")
spanfnc("mahesh")
*/
/*
function onlyOnceCaller (cb){
    var execute = false
return function(){
if (!execute){
    execute=true;
    cb()
}
else{
    console.error("fnc execute only once can`t execute again ")
}
}
}

var cbfnc = onlyOnceCaller (function(){
    console.log("run once !!!!");
    
})
cbfnc();
cbfnc();
cbfnc()
*/
 /*

function throttle (cb,delay){
    let lastcall = 0;
    return function(){
       let current =  Date.now();
       if (current - lastcall >= delay){ 
        lastcall=current;
        cb()
       }

    }
}
var cbfnc = throttle (function (){
    console.log("hello");
    
},2000)

cbfnc();
cbfnc();
cbfnc();
*/
let arr = [
    {
        team :' MI',
        color :' blue',
    },
    {
        team : 'CSK',
        color : 'yellow',
    },
    {
        team : 'DC',
        color :' grey'
    },
    {
        team : 'RCB',
        color :' pink'
    }
]
var btn = document.querySelector('button')
var h1 = document.querySelector('h1')


btn.addEventListener('click',function(){
 var num  =  Math.floor( Math.random()*arr.length)
 var winner = arr[num]
 h1.innerHTML=winner.team
 

})