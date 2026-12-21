export const OptionNumbers = () => {
  const [picked, setPicked] = useState(0);
  const [budget, setBudget] = useState(100);
  const items = [
    ["In USD", "$100", "Your spending limit", "You chose how much you’re willing to spend on this call. Cove works out the size that fits. Selecting the amount only updates the preview."],
    ["Buy call", "$145", "The strike", "This is the ANT price above which the call starts paying at expiry. It tells you nothing about the amount you’ll spend today."],
    ["Max loss", "$98.15", "What you could lose", "This is the most the previewed purchase can cost. If the call expires with no payout, you lose what you actually spent. Check Spent after a fill."],
    ["Breakeven", "$152.01", "The price that covers the cost", "The preview estimates a cost of about $7.01 per unit. Add that to the $145 strike. At expiry you need ANT above roughly $152.01 to make a profit."],
    ["Expiry", "31 Dec", "When the option ends", "If you still hold the call, Derive calculates the payout at expiry. Check the time in UTC on your own ticket. Different markets can end at different times."],
    ["Balance", "Not enough", "No order has filled", "You can read a preview without enough available USDC. Choose a smaller amount or check the transfer screen. A deposit alone won’t open a position."],
  ];
  const count = Math.floor(budget / 7);
  return <section className="not-prose oc oc-numbers" aria-label="Read a sample ANT call">
    <div className="oc-top"><span>ANT · Long Call</span><span>Sample preview</span></div>
    <div className="oc-main">
      <div className="oc-caption">Tap a field to see what it means</div>
      <div className="oc-fields">
        {items.map(([label, amount],i) =>
          <button type="button" key={label} aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <span>{label}</span><b>{amount}</b>
          </button>)}
      </div>
      <div className="oc-explain" aria-live="polite">
        <b>{items[picked][2]}</b><p>{items[picked][3]}</p>
      </div>
      <details>
        <summary>How many units can I buy?</summary>
        <p>Try a separate example at a flat <b>$7 per unit</b>, including costs. Assume the smallest size is one unit. Change your budget.</p>
        <div className="oc-actions">{[50,100,150].map(n => <button type="button" key={n} aria-pressed={budget === n} onClick={() => setBudget(n)}>{'$'}{n}</button>)}</div>
        <div className="oc-sum" aria-live="polite">
          <div className="oc-line"><span>Size that fits</span><b>{count} units</b></div>
          <div className="oc-line"><span>{count} × $7</span><b>${count * 7} spent</b></div>
          <div className="oc-line"><span>Unused budget</span><b>${budget - count * 7}</b></div>
        </div>
        <p>In Telegram, tap <b>In USD</b> to see size choices in <b>ANT</b>. Check the size on <b>Open</b> when available. Only the <b>Opened</b> receipt confirms the filled size.</p>
      </details>
    </div>
  </section>;
};
