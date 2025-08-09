const display = document.getElementById('display');

function appendToDisplay(value) {
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];
    
    if (operators.includes(value) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value;
        return;
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value.replace(/×/g, '*');
        
        if (expression) {
            const result = eval(expression);
            
            display.value = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
        }
    } catch (error) {
        display.value = 'خطأ';
        
        setTimeout(() => {
            clearDisplay();
        }, 1000);
    }
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%' || key === '.') {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteChar();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    clearDisplay();
});