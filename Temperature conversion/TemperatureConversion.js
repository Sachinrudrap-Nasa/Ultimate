
const textbox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;
function Convert(){
    if (CelsiusToFahrenheit.checked){
        temp = Number(textbox.value);
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(3) + "°F";
        event.preventDefault();
    }else if (FahrenheitToCelsius.checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * 5/9;
        result.textContent = temp.toFixed(3) + "°C";
        event.preventDefault();
    }else if (FahrenheitToKelvin.checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * 5/9 + 273.15;
        result.textContent = temp.toFixed(3) + "K";
        event.preventDefault();
    }else if (CelsiusToKelvin.checked){
        temp = Number(textbox.value);
        temp = temp + 273.15;
        result.textContent = temp.toFixed(3) + "K";
        event.preventDefault();
    }else if (KelvintoCelsius.checked){
        temp = Number(textbox.value);
        temp = temp - 273.15;
        result.textContent = temp.toFixed(3) + "°C";
        event.preventDefault();
    }else if (KelvinToFahrenheit.checked){
        temp = Number(textbox.value);
        temp = (temp - 273.15) * 9/5 + 32;
        result.textContent = temp.toFixed(3) + "°F";
        event.preventDefault();
    }
    else{
        result.textContent = "Select a unit";
        event.preventDefault();
    }
}