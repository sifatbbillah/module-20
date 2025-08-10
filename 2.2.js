function mileToKilo(miles){
   const kilo = miles * 1.60934;
   return kilo.toFixed(2);
}
const mile3 =3;
console.log(mileToKilo (  mile3)); // Output: 4.83


// kilo to mile conversion function

function kiloToMile(kilo) {
   const miles = kilo / 1.60934;
   return miles.toFixed(2);
}
const kilo3 = 5;
console.log(kiloToMile(  kilo3)); // Output: 3.11