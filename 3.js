//leap year

function isLeapYear(year){
    if (year % 4 ===0){
        return true;
    }else {
        return false;
    }
}
const year = 2024;
console.log(isLeapYear(year)); // Outputs: true


function isLeapYear2(year){
    if (year % 100 !== 0 && year % 4 === 0){
        return true;
    }
    if (year % 400 === 0 ){
        return true;
    } else {
        return false;
    }
}
const isLeap = isLeapYear2(2024);
const isLeap2 = isLeapYear2(2145);
const isLeap3= isLeapYear2(2198);
const isLeap4 = isLeapYear2(2160);
console.log(isLeap,isLeap2,isLeap3,isLeap4);
