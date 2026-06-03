const display = document.getElementById('display');

function appendValue(value) {
    if (display.value === 'Error') {
        display.value = '';
    }
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    if (!display.value) {
        return;
    }

    try {
        const sanitized = display.value.replace(/[^0-9.+\-*/() ]/g, '');
        const result = Function(`"use strict"; return (${sanitized})`)();
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}
