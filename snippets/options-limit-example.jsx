export const OptionsLimitExample = () => {
  const [limit, setLimit] = useState(100);
  const [qty, setQty] = useState(1);
  const [placed, setPlaced] = useState(false);
  const [end, setEnd] = useState(2550);
  const ask = 100;
  const strike = 2500;
  const money = n => n.toLocaleString("en-US", {maximumFractionDigits: 2}) + " USDT";
  const premium = ask * qty;
  const payout = Math.max(end - strike, 0) * qty;
  const pnl = payout - premium;
  const line = (k, v, tone = "") => <div className="ol-line"><span>{k}</span><b className={tone}>{v}</b></div>;
  const group = (name, values, active, pick) => (
    <div role="group" aria-label={name} className="ol-grid">{values.map(n =>
      <button key={n} type="button" aria-pressed={n === active} onClick={() => pick(n)}>{n.toLocaleString("en-US")}</button>
    )}</div>
  );
  return (
    <div className="not-prose cove-lesson" role="group" aria-label="Sample Binance limit order">
      <div className="ol-tag">Practice only · No exchange connection</div>
      <div className="ol-pane">
        <div className="ol-label">ETH · 2,500 Call · 7 days</div>
        {!placed ? <>
          {line("Buy · Limit", "Ask 100 USDT")}
          <div className="ol-note">Price · USDT per ETH</div>
          {group("Limit price", [90,100], limit, setLimit)}
          <div className="ol-note">Amount · ETH</div>
          {group("Amount", [0.1,0.5,1], qty, setQty)}
          <div aria-live="polite">{line("Maximum premium",money(limit * qty))}</div>
          <button type="button" className="ol-next" onClick={()=>setPlaced(true)}>Place sample buy</button>
        </> : limit < ask ? <>
          <div role="status">
            {line("Open Orders", "Waiting")}
            {line("Filled", "0 ETH")}
            <div className="ol-note">You offered 90 USDT per ETH. The cheapest seller wants 100. Nothing has filled and you have no position. Cancel this example order to try another limit.</div>
          </div>
          <button type="button" className="ol-next" onClick={()=>setPlaced(false)}>Cancel sample order</button>
        </> : <>
          {line("Positions", "Long · " + qty + " ETH", "ol-positive")}
          {line("Premium paid",money(premium))}
          <div className="ol-note">This sample filled at 100. Pick the ETH settlement price in USDT.</div>
          {group("ETH at expiry", [2450,2550,2600,2700], end, setEnd)}
          <div aria-live="polite">
            {line("Payout",money(payout))}
            {line("Result before fees", (pnl>0?"+":"") + money(pnl),pnl < 0 ? "ol-negative" : pnl > 0 ? "ol-positive" : "")}
            <div className="ol-note">{end <= strike ? "The call expires worthless. You lose the premium." : money(end - strike) + " above the strike × " + qty + " ETH gives " + money(payout) + ". Subtract the " + money(premium) + " premium."}</div>
          </div>
          <button type="button" className="ol-next" onClick={()=>{setPlaced(false);setEnd(2550)}}>Try another order</button>
        </>}
      </div>
    </div>
  );
};
