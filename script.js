//arithematic functions
function sumNumbers(num1, num2) {
    return num1 + num2;
}
function subNumbers(num1, num2) {
    return num1 - num2;
}
function mulNumbers(num1, num2) {
    return num1 * num2;
}
function divNumbers(num1, num2) {
    return num1 / num2;
}
//calculator functions
let op1 = "";
let op2 = "";
let operator = "";
let op_pressed = false;

function operate(num1, num2, operator) {
    switch (operator) {
        case "+":
            return sumNumbers(num1, num2);
            break;
        case "-":
            return subNumbers(num1, num2);
            break;
        case "*":
            return mulNumbers(num1, num2);
            break;
        case "/":
            return divNumbers(num1, num2);
            break;
        default:
            break;
    }
}


let display=document.querySelector(".display-upper");
let result=document.querySelector(".display-lower");

let buttons = document.querySelector(".board");
buttons.addEventListener("click", (event) => {
    switch (event.target.id) {
        case "btn-one":
            if (!op_pressed) { op1 += "1"; }
            else { op2 += "1"; }
            break;
        case "btn-two":
            if (!op_pressed) { op1 += "2"; }
            else { op2 += "2"; }
            break;
        case "btn-three":
            if (!op_pressed) { op1 += "3"; }
            else { op2 += "3"; }
            break;
        case "btn-four":
            if (!op_pressed) { op1 += "4"; }
            else { op2 += "4"; }
            break;
        case "btn-five":
            if (!op_pressed) { op1 += "5"; }
            else { op2 += "5"; }
            break;
        case "btn-six":
            if (!op_pressed) { op1 += "6"; }
            else { op2 += "6"; }
            break;
        case "btn-seven":
            if (!op_pressed) { op1 += "7"; }
            else { op2 += "7"; }
            break;
        case "btn-eight":
            if (!op_pressed) { op1 += "8"; }
            else { op2 += "8"; }
            break;
        case "btn-nine":
            if (!op_pressed) { op1 += "9"; }
            else { op2 += "9"; }
            break;
        case "btn-zero":
            if (!op_pressed) { op1 += "0"; }
            else { op2 += "0"; }
            break;
        case "btn-plus":
            operator = "+"
            op_pressed=true;
            break;
        case "btn-minus":
            operator = "-";
            op_pressed=true;
            break;
        case "btn-mul":
            operator = "*";
            op_pressed=true;
            break;
        case "btn-div":
            operator = "/";
            op_pressed=true;
            break;
        case "btn-enter":
            console.log(op1);
            console.log(op2);
            console.log(operator)
            let ans=operate(+op1,+op2,operator);
            result.textContent=ans;
            console.log(ans)

            break;
        case "btn-clear":
            location.reload();
            break;
    }
    display.style.color="black";
    display.style.fontSize="24px";
    display.textContent=op1+operator+op2;

})