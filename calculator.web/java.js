// Simple Calculator Logic
let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let string = "";

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == 'AC') {
            string = "";
            display.innerHTML = '0';
        } else if (e.target.innerHTML == 'DEL') {
            string = string.slice(0, -1);
            display.innerHTML = string || '0';
        } else if (e.target.innerHTML == '=') {
            string = eval(string);
            display.innerHTML = string;
        } else {
            string += e.target.innerHTML;
            display.innerHTML = string;
        }
    });
});