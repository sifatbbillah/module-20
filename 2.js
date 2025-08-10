// //inch to feet conversion function
function inchToFeet(inch) {
 const feet = inch / 12;
    return feet;
}

const sheight = inchToFeet(72);

console.log(sheight); // Outputs: 6


function inchToFeet2(inch) {
    const feetfraction = inch/ 12;
 const feetNumber = parseInt(feetfraction);

const inchremaining = inch % 12;

const result = feetNumber + " feet " + inchremaining + " inches";
    return result;

}
const sheight2 = inchToFeet2(74);
console.log(sheight2); // Outputs: 6 feet 0 inches