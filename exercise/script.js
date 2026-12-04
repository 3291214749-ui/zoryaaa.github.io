var myName = "Chris";
var myAge = 20;
console.log(myName);
console.log(myAge);
myName = "Ben";
myAge = 30;
console.log(myName);
console.log(myAge);
function sayHello() {
    var response = prompt("What is your name?");
    alert("Hello " + response + ", have a good day!");
}
function add(a, b) {
    return a + b;
}
console.log(add(20, 30));
console.log(add(100, 30));
function showTopic() {
    var x = document.getElementById("demo");
    x.style.fontSize = "25px";
    x.style.color = "red";
}