
function checkElement(arr, number) {
    let count = 0;
    for (i of arr) {
        if (number === i) {
            count++;
        }
    }
    if (count > 0) {
        return true;
    }else {
        return false;
    }
}
console.log(checkElement([1, 2, 3, 4, 5], 3));
console.log(checkElement([1, 2, 3, 4, 5], 6));
