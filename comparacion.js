
const prompt = require('prompt-sync')();

let num1 = Number(prompt("Ingrese el número 1: "));
let num2 = Number(prompt("Ingrese el número 2: "));
let num3 = Number(prompt("Ingrese el número 3: "));

let mayorNum = Math.max(num1, num2, num3);
let menorNum = Math.min(num1, num2, num3)
let numMedio = num1 + num2 +num3 - mayorNum - menorNum;

if(num1 === num2 && num1 === num3){
    console.log("Los números son iguales");
    
}
else{
    console.log(`Los numeros de mayor a menor son:  ${mayorNum}, ${numMedio}, ${menorNum}`)
    console.log(`Los numeros de menor a mayor son:  ${menorNum}, ${numMedio}, ${mayorNum}`)


}

