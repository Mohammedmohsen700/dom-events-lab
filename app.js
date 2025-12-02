
/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

let firstNumber = "";
let operator = "";
let secondNumber = "";

/*------------------------ Cached Element References ------------------------*/

const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");


/*----------------------------- Event Listeners -----------------------------*/
numberButtons.forEach(function(btn){
btn.addEventListener('click',function(event){
    handleNumberClick(event.target.textContent);
});
});


operatorButtons.forEach(function(btn){
btn.addEventListener('click',function(event){
    handleOperatorClick(event.target.textContent);
});
});



equalsButton.addEventListener('click',function(){
    handleEqualClick();
});

/*-------------------------------- Functions --------------------------------*/

function handleNumberClick (value){
if (operator === ""){
    firstNumber += value;
    display.textContent = firstNumber;
 
}
else {
    secondNumber += value;           
    display.textContent = secondNumber; 
    
  }
}


function handleOperatorClick(value){
    if(value === "C"){
        firstNumber = "";
        operator = "";
        secondNumber = "";
        display.textContent = "0";
        return;
        

    }
    operator = value;
    display.textContent = operator;
}

function handleEqualClick(){
    let result;
    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    if (operator === "+") result = num1 + num2;
  else if (operator === "-") result = num1 - num2;
  else if (operator === "*") result = num1 * num2;
  else if (operator === "/") result = num1 / num2;

  display.textContent = result;

}