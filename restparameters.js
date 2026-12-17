const calculatesalary=(name, basicSalary, ...allowances)=>{
    let totalallowance=0;
    for(let i of allowances){
        totalallowance+=i;
    }
    return totalallowance+basicSalary;
};
const b=calculatesalary("naveen",40000,5000,3000,8000,1000,4000);
console.log(`naveen Total salary:${b}`);
    
