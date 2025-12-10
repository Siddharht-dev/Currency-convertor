let input = document.querySelector("#input");
let currency = document.querySelector("#select");
let btn = document.querySelector("#button");

let output = document.querySelector(".output");

const apiKey = "0d96ee478f29e7332abb1382";
const URL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;


const getData = async()=>{
    let response = await fetch(URL);
    return data = await response.json();
}

btn.addEventListener("click", async ()=>{
    let userValue = input.value;
    let currencyValue = currency.value;
    let data = await getData();
    let rate = data.conversion_rates[currencyValue];
    console.log("Rate is: " + rate);

    let result = userValue*rate;
    output.innerHTML = result;

});