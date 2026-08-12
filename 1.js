let number = "121212";
let evenSum = 0;
let oddSum = 0;

for (let i = 0; i < number.length; i++) {
    if (i % 2 === 0) {
        oddSum += +number[i];
    } else {
        evenSum += +number[i];
    }
}

if (evenSum === oddSum) {
    console.log("Счастливое");
} else {
    console.log("Не счастливое");
}