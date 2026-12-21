export const FirstCall = () => {
  const [step, setStep] = useState(0);
  const [price, setPrice] = useState(1520);
  const [held, setHeld] = useState(false);
  const [answer, setAnswer] = useState(null);
  const panel = useRef(null);
  const change = next => {
    setStep(next);
    if (next === 3) setAnswer(null);
    if (panel.current && panel.current.getBoundingClientRect().top < 90)
      panel.current.scrollIntoView({ block: "start" });
  };
  // Alternative expiry for the guide's 0.15 ETH position. Currency math in cents.
  const above = Math.max(price - 1500, 0);
  const payout = above * 15;
  const net = payout - 450;
  const usd = n => "$" + n.toLocaleString("en-US");
  const cash = n => "$" + (Math.abs(n) / 100).toFixed(2);
  const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + cash(n);
  const color = n => n > 0 ? "oc-win" : n < 0 ? "oc-loss" : "";
  const result = net === 0 ? "Break even" : net > 0 ? "Profit" : "Loss";
  const labels = ["The call", "The math", "Sell early", "Check"];
  const answers = [
    ["$0", "At $1,520 the call pays $3. You still have to subtract the $4.50 you spent."],
    ["−$1.50", "Exactly. The call paid $3, which left you $1.50 short of the $4.50 cost."],
    ["+$3.00", "That’s the payout. Subtract the $4.50 cost to find your result."],
  ];
  const prices = <div className="oc-actions" role="group" aria-label="Choose the final ETH price">
    {[1500,1520,1530,1600].map(n => <button type="button" key={n} aria-pressed={price === n} onClick={() => setPrice(n)}>{usd(n)}</button>)}
  </div>;
  const row = (title, amount, tone = "") => <div className="oc-line"><span>{title}</span><b className={tone}>{amount}</b></div>;
  return <section className="not-prose oc oc-start" aria-label="Your first call, four steps" ref={panel}>
    <div className="oc-top"><span>ETH call · Example</span><span>Step {step+1} of 4</span></div>
    <div className="oc-steps" role="group" aria-label="Choose a lesson">
      {labels.map((label,i) => <button type="button" key={i} aria-pressed={step === i} onClick={() => change(i)}>{label}</button>)}
    </div>
    <div className="oc-main" aria-live="polite">
      {step === 0 && <>
        <strong className="oc-title">What does $4.50 buy me?</strong>
        <p>A <b>call</b> on 0.15 ETH. It pays you $0.15 for every $1 above <b>$1,500</b> on 25 Dec. You can lose the full $4.50.</p>
        <div className="oc-caption">Pick the final ETH price</div>
        {prices}
        <div className="oc-totals">
          <div>You paid<b>$4.50</b></div>
          <div>You get back<b>{cash(payout)}</b></div>
          <div>{result}<b className={color(net)}>{signed(net)}</b></div>
        </div>
        <p className="oc-explain">{!above ? "ETH needs to finish above $1,500 for this call to pay anything." :
          net < 0 ? "ETH finished above $1,500. You got some money back, but less than you paid." :
          !net ? "You got back exactly what you paid. This price is called the breakeven." :
          "After recovering the $4.50 cost, you have " + cash(net) + " left over."}</p>
      </>}
      {step === 1 && <>
        <strong className="oc-title">Where does the payout come from?</strong>
        <p>This call covers <b>0.15 ETH</b>. Each $1 above the $1,500 starting point, called the <b>strike</b>, pays you $0.15.</p>
        {prices}
        <div className="oc-sum">
          {row(usd(price) + " − $1,500", usd(above) + " above")}
          {row(usd(above) + " × 0.15 ETH", cash(payout) + " back")}
          {row(cash(payout) + " − $4.50", signed(net), color(net))}
        </div>
        <p className="oc-explain">To recover $4.50 you need a $30 rise above the strike. That puts <b>breakeven at $1,530</b> on the end date, or <b>expiry</b>.</p>
      </>}
      {step === 2 && <>
        <strong className="oc-title">Can I sell before the end?</strong>
        <p>Yes, if you get a quote that fills. Compare the sale in our guide with holding the same call until the end.</p>
        <div className="oc-actions">
          <button type="button" aria-pressed={!held} onClick={() => setHeld(false)}>Sold early</button>
          <button type="button" aria-pressed={held} onClick={() => setHeld(true)}>What if I held?</button>
        </div>
        <div className="oc-sum">
          {row(held ? "Imagine ETH finishes at" : "ETH at the sale", "$1,461")}
          {row(held ? "Payout at expiry" : "Received for the call", held ? "$0.00" : "$4.68")}
          {row("After the $4.50 cost", held ? "−$4.50" : "+$0.18", held ? "oc-loss" : "oc-win")}
        </div>
        <p className="oc-explain">{held ? "At the end, $1,461 is below the strike. The call pays zero. This is an alternative outcome." :
          "A buyer still had time for ETH to rise. We sold the entire call, so there was no later payout."}</p>
      </>}
      {step === 3 && <>
        <strong className="oc-title">Did you make money?</strong>
        <p>You paid <b>$4.50</b>. ETH finished at $1,520 and the call paid you <b>$3</b>. Pick your final result.</p>
        <div className="oc-actions">{answers.map(([label],i) =>
          <button type="button" key={label} aria-pressed={answer === i} onClick={() => setAnswer(i)}>{label}</button>)}</div>
        <p className="oc-explain">{answer === null ? "Payout is what you receive. Profit or loss includes what you spent." : answers[answer][1]}</p>
      </>}
    </div>
    <div className="oc-nav">
      {step > 0 && <button type="button" onClick={() => change(step-1)}>Back</button>}
      {step < 3 ? <button className="oc-primary" type="button" onClick={() => change(step+1)}>{["Show the math","Can I sell early?","Check my understanding"][step]} →</button> :
        <a className="oc-primary" href="/features/options-trading">Try the buttons →</a>}
    </div>
  </section>;
};
