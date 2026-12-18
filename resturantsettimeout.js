/*Task 5: Asynchronous Callback – Restaurant Order Processing
(Level 5 – Advanced)

Now we are entering an important industry concept: Asynchronous JavaScript.

Imagine you order Biryani through Swiggy.

The restaurant needs 3 seconds to prepare the order. JavaScript should not block the entire program while waiting.

We'll simulate this using setTimeout().
Your requirements
Create two functions:

1. prepareOrder(orderName, callback)
- Accept order name and callback.
- Use setTimeout().
- Wait 3000 milliseconds (3 seconds).
- After 3 seconds, execute the callback.
- Send the message "Biryani is ready" (use the actual order name).
2. deliverOrder(message)

- Print the received message.*/
console.log("Customer placed order");
prepareOrder("Briyani", deliverOrder);
console.log("Customer is waiting");
function deliverOrder(msg){
    console.log(msg);
}
function prepareOrder(Order_name,callback){
    if(Order_name){
   
    setTimeout(()=>{callback(Order_name+" is ready")},3*1000);
    }
    else{
        callback("please place the order");
    }
    
}

