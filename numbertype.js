function getnumbertype (number) {
    if (number > 0) {
        return "positive";
    } else if (number < 0) {
        return "negative";
    } else {
        return "zero";
    }
}

let number = 2;
console.log(getnumbertype(number));


console.log(getnumbertype(-5));
console.log(getnumbertype(4));
console.log(getnumbertype(0));
console.log(getnumbertype(-10));
console.log(getnumbertype(15));