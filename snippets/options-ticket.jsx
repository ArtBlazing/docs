export const OptionsTicket = () => {
  const [price, setPrice] = useState(1520);
  // Use the rounded fill shown on the receipt above, never the preview.
  const strike = 1500;
  const paid = 450;
  const cents = Math.max(0, price - strike) * 15;
  const profit = cents - paid;
  const money = n => (n < 0 ? "−" : "") + "$" + (Math.abs(n) / 100).toFixed(2);
  const dollars = n => "$" + n.toLocaleString("en-US");
  return (
    <div className="not-prose cove-lesson" role="group" aria-label="Try the filled ETH call at expiry">
      <div className="ol-tag">Example at expiry · 0.15 ETH</div>
      <div className="ol-pane">
        <div className="ol-line"><span>ETH settlement price</span><b>{dollars(price)}</b></div>
        <input type="range" min="1400" max="1700" step="1" value={price} aria-label="ETH settlement price"
          aria-valuetext={dollars(price)} style={{ width: "100%", height: 40, cursor: "pointer", accentColor: "#69bfef" }}
          onChange={event => setPrice(Number(event.target.value))} />
        <div className="ol-grid" style={{ marginTop: 0 }}>
          {[1500, 1520, 1530, 1600].map(n => (
            <button type="button" key={n} aria-pressed={price === n} onClick={() => setPrice(n)}>{dollars(n)}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="ol-line"><span>Above the $1,500 strike</span><b>{dollars(Math.max(0, price - strike))}</b></div>
          <div className="ol-line"><span>Payout for 0.15 ETH</span><b>{money(cents)}</b></div>
          <div className="ol-line"><span>Already paid</span><b>{money(-paid)}</b></div>
          <div className="ol-line"><span>Net result</span>
            <b className={profit > 0 ? "ol-positive" : profit < 0 ? "ol-negative" : ""}>{profit > 0 ? "+" : ""}{money(profit)}</b>
          </div>
          <div className="ol-note">{price <= strike ? "At or below the strike the call expires worthless. You lose the $4.50 you paid." :
            profit < 0 ? "The call pays out, but the payout falls short of the $4.50 cost." :
            profit === 0 ? "You recover exactly what you paid using the rounded numbers on the receipt." :
            "You keep the part of the payout above your $4.50 cost."}</div>
        </div>
      </div>
    </div>
  );
};
