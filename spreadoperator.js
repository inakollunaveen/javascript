const java = [80, 90];
const javascript = [75, 85];
const python = [88, 92];
 
/* before spreadoperator
 console.log(`[${java+javascript+python}]`);*/
 const t= [...java,...javascript,...python];
 //console.log(`combined array: [${t}]`);
 console.log("combined array"+ t);
