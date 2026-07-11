let input = document.querySelector("#display");
let buttons = document.querySelectorAll(".button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        console.log(button.value);
        if (button.value === "AC") {
            input.value = "";
        } 
        
        else if (button.value === "DEL") {
            input.value = input.value.slice(0, -1);
        } 
        
        else if (button.value === "=") {
            input.value = eval(input.value);
        } 
        
        else {
            input.value += button.value;
        }

    });
});