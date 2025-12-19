// String Starts or Ends with given String



// Given an array stringsArray of strings, and startString endString as inputs, write a JS program to filter the strings in stringsArray starting with startString or ending with endString
// Quick Tip
//     You can use the array method filter() and logical operator OR (||).
// Input
//    The first line of input contains a string stringsArray
//    The second line of input contains a string startString
//    The third line of input contains a number endString
// Output
//    The output should be a single line containing an array of filtered strings






"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

/* Please do not modify anything above this line */

function main() {
  const stringsArray = JSON.parse(readLine().replace(/'/g, '"'));
  const startString = readLine();
  const endString = readLine();
  
  const result = stringsArray.filter(str => 
    str.startsWith(startString) || str.endsWith(endString)
  );
  console.log(result);

  /* Write your code here */
}
