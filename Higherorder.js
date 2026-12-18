
/*Task 1: User Registration System (Callback)
Level 1 – Beginner to Industry
 Real-world scenario

Scenario
Imagine you are developing a registration system for a website like LinkedIn.

When a user registers:
1. The system receives the user's name and email.
2. It checks whether the user has entered valid details.
3. If valid, it executes a success callback.
4. If invalid, it executes a failure callback.
Your task
Create three functions.

1. registerUser(name, email, callback)
- Accept name, email and callback as parameters.
- Check whether name and email are provided.
- If both are provided, execute the callback with "Registration Successful".
- Otherwise, execute the callback with "Registration Failed".
2. showMessage(message)
- Accept a message.
- Print it using console.log().
3. Main function call

Call registerUser() and pass showMessage as the callback.
Expected output
Test case 1: Valid details
registerUser("Naveen", "naveen@gmail.com", showMessage);


Expected output
Registration Successful


Test case 2: Missing email
registerUser("Naveen", "", showMessage);


Expected output
Registration Failed



Rules
1. Use normal JavaScript functions.
2. Use a callback function.
3. Do not use arrow functions yet.
4. Do not use setTimeout().
5. Don't copy code from the internet. Write it yourself*/





function showmessage(mess){
    console.log(mess);
}

function registerUser(name,email,message){
    if(name && email){
        message("Registration Successful");
    }
    else{
        message("Registration UnSuccessful");
    }
}

registerUser("Naveen", "naveen@gmail.com",(showmessage));

