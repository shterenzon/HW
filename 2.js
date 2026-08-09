let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(arr);
arr.splice(0, 0, 0);
arr.splice(11, 0, 11)
console.log(arr);
arr.splice(0, 1);
arr.splice(10, 1);
console.log(arr);
arr.splice(3,1,99);
console.log(arr);
console.log(arr.length);
