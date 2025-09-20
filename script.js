function convertTemp() {
    const inputTemp = parseFloat(document.getElementById('inputTemp').value);
    const inputUnit = document.getElementById('inputUnit').value;
    let celsius, fahrenheit, kelvin;
    let output = '';

    if (isNaN(inputTemp)) {
        output = 'Please enter a valid temperature.';
    } else {
        switch (inputUnit) {
            case 'C':
                celsius = inputTemp;
                fahrenheit = (celsius * 9/5) + 32;
                kelvin = celsius + 273.15;
                break;
            case 'F':
                fahrenheit = inputTemp;
                celsius = (fahrenheit - 32) * 5/9;
                kelvin = celsius + 273.15;
                break;
            case 'K':
                kelvin = inputTemp;
                celsius = kelvin - 273.15;
                fahrenheit = (celsius * 9/5) + 32;
                break;
        }
        output = `Celsius: ${celsius.toFixed(2)} °C<br>Fahrenheit: ${fahrenheit.toFixed(2)} °F<br>Kelvin: ${kelvin.toFixed(2)} K`;
    }
    document.getElementById('output').innerHTML = output;
}
