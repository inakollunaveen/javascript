const Discount=(price,discount=10)=>price-(price*discount)/100;
console.log(`Price:${Discount(1000,20)}`);
console.log(`Price:${Discount(1000)}`);
