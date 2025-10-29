let heading = document.getElementById("heading");
let red = document.getElementById("red");
let blue = document.getElementById("blue");
let green = document.getElementById("green");
let yellow = document.getElementById("yellow");

red.addEventListener("click", function () {
    red.style.backgroundColor = "red";
})

blue.addEventListener("click", function () {
    blue.style.backgroundColor = "blue";
})

green.addEventListener("click", function () {
    green.style.backgroundColor = "green";
})

yellow.addEventListener("click", function () {
    yellow.style.backgroundColor = "yellow";
})

let btn = document.getElementById("btn");

let input = document.getElementById("input");

btn.addEventListener("click", function () {

    let name = input.value;

    if (name !== "") {
        heading.textContent = `Hello ,${name}`;
    } else {
        heading.textContent = "Hello";
    }
});