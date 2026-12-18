/*
Task 2: Login Authentication System
Level 2 – Intermediate
Real-world scenario: You are developing a login system for a web application.

Create two functions.

Function 1: loginUser(username, password, callback)

Requirements:
1. Check whether username is "Naveen".
2. Check whether password is "12345".
3. If both match, execute callback with "Login Successful".
4. Otherwise, execute callback with "Invalid username or password".
Function 2: displayResult(result)

Print the result using console.log().
Test cases
Username	Password	Expected result
Naveen	12345	Login Successful
Naveen	11111	Invalid username or password
Rahul	12345	Invalid username or password*/

loginUser("Naveen", "12345", callback);
loginUser("Naveen", "11111", callback);
loginUser("Rahul", "12345", callback);
function callback(msg){
    console.log(msg);
}
function loginUser(name,password,callback){
    if(name ==="Naveen" && password === "12345"){
callback("Login Sucessful")
    }
    
    else{
        callback("Invalid username or password")
}}
