function appendValue(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function deleteLast() {
    var current = document.getElementById('display').value;
    document.getElementById('display').value = current.slice(0, -1);
}

function calculate() {
    var display = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function celsiusToFahrenheit() {
    var display = document.getElementById('display');
    var celsius = parseFloat(display.value);
    if (!isNaN(celsius)) {
        var fahrenheit = (celsius * 9/5) + 32;
        display.value = fahrenheit.toFixed(2);
    } else {
        display.value = 'Error';
    }
}

function fahrenheitToCelsius() {
    var display = document.getElementById('display');
    var fahrenheit = parseFloat(display.value);
    if (!isNaN(fahrenheit)) {
        var celsius = (fahrenheit - 32) * 5/9;
        display.value = celsius.toFixed(2);
    } else {
        display.value = 'Error';
    }
}

function celsiusToKelvin() {
    var display = document.getElementById('display');
    var celsius = parseFloat(display.value);
    if (!isNaN(celsius)) {
        var kelvin = celsius + 273.15;
        display.value = kelvin.toFixed(2);
    } else {
        display.value = 'Error';
    }
}