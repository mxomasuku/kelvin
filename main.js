
//kelvins are constant
const kelvin = 293;

//celcius =  kelvins - 273
const celcius = kelvin - 273

//convert celcius to fahrenheit
var fahrenheit = celcius * (9/5) + 32

//round down fahrenheit
fahrenheit = Math.floor(fahrenheit)

var Newton = celcius * (33/100)
Newton = Math.floor(Newton)

console.log(`the temperature is ${celcius} degrees Celcius`)
console.log(`the temperature is ${Newton} degrees Newton`)
console.log(`the temperature is ${fahrenheit} degrees Fahrenheit`)






