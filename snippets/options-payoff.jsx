export const OptionsPayoff = () => {
  const [choice, setChoice] = useState(0);
  const [price, setPrice] = useState(2700);

  // BEGIN PAYOFF MODEL
  // Each leg is [signed quantity, strike]. One unit covers 1 ETH.
  // Cash is the net opening cash flow, including any entry costs.
  const examples = [
    ["Bullish", "Long Call", -100, [[1, 2500]], []],
    ["Bullish", "Bull Call Spread", -65, [[1, 2500], [-1, 2700]], []],
    ["Bullish", "Bull Put Spread", 70, [], [[1, 2300], [-1, 2500]]],
    ["Bearish", "Long Put", -100, [], [[1, 2500]]],
    ["Bearish", "Bear Put Spread", -65, [], [[-1, 2300], [1, 2500]]],
    ["Bearish", "Bear Call Spread", 70, [[-1, 2500], [1, 2700]], []],
    ["Volatile", "Long Straddle", -200, [[1, 2500]], [[1, 2500]]],
    ["Volatile", "Long Strangle", -120, [[1, 2600]], [[1, 2400]]],
    ["Volatile", "Reverse Iron Condor", -80, [[1, 2600], [-1, 2800]], [[-1, 2200], [1, 2400]]],
    ["Volatile", "Short Butterfly", 60, [[-1, 2300], [2, 2500], [-1, 2700]], []],
    ["Neutral", "Long Butterfly", -60, [[1, 2300], [-2, 2500], [1, 2700]], []],
    ["Neutral", "Iron Condor", 80, [[-1, 2600], [1, 2800]], [[1, 2200], [-1, 2400]]],
    ["Neutral", "Iron Butterfly", 140, [[-1, 2500], [1, 2700]], [[1, 2300], [-1, 2500]]],
    ["Yield", "Sell Puts", 60, [], [[-1, 2400]]],
  ];
  const [view, name, cash, calls, puts] = examples[choice];
  const net = (p) => cash
    + calls.reduce((sum, [qty, k]) => sum + qty * Math.max(0, p - k), 0)
    + puts.reduce((sum, [qty, k]) => sum + qty * Math.max(0, k - p), 0);
  // Only the drawn window is cropped. Include zero for the full put risk.
  const strikes = [...new Set([...calls, ...puts].map(leg => leg[1]))].sort((a,b) => a - b);
  const knots = [0, ...strikes, 3100];
  const results = knots.map(net);
  const loss = -Math.min(...results);
  const gain = calls.reduce((sum, leg) => sum + leg[0], 0) > 0 ? Infinity : Math.max(...results);
  const roots = [];
  for (let i = 1; i < knots.length; i++) {
    const a = results[i - 1], b = results[i];
    if (a * b < 0) roots.push(knots[i - 1] + (knots[i] - knots[i - 1]) * a / (a - b));
    if (b === 0) roots.push(knots[i]);
  }
  // END PAYOFF MODEL

  const usd = n => "$" + Math.abs(n).toLocaleString("en-US");
  const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + usd(n);
  const points = [1900, ...strikes, ...roots, 3100].sort((a,b) => a - b);
  const top = Math.max(...points.map(net));
  const bottom = Math.min(...points.map(net));
  const x = p => (p - 1900) / 12;
  const y = n => 8 + 84 * (top - n) / (top - bottom);
  const pnl = net(price);
  const settlement = pnl - cash;
  const tone = n => n > 0 ? "#52e3b1" : n < 0 ? "#ff8398" : "#f2f6ff";
  const legs = (list, kind) => list.map(([qty, k]) =>
    (qty > 0 ? "Buy " : "Sell ") + (Math.abs(qty) === 2 ? "2 × " : "") + usd(k) + " " + kind
  );
  return (
    <div className="not-prose cove-payoff" role="group" aria-label="Example ETH options at expiry">
      <div className="cop-views" role="group" aria-label="Market view">
        {["Bullish", "Bearish", "Volatile", "Neutral", "Yield"].map(v =>
          <button type="button" key={v} aria-pressed={v === view}
            onClick={() => setChoice(examples.findIndex(row => row[0] === v))}>{v}</button>
        )}
      </div>
      <div className="cop-pick">
        <div className="cop-select">
          <select aria-label="Strategy" value={choice} onChange={e => setChoice(Number(e.target.value))}>
            {examples.map(([v, title], i) => v === view &&
              <option key={title} value={i}>{title}</option>)}
          </select>
        </div>
        <span>{cash < 0 ? "Paid " : "Received "}<b>{usd(cash)}</b></span>
      </div>
      <div className="cop-legs">{[...legs(puts,"put"), ...legs(calls,"call")].join("  ·  ")}</div>
      <div className="cop-readout" aria-live="polite" aria-atomic="true">
        <div>ETH at expiry<b>{usd(price)}</b></div>
        <div>Net PnL<b style={{color:tone(pnl)}}>{signed(pnl)}</b></div>
      </div>
      <div className="cop-plot" role="img" aria-label={name + " at " + usd(price) + " returns a net result of " + signed(pnl)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">
          {[0, 25, 50, 75, 100].map(t => <line key={t} x1={t} x2={t} y1="0" y2="100"
            stroke="#2b384c" vectorEffect="non-scaling-stroke" />)}
          <line x1="0" x2="100" y1={y(0)} y2={y(0)} stroke="#8999ae" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          {points.slice(1).map((b, i) => {
            const a = points[i];
            const color = tone(net((a+b)/2));
            return <g key={i}>
              <polygon points={[[x(a),y(0)],[x(a),y(net(a))],[x(b),y(net(b))],[x(b),y(0)]].map(pair=>pair.join(",")).join(" ")} fill={color} fillOpacity="0.13" />
              <line x1={x(a)} x2={x(b)} y1={y(net(a))} y2={y(net(b))}
                stroke={color} strokeWidth="2.7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          })}
          <line x1={x(price)} x2={x(price)} y1="0" y2="100" stroke="#81bbff" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </svg>
        {[top,0,bottom].map(v => <span className="cop-tick" key={v} style={{top:y(v)+"%",color:tone(v)}}>{signed(v)}</span>)}
        {roots.map(r => <span className="cop-dot" key={r} style={{left:x(r)+"%",top:y(0)+"%"}} />)}
        <span className="cop-dot cop-active" style={{left:x(price)+"%",top:y(pnl)+"%"}} />
        <input aria-label="ETH settlement price in dollars" type="range" min="1900" max="3100" step="5"
          value={price} aria-valuetext={usd(price)} onChange={e => setPrice(Number(e.target.value))} />
        <div className="cop-axis"><span>$1,900</span><span>$2,500</span><span>$3,100</span></div>
      </div>
      <div className="cop-breakdown">
        {settlement < 0 ? "You owe " : "You receive "}<b>{usd(settlement)}</b> at expiry.
        {" "}{cash < 0 ? "Subtract the " : "Add the "}{usd(cash)} {cash < 0 ? "you paid" : "opening credit"}{" "}
        {pnl === 0 ? "to break even." : "for a " + usd(pnl) + (pnl < 0 ? " loss." : " profit.")}
      </div>
      <div className="cop-stats">
        <div>Max loss<b style={{color:tone(-1)}}>{usd(loss)}</b></div>
        <div>Max profit<b style={{color:tone(1)}}>{gain === Infinity ? "No cap" : usd(gain)}</b></div>
        <div>Breakeven{roots.length > 1 ? "s" : ""}
          <div className="cop-roots">{roots.map(r =>
            <button type="button" key={r} onClick={() => setPrice(r)}>{usd(r)}</button>)}</div>
        </div>
      </div>
    </div>
  );
};
