/*Task 7: E-commerce Order Processing System
Level 7 – Industry Practice
Real-world scenario
Imagine you're building an order processing system like Amazon.

When a customer places an order, the application should:
1. Accept the product name.
2. Check whether the product name is provided.
3. Confirm the order immediately.
4. Process the order after 2 seconds.
5. Notify the customer when processing is complete.
Requirements
Create three functions.

1. processOrder(productName, callback)
- Accept product name and callback.
- If product name is empty, execute callback with "Please select a product".
- Otherwise, print "Order placed successfully".
- Use setTimeout() with 2000 milliseconds.
- After 2 seconds, execute callback with "Your [productName] is processed".
2. showNotification(message)
- Accept a message.
- Print it using console.log().
3. Test your function
processOrder("Laptop", showNotification);
processOrder("Mobile", showNotification);
processOrder("", showNotification);


Expected output
Immediately
Order placed successfully
Order placed successfully
Please select a product


After approximately 2 seconds
Your Laptop is processed
Your Mobile is processed
*/

processOrder("MacBook", showNotification);
processOrder("Laptop", showNotification);
processOrder("Mobile", showNotification);
processOrder("", showNotification);
function showNotification(msg){
    console.log(msg);
}
function processOrder(productname,callback){
    if(productname){
        callback("Order placed successfully")
        setTimeout(()=>{callback("Your "+productname+"is processed")},2*1000);
    }
    else{
        callback("Please select a product");
    }
}