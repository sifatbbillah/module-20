const briyanikhor = [
    'abul','babul','abul','babul','kabul'
];
const numbers =[1,3,61,5,87,5,81,61];

function noDuplicate(array){
    const unique =[];
    for(const item of array ){
        if (unique.includes(item) === false){
            unique.push(item);
        }
    }
return unique;
}
const uniqueArray = noDuplicate(briyanikhor);
console.log(uniqueArray)