function numberevulating(number){
    if((number%2)==0)
    {
        return "Even";
    }
    else{
        return "odd";
    }
}
let number=25;
console.log(`number is ${numberevulating(number)}`);