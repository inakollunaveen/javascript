/*Task 3: Online Payment System
Level 3 – Intermediate
Now let's use callbacks in an e-commerce application like Amazon.

Scenario: A customer purchases a product.

Your requirements:
1. Create processPayment(amount, callback).
2. If amount is greater than 0, execute callback with "Payment Successful".
3. Otherwise, execute callback with "Payment Failed".
4. Create a separate function paymentStatus(message) to display the result.
5. Test with ₹500 and ₹0.
Starter code:
*/
processPayment(500, Displayresult);

processPayment(0, Displayresult);

processPayment(-5, Displayresult);
function Displayresult(msg){
    console.log(msg);
}
function processPayment(amount,callback){
    if (amount>0){
        callback("Payment Successful");
    }
    else{
        callback("Payment Failed");
    }
}

