
function GetValues() {
let value1 = parseInt(document.getElementById("Value1").value);
let value2 = parseInt(document.getElementById("Value2").value);
return { value1, value2 };
}

function Multiply() {
const { value1, value2 } = GetValues();
const result = value1 * value2;
SetResult(result);
}

function Minus() {
const { value1, value2 } = GetValues();
const result = value1 - value2;
SetResult(result);
}

function Sum() {
const { value1, value2 } = GetValues();
const result = value1 + value2;
SetResult(result);
}

function Divide() {
 const { value1, value2 } = GetValues();
 if (value2 === 0) {
SetResult("Error: Division by zero");
} else {
const result = value1 / value2;
 SetResult(result);
}
}

function SetResult(result) {
document.getElementById("ResultH1").innerHTML = "Het resultaat van de som: " + result;
}