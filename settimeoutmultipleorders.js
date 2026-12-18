function callback(msg){
    console.log(msg);
}
function prepareOrder(orderName, callback) {
    if (orderName) {
        callback("Customer placed order");

        callback("Customer is waiting");

        setTimeout(() => {
            callback(orderName + " is ready");
        }, 3000);
    }
    else {
        callback("Please place the order");
    }

}
prepareOrder("Briyani",callback);
prepareOrder("Pizza",callback);