import React, { useState } from "react";
import "./App.css";
import { currencyConvertor } from "./api/postApi";

const App = () => {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConvertCurrency = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await currencyConvertor(fromCurrency, toCurrency, amount);
      const { conversion_result } = res.data;
      setLoading(false);
      setConvertedAmount(conversion_result);
      console.log(conversion_result);
    } catch (err) {
      setError(err);
      console.error(err);
    }
  };

  return (
    <>
      <section className="currency-converter">
        <div className="currency-div">
          <h1>Currency Converter</h1>
          <div>
            <label htmlFor="currency_amount">
              Amount:
              <input
                type="number"
                id="currency_amount"
                name="currency_amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
          </div>
          <div className="currency-selector">
            <div>
              <label>
                From:
                <select
                  name="from_currency"
                  id="from_currency"
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                >
                  <option value="USD">USD</option>
                  <option value="INR">INR</option>
                  <option value="EUR">EUR</option>
                  <option value="AUD">AUD</option>
                </select>
              </label>
            </div>
            <div>
              <label>
                To:
                <select
                  name="to_currency"
                  id="to_currency"
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="AUD">AUD</option>
                </select>
              </label>
            </div>
          </div>

          <button
            disabled={loading || amount <= 0}
            onClick={handleConvertCurrency}
          >
            {loading ? "Converting.." : "Convert"}
          </button>
        </div>
        {convertedAmount && !error && (
          <div className="result">
            <hr />
            <h3>Converted Amount:</h3>
            <p>
              {amount} {fromCurrency} = {convertedAmount.toFixed(2)}{" "}
              {toCurrency}
            </p>
          </div>
        )}
        {error && (
          <div className="error">
            <hr />
            <h3>Error:</h3>
            <p>{error.message || String(error)}</p>
          </div>
        )}
      </section>
      <footer className="footer">
        <span>Designed by Suyash</span>
      </footer>
    </>
  );
};

export default App;
