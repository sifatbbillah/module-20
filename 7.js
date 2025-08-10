//date and time
const today = new Date();
const date = new Date('2062-10-09');
console.log(date.getMonth());
console.log(date.getDay());
const specificdate = new Date(2091 ,0 , 29)
console.log(specificdate);
specificdate.setMonth(10);
console.log(specificdate.toLocaleDateString('en-GB'));

// unix epac
