function convertToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);

  if (celsius < 0) {
    return "Frigid Death";
  } else if (celsius < 20) {
    return "cold";
  } else if (celsius < 30) {
    return "warm";
  } else if (celsius < 40) {
    return "Sweaty";
  } else {
    return "Firery Death";
  }
}

const input = prompt("Enter a temperature in Fahrenheit:");

const fahrenheit = Number(input);

const celsius = convertToCelsius(fahrenheit);
const description = describeTemperature(fahrenheit);

alert(
  fahrenheit + "F is " +
  celsius.toFixed(1) + "C and feels " +
  description + "."
);
