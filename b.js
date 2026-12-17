/*
Yes—both let and const can be used in all three scopes (Global, Function, and Block).
*/
const college="Pragati"
function studentDetails(){
let name="Naveen";
if (name){
let age=20;
console.log(`College: ${college}\nName: ${name}\nAge: ${age}`);
}
try{
    console.log(age)
}
catch(e){
    console.log("error you cannot acess  the let at outside block ",e.message);
}
}
studentDetails();


