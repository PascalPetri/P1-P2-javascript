
function GetValues() {
const value1 = parseInt(document.getElementById("Value1").value);
const value2 = parseInt(document.getElementById("Value2").value);

 if (value1 <= 0 || value2 <= 0) {
 return null; 

} else {
 return { value1, value2 };
}

}

function Multiply() {
const values = GetValues();
if (values) {
const result = values.value1 * values.value2;
SetResult(result);
} else {
SetResult("Het getal is te laag");
}

}

function Minus() {
const values = GetValues();
 if (values) {
 const result = values.value1 - values.value2;
 SetResult(result);
} else {
SetResult("Het getal is te laag");
}

}

function Sum() {
const values = GetValues();
if (values) {
const result = values.value1 + values.value2;
SetResult(result);
} else {
SetResult("Het getal is te laag");
}

}

function Divide() {
const values = GetValues();
 if (values) {
 if (values.value2 === 0) {
 SetResult("Error: Division by zero");
} else {
const result = values.value1 / values.value2;
SetResult(result);
}
} else {
 SetResult("Het getal is te laag");
}

}

function SetResult(result) {
    document.getElementById("ResultH1").innerHTML = "Resultaat: " + result;
}