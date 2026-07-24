const { useState, useMemo } = React;



export function CurrencyConverter() {

const [amount, setAmount] = useState('1');
const [currecyStart, setCurrecyStart] = useState('USD');
const [currecyTarget, setCurrecyTarget] = useState('EUR');

const rates = {
  USD: 1,  
  EUR: 0.9, 
  GBP: 0.78, 
  JPY: 156.7
  };

const convertedAmounts = useMemo(() => {
  const converted = {};

  Object.keys(rates).forEach(currency => {
    converted[currency] =
      (parseFloat(amount || 0) * rates[currency]) /
      rates[currecyStart];
  });

  return converted;
}, [amount, currecyStart]);

const convertedAmount =
  convertedAmounts[currecyTarget]?.toFixed(2) || "0.00";


return (

    <div className="container">
      <h1>Exchange Rate Calculator</h1>
      <label htmlFor="amount">{currecyStart} to {currecyTarget} exchange</label>
      <input id="amount" type="number" placeholder="1" value={amount} onChange={e => setAmount(e.target.value)}
        />

      <label htmlFor="starter-currency">Starter Currency</label>
      <select id="starter-currency" 
      value={currecyStart} 
      onChange={e => setCurrecyStart(e.target.value)}
      >
      {Object.keys(rates).map((rate) => 
      (<option
        key={rate}
        value={rate}
        >
        {rate}
        </option>
        ))}
      </select>

    
      <label htmlFor="target-currency">Target Currency</label>
      <select id="target" 
      value={currecyTarget} 
      onChange={e => setCurrecyTarget(e.target.value)}
      >
      {Object.keys(rates).map((rate) => 
      (<option
        key={rate}
        value={rate}
        >
        {rate}
        </option>
        ))}
      </select>
      
    <p>Converted Currency:</p>

  <p className="converted">{convertedAmount} {currecyTarget}</p>
      
    </div>

  );

};