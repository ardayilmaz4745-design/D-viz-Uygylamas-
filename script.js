// İsteğe bağlı: Kendi API anahtarınız varsa buraya yazabilirsiniz.
// "YOUR_API_KEY" olarak kaldığında API anahtarı gerektirmeyen ücretsiz açık servis kullanılır.
const apiKey = "YOUR_API_KEY"; 

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-btn");
const resultAmount = document.getElementById("result-amount");
const rateDetails = document.getElementById("rate-details");

function getApiUrl(baseCurrency) {
    if (apiKey && apiKey !== "YOUR_API_KEY") {
        return `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${baseCurrency}`;
    }
    // API anahtarı gerektirmeyen tamamen ücretsiz ExchangeRate-API açık servisi
    return `https://open.er-api.com/v6/latest/${baseCurrency}`;
}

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
        const response = await fetch(getApiUrl(from));
        const data = await response.json();

        const rates = data.conversion_rates || data.rates;

        if (data.result === "success" && rates && rates[to] !== undefined) {
            const exchangeRate = rates[to];
            const total = (amount * exchangeRate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            
            rateDetails.innerText = `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;
            resultAmount.innerText = `${total} ${to}`;
        } else {
            resultAmount.innerText = "Hata";
            rateDetails.innerText = data["error-type"] 
                ? `Hata: ${data["error-type"]}` 
                : "Kur verileri güncellenemedi.";
        }
    } catch (error) {
        resultAmount.innerText = "Hata";
        rateDetails.innerText = "Sunucuya bağlanılamadı.";
        console.error("Döviz kuru alınırken hata oluştu:", error);
    }
}

convertBtn.addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);

fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);
amountInput.addEventListener("input", convertCurrency);