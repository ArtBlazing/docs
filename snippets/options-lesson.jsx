export const OptionsLesson = () => {
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState("");
  const [action, setAction] = useState("");
  const [settles, setSettles] = useState(2550);
  const [share, setShare] = useState(50);
  const lesson = useRef(null);
  const stepChanged = useRef(false);
  useEffect(() => {
    if (!stepChanged.current || !lesson.current) return;
    stepChanged.current = false;
    const box = lesson.current.getBoundingClientRect();
    if (box.top < 126 || box.bottom > window.innerHeight) {
      lesson.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [step, action]);

  const steps = [
    ["Choose ETH", "Imagine ETH trades at $2,450. You think it will rise over the next week. Start with ETH."],
    ["Pick the direction", "Tap Bullish for a rise. Cove shows Long Call first. You pay up front for a payout if ETH ends above a price you choose."],
    ["Choose when it ends", "For this example, today is 18 Dec. Pick 25 Dec, seven days away. This is the expiry."],
    ["Set the strike", "Pick $2,500 under Buy call. At expiry you receive the part of the ETH price above that number."],
    ["Set a $100 budget", "Stay in USD and pick $100. In this example that buys one call covering 1 ETH. You do not receive an ETH coin."],
    ["Fund the Options balance", "The trade needs $100 and the Options balance is empty. Follow the transfer steps with sample funds."],
    ["Read the order before opening", "Check the date, size and maximum loss. Here the price needs to clear $2,600 by expiry for a profit."],
    ["Find your fill", "Opened means the trade filled. The receipt gives the actual size and cost. Tap View position to see your choices."],
    ["Close early or wait?", "Try both outcomes for the same $100 purchase. You can compare them as often as you like."],
  ];
  const go = n => {
    stepChanged.current = n !== step || action !== "";
    setHint("");
    setAction("");
    setStep(n);
    setShare(50);
    setSettles(2550);
  };
  const advance = () => go(step + 1);
  const change = a => { stepChanged.current = a !== action; setHint(""); setAction(a); };
  const usd = n => "$" + Math.abs(n).toLocaleString("en-US");
  const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + usd(n);
  const pnl = Math.max(0, settles - 2500) - 100;
  const result = 140 * share / 100;
  const choices = (options, answer, notes) => (
    <div className="ol-grid">
      {options.map((label, i) => <button key={label} type="button" className={label === answer ? "ol-target" : ""}
        onClick={() => label === answer ? advance() : setHint(notes[i])}>{label}</button>)}
    </div>
  );
  const row = (label, value, kind = "") => <div className="ol-line"><span>{label}</span><b className={kind}>{value}</b></div>;
  const submit = (label, fn = advance, danger = false) => (
    <button className={danger ? "ol-close" : "ol-next"} type="button" onClick={fn}>{label}</button>
  );
  return (
    <div className="not-prose cove-lesson" ref={lesson} role="group" aria-label="Guided ETH call example">
      <div className="ol-top">
        <span className="ol-tag">Practice only</span>
        <span>Step {step + 1} of {steps.length}</span>
        <button type="button" onClick={() => go(0)}>Restart</button>
      </div>
      <div className="ol-progress" aria-hidden="true">{steps.map(([title], i) =>
        <span key={title} className={i <= step ? "ol-lit" : ""} />)}</div>
      <div className="ol-guide" aria-live="polite" aria-atomic="true">
        <strong>{steps[step][0]}</strong>
        <div>{steps[step][1]}</div>
      </div>
      <div className="ol-pane">
        {step === 0 && <>
          <div className="ol-label">/options</div>
          {choices(["BTC", "ETH"], "ETH", ["BTC opens Bitcoin options. The example uses Ethereum, so pick ETH."])}
        </>}
        {step === 1 && <>
          <div className="ol-label">ETH · Pick a view</div>
          {choices(["Bullish", "Bearish", "Volatile", "Neutral", "Yield"], "Bullish",
            ["", "Bearish is for a fall. Here we expect a rise.", "Volatile is for a big move in either direction. Here we expect a rise.", "Neutral is for a finish in a range. Here we expect a rise.", "Yield sells a put and locks cash. Our example buys a call."])}
        </>}
        {step === 2 && <>
          <div className="ol-label">ETH · Long Call</div>
          {row("Strategy", "Long Call ▾")}
          {row("Expiry time", "08:00 UTC")}
          {choices(["19 Dec", "25 Dec", "1 Jan"], "25 Dec", ["That gives the call just one day. Choose a week for this example.", "", "That is two weeks away. More time usually costs more. Pick 25 Dec."])}
        </>}
        {step === 3 && <>
          <div className="ol-label">ETH · Long Call · 25 Dec</div>
          {row("ETH now", "$2,450")}
          {row("Strike row", "Buy call")}
          {choices(["$2,400", "$2,500", "$2,600"], "$2,500",
            ["$2,400 is already below the ETH price. A call at that strike usually costs more. Pick $2,500 here.", "", "A $2,600 strike needs a bigger rise to pay out. Pick $2,500 here."])}
        </>}
        {step === 4 && <>
          <div className="ol-label">ETH · $2,500 call · 25 Dec</div>
          {row("Amount mode", "In USD")}
          {choices(["$50", "$100", "$250"], "$100",
            ["A smaller budget buys less exposure at the same price. Use $100 for this example.", "", "That puts more money at risk than planned. Use $100."])}
        </>}
        {step === 5 && <>
          {!action && <>
            <div className="ol-label">ETH · Long Call</div>
            {row("Amount", "$100")}
            {row("Options balance", "$0 free")}
            {submit("Transfer to Options", () => change("transfer"))}
            <div className="ol-note">This opens the form. You have no position yet.</div>
          </>}
          {action === "transfer" && <>
            <div className="ol-label">Transfer to Options</div>
            {row("Wallet", "Main")}
            {row("On-chain", "$250")}
            {row("Options", "$0 free")}
            {submit("$x", () => change("amount"))}
            <div className="ol-note">Tap $x to enter a dollar amount.</div>
          </>}
          {action === "amount" && <>
            <div className="ol-label">Transfer to Options</div>
            {row("Example input", "150 USDC")}
            <div className="ol-note">This leaves room for the $100 trade. In Telegram, read the eligibility notice and Derive terms before your first transfer.</div>
            {submit("Confirm and add $150", () => change("funded"))}
          </>}
          {action === "funded" && <>
            <div className="ol-label">Example deposit complete</div>
            {row("Options balance", "$150 free", "ol-positive")}
            <div className="ol-note">Wait for this balance update in Telegram. Funding alone never buys the call.</div>
            {submit("Review the example order")}
          </>}
        </>}
        {step === 6 && <>
          <div className="ol-label">ETH · Long Call · 25 Dec</div>
          {row("Strike", "$2,500")}
          {row("Size", "1 ETH")}
          {row("Max loss", "$100", "ol-negative")}
          {row("Breakeven", "$2,600")}
          {row("Options balance", "$150 free")}
          <div className="ol-note">In Telegram the button below can spend real funds on the first tap. Here it only shows a sample fill.</div>
          {submit("Open Long Call · 1 ETH · $100")}
        </>}
        {step === 7 && <>
          <div className="ol-label ol-positive">Opened ETH Long Call</div>
          {row("Strike and expiry", "$2,500 · 25 Dec")}
          {row("Spent", "$100")}
          {row("Position", "Calls on 1 ETH")}
          {row("ETH price at entry", "$2,450")}
          {row("Free after entry", "$50")}
          {submit("View position")}
        </>}
        {step === 8 && <>
          <div className="ol-grid">
            <button type="button" aria-pressed={action !== "expiry"} onClick={() => change("")}>Close early</button>
            <button type="button" aria-pressed={action === "expiry"} onClick={() => change("expiry")}>At expiry</button>
          </div>
          {action === "expiry" ? <>
            <div className="ol-note">Choose the ETH settlement price on 25 Dec. You held the full call to expiry.</div>
            <div className="ol-grid">
              {[2450,2550,2600,2700].map(n => <button type="button" key={n} aria-pressed={n === settles}
                onClick={() => setSettles(n)}>{usd(n)}</button>)}
            </div>
            <div aria-live="polite">
              {row("Call payout", usd(pnl + 100))}
              {row("What you paid", "$100")}
              {row("Net result", signed(pnl), pnl < 0 ? "ol-negative" : pnl > 0 ? "ol-positive" : "")}
              <div className="ol-note">{settles <= 2500 ? "Below the strike the call pays nothing. You lose the premium." :
                pnl === 0 ? "The payout exactly covers the premium. You break even." :
                usd(settles) + " minus $2,500 pays " + usd(pnl + 100) + ". After the $100 cost you " + (pnl < 0 ? "lose " : "make ") + usd(pnl) + "."}</div>
            </div>
          </> : action === "closed" ? <>
            <div className="ol-label">Closed {share}% of ETH Long Call</div>
            {row("Received", usd(result))}
            {row("Cost of this part", usd(share))}
            {row("Realized PnL", signed(result - share), "ol-positive")}
            {row("Still open", (100 - share) / 100 + " ETH")}
            <div className="ol-note">{share === 100 ? "The trade is over. There is no further payout at expiry." : "Only this share has closed. The rest can still gain or lose value."}</div>
            {submit("Try another percentage", () => change(""))}
          </> : <>
            <div className="ol-note">Suppose you can sell the whole call for $140 net before expiry. Pick how much to close.</div>
            {row("Worth", "$140")}
            <div className="ol-grid">
              {[25,50,75,100].map(n => <button type="button" key={n} aria-pressed={n === share}
                onClick={() => setShare(n)}>{n}%</button>)}
            </div>
            {submit("Close " + share + "% · ~" + usd(result), () => change("closed"), true)}
            <div className="ol-note">In Telegram, the red button submits the exit. Plain Close at the bottom dismisses the panel.</div>
          </>}
        </>}
        {hint && <div role="status" className="ol-note">{hint}</div>}
      </div>
      <div className="ol-bottom">
        {step > 0 && <button type="button" onClick={() => {
          if(step === 5 && action) change(action === "funded" ? "amount" : action === "amount" ? "transfer" : "");
          else go(step-1);
        }}>← Back</button>}
        <span>No wallet connected</span>
      </div>
    </div>
  );
};
