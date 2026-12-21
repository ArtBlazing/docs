export const OptionsPayoff = () => {
  const [choice, setChoice] = useState(0);
  const [price, setPrice] = useState(2600);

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
  // Keep the final price fixed as the reader compares strategies.
  const views = [
    ["Bullish","Up","You expect ETH to rise. Buying a call pays for upside. Some bullish trades can also profit if the price stays flat."],
    ["Bearish","Down","You expect ETH to fall. Buying a put gives you a payout below its strike. A small drop might not cover what you paid."],
    ["Volatile","Big move","You expect a large move but don’t know which way. What matters at expiry is where ETH finishes. A spike that reverses can leave a loss."],
    ["Neutral","Near $2,500","You expect ETH to stay near a target or inside a range. You can profit even if ETH barely moves. A large move can hurt."],
    ["Yield","Above a floor","You agree to cover a fall below a chosen price in return for a payment today. The payment is limited. The potential loss can be much larger."],
  ];
  const lessons = [
    ["Pay $100 for a call at $2,500. Each dollar above $2,500 pays $1. The first $100 of that payout recovers your cost.", "At $2,600 you get $100 back and break even. At $2,500 or less you lose $100."],
    ["Buy the $2,500 call and sell the $2,700 call. Selling the higher call cuts your cost to $65 and gives away any rise beyond $2,700.", "At $2,700 the $200 payout leaves $135 profit. Even at $3,000 you keep the same $135."],
    ["Sell a $2,500 put and buy a $2,300 put as protection. You receive $70 for covering the first $200 of a fall.", "At $2,500 you keep $70. At $2,300 you owe $200, so you lose $130 after the credit."],
    ["Pay $100 for a $2,500 put. Each dollar below $2,500 pays $1. A rise leaves the put with no payout.", "At $2,300 the put pays $200, leaving $100 profit. At $2,500 or more you lose $100."],
    ["Buy the $2,500 put and sell the $2,300 put. This costs $65. Below $2,300 the two puts offset further moves.", "At $2,300 you get $200 back and make $135. A deeper fall pays no more."],
    ["Sell the $2,500 call, then buy a $2,700 call to cap what you could owe. You receive $70.", "At $2,500 you keep $70. At $2,700 the calls cost you $200 in total, so you lose $130."],
    ["Buy a call and a put at $2,500. One pays on a rise, the other on a fall. Together they cost $200.", "At $2,800 or $2,200 one side pays $300 and you make $100. At $2,500 both pay zero and you lose $200."],
    ["Buy a $2,400 put and a $2,600 call for $120 total. This costs less than the straddle here, but the price must move further.", "At $2,800 the call pays $200, leaving $80. At any finish from $2,400 to $2,600 you lose $120."],
    ["Buy the $2,400 put and $2,600 call. Sell a lower put and a higher call to reduce the cost to $80 and cap both payouts.", "At $2,200 or $2,800 the combined payout is $200 and you make $120. In the middle you lose $80."],
    ["Sell the $2,300 and $2,700 calls and buy two $2,500 calls. You get $60 now and want ETH to finish far from the middle.", "At $2,500 you owe $200 and lose $140 after the credit. At $2,300 or $2,700 you keep $60."],
    ["Buy the $2,300 and $2,700 calls and sell two $2,500 calls. This costs $60. You want ETH to finish close to $2,500.", "At $2,500 the lower call pays $200 and you make $140. At $2,300 or $2,700 you lose $60."],
    ["Sell a $2,400 put and $2,600 call. Buy a $2,200 put and $2,800 call to limit losses. You get $80 for taking this risk.", "Anywhere from $2,400 to $2,600 you keep $80. At $2,800 or $2,200 you owe $200, leaving a $120 loss."],
    ["Sell a call and put at $2,500. Buy a put at $2,300 and a call at $2,700 to cap losses. The credit is $140.", "At $2,500 you keep $140. At $2,300 or $2,700 you owe $200 and lose $60 overall."],
    ["Sell a put at $2,400. You receive $60. Below $2,400 you owe $1 for every $1 of the drop. The cash is set aside to cover this.", "At $2,400 or higher you keep $60. At $2,000 you owe $400 and lose $340. At zero you lose $2,340."],
  ];
  const lock = Math.max(0, loss + cash);
  const preset = view === "Yield" ? [2000,2340,2400,2500] : [2200,2300,2500,2600,2700,2800];
  const amounts = (list, kind) => list.map(([qty,k]) => {
    const value = qty * Math.max(0, kind === "call" ? price-k : k-price);
    return <div key={kind+k} className="cop-equation"><span>{qty > 0 ? "Buy" : "Sell"} {Math.abs(qty) === 2 ? "2 × " : ""}{usd(k)} {kind}</span><b>{signed(value)}</b></div>;
  });
  return (
    <div className="not-prose cove-payoff" role="group" aria-label="Example ETH options at expiry">
      <div className="cop-label">1 · ETH starts at $2,500. What do you expect?</div>
      <div className="cop-views" role="group" aria-label="Market view">
        {views.map(([v,reason]) =>
          <button type="button" key={v} aria-pressed={v === view} aria-label={v}
            onClick={() => setChoice(examples.findIndex(row => row[0] === v))}><b>{v}</b><span>{reason}</span></button>
        )}
      </div>
      <p className="cop-note">{views.find(row => row[0] === view)[2]}</p>
      <div className="cop-label">2 · {view === "Yield" ? "How Sell Puts works" : "Choose a strategy"}</div>
      {view !== "Yield" && <div className="cop-views cop-choices" role="group" aria-label="Strategy">
        {examples.map(([v, title],i) => v === view &&
          <button type="button" aria-pressed={i === choice} key={title} onClick={() => setChoice(i)}>{title}</button>)}
      </div>}
      <div className="cop-guide" aria-live="polite">
        <p>{lessons[choice][0]}</p>
        <div className="cop-equation"><span>{cash < 0 ? "You pay" : "You receive"}</span><b>{usd(cash)}</b></div>
        {lock > 0 && <div className="cop-equation"><span>Cash locked, including credit</span><b>{usd(lock)}</b></div>}
        <div className="cop-equation"><span>Most you can lose</span><b style={{color:tone(-1)}}>{usd(loss)}</b></div>
      </div>
      <div className="cop-label">3 · Pick the final ETH price</div>
      <div className="cop-views cop-prices" role="group" aria-label="Example final prices">
        {preset.map(n => <button type="button" key={n} onClick={() => setPrice(n)} aria-pressed={price === n}>{usd(n)}</button>)}
      </div>
      <div className="cop-readout" aria-live="polite" aria-atomic="true">
        <div>ETH at expiry<b>{usd(price)}</b></div>
        <div>{pnl < 0 ? "Loss" : pnl > 0 ? "Profit" : "Break even"}<b style={{color:tone(pnl)}}>{signed(pnl)}</b></div>
      </div>
      <div className="cop-breakdown">
        {settlement < 0 ? "You owe " : "You get back "}<b>{usd(settlement)}</b> at expiry.
        {" "}{cash < 0 ? "Subtract the " : "Add the "}{usd(cash)} {cash < 0 ? "you paid" : "opening credit"}{" "}
        {pnl === 0 ? "to break even." : "for a " + usd(pnl) + (pnl < 0 ? " loss." : " profit.")}
      </div>
      <details className="cop-details">
        <summary>Show each part of the calculation</summary>
        <div className="cop-equation"><span>Opening {cash < 0 ? "cost" : "credit"}</span><b>{signed(cash)}</b></div>
        {amounts(puts,"put")}{amounts(calls,"call")}
        <div className="cop-equation"><span>Final result</span><b style={{color:tone(pnl)}}>{signed(pnl)}</b></div>
        <p>Each row covers 1 ETH unless marked ×2. A bought option can pay you. A sold option can cost you money. Locked cash is released after settling what you owe.</p>
      </details>
      <p className="cop-note"><b>Compare two outcomes. </b>{lessons[choice][1]}</p>
      <div className="cop-label">4 · Move the slider to explore {name}</div>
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
