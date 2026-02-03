 /*  document.getElementById('converter-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const amount = parseFloat(document.getElementById('amount').value);
  const fromCurrency = document.getElementById('from-currency').value;
  const toCurrency = document.getElementById('to-currency').value;
  const resultElem = document.getElementById('result');

  const rates = {
    // Demo/static rates for example app. Use a live API for production.
    'USD': { 'EUR': 0.85, 'GBP': 0.75, 'JPY': 110, 'AUD': 1.45, 'CAD': 1.34, 'CHF': 0.92, 'CNY': 7.20, 'INR': 82, 'SEK': 10.6, 'NZD': 1.55, 'SOS': 570 },
    'EUR': { 'USD': 1.18, 'GBP': 0.88, 'JPY': 129 },
    'GBP': { 'USD': 1.33, 'EUR': 1.14, 'JPY': 147 },
    'JPY': { 'USD': 0.0091, 'EUR': 0.0077, 'GBP': 0.0068 },
    // Add reverse (to USD) rates so cross-via-USD works for the new currencies
    'AUD': { 'USD': 0.6897 },    // 1 / 1.45
    'CAD': { 'USD': 0.7463 },    // 1 / 1.34
    'CHF': { 'USD': 1.0870 },    // 1 / 0.92
    'CNY': { 'USD': 0.1389 },    // 1 / 7.20
    'INR': { 'USD': 0.0122 },    // 1 / 82
    'SEK': { 'USD': 0.09434 },   // 1 / 10.6
    'NZD': { 'USD': 0.64516 },   // 1 / 1.55
    'SOS': { 'USD': 0.00175 }    // 1 / 570 (approx)
  };

  function showError(msg) {
    resultElem.classList.add('error');
    resultElem.innerText = msg;
  }

  function showResult(text) {
    resultElem.classList.remove('error');
    resultElem.innerText = text;
  }

  if (!amount || isNaN(amount) || amount <= 0) {
    showError('Please enter a valid amount greater than 0.');
    return;
  }

  if (fromCurrency === toCurrency) {
    showResult(`Converted Amount: ${amount.toFixed(2)} ${toCurrency}`);
  } else {
    // try direct rate lookup
    const directRate = rates[fromCurrency] && rates[fromCurrency][toCurrency];
    let rate = directRate;

    // if no direct rate, try cross via USD
    if (!rate) {
      const toUSD = rates[fromCurrency] && rates[fromCurrency]['USD'];
      const fromUSD = rates['USD'] && rates['USD'][toCurrency];
      if (toUSD && fromUSD) {
        rate = toUSD * fromUSD;
      }
    }

    if (!rate) {
      showError('Rate not available for selected currencies.');
      return;
    }

    const converted = amount * rate;

    // format using Intl.NumberFormat for proper currency formatting
    const formatter = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: toCurrency,
      maximumFractionDigits: toCurrency === 'JPY' ? 0 : 2
    });

    showResult(`Converted Amount: ${formatter.format(converted)}`);
  }
}); */  

const currencyFirstEl = document.getElementById
("currency-first")

const worthFirstEl = document.getElementById
("worth-first")

const currencySecondEl = document.getElementById
("currency-second")

const worthSecondEl = document.getElementById
("worth-second") 

const exchangeRateEl = document.getElementById
("exchange-rate")

updateRate();

function updateRate(){ 
    fetch(`https://api.exchangerate-api.com/v4/latest/${currencyFirstEl.value}`)
    .then((res) => res.json())
    .then((data) => {
        const rate = data.rates[currencySecondEl.value]
       console.log(rate);
         exchangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${rate + " " +currencySecondEl.value}`;
            worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2);



    });    
}

currencyFirstEl.addEventListener("change", updateRate)
currencySecondEl.addEventListener("change", updateRate)
worthFirstEl.addEventListener("input", updateRate)     



