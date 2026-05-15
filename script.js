const apiKey = "YOUR_API_KEY"; 
const apiURL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/`;

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-btn");
const resultAmount = document.getElementById("result-amount");
const rateDetails = document.getElementById("rate-details");


swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    convertCurrency(); 
});


async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === "" || amount <= 0) {
        resultAmount.innerText = "0.00 " + to;
        rateDetails.innerText = "Lütfen geçerli miktar girin.";
        return;
    }

    resultAmount.innerText = "Hesaplanıyor...";

    try {
        const response = await fetch(`${apiURL}${from}`);
        const data = await response.json();

        if (data.result === "success") {
            const exchangeRate = data.conversion_rates[to];
            const total = (amount * exchangeRate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            
           
            rateDetails.innerText = `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;
            resultAmount.innerText = `${total} ${to}`;
        } else {
            resultAmount.innerText = "Hata";
            rateDetails.innerText = "Kur verileri güncellenemedi.";
        }
    } catch (error) {
        resultAmount.innerText = "Hata";
        rateDetails.innerText = "Sunucuya bağlanılamadı.";
        console.error(error);
    }
}

convertBtn.addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);


fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);