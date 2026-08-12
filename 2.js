let number = "123420";
let firstSum = 0;
let secondSum = 0;

for (let i = 0; i < number.length; i++) {
    if (i < 3) {
        firstSum += +number[i];
    } else {
        secondSum += +number[i];
    }
}

if (firstSum === secondSum) {
    console.log("Счастливое");
} else {
    console.log("Не счастливое");
}