"use strict";
let userName = prompt("Enter your name:");
let hello = confirm("Show the greeting?");

if (hello) {
    alert("Hello, " + userName );
}