export const OptionWalkthrough = () => {
  // A local rehearsal of one historical call. Each choice only moves the lesson.
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");
  const [help, setHelp] = useState(false);
  const [amount, setAmount] = useState("");
  const box = useRef(null);
  const field = useRef(null);
  const prompt = useRef(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const target = index === 6 ? field.current : prompt.current;
    target?.focus({ preventScroll: true });
  }, [index]);
  const next = i => {
    moved.current = i !== index;
    setIndex(i);
    setNote("");
    setHelp(false);
    setAmount("");
    if (box.current && box.current.getBoundingClientRect().top < 95)
      box.current.scrollIntoView({ block: "start" });
  };
  const phases = [["Build",0],["Open",7],["Sell",10],["Verify",13]];
  const phase = phases.filter(([,start]) => index >= start).length - 1;
  const dismiss = "Plain Close hides the panel. Your position stays open.";
  const steps = [
    ["Where do I find ETH?", "You sent /options. Choose the category that contains Ethereum.", "Options · 21 markets",
      ["All","Crypto","Stocks","Other"],1,
      ["All also includes ETH. Try narrowing the list to crypto first.","","Stocks includes markets like NVDA. ETH is a cryptocurrency.","Other is for markets like oil and indices. Look for crypto."]],
    ["Choose the market", "You want an option linked to the price of ETH. Tap its ticker.", "Crypto · Top",
      ["$BTC","$ETH","$SOL","$HYPE"],1,"That would open a different market. Find the button marked $ETH."],
    ["Which way do you expect ETH to move?", "For this example, imagine you expect a rise. Choose the matching view.", "ETH · $1,425",
      ["Bullish","Bearish","Volatile","Neutral","Yield"],0,
      ["","Bearish is for a fall. Here you expect a rise.","Volatile is for a large move in either direction. Here you expect a rise.","Neutral is for a narrow range. Here you expect a rise.","Yield involves selling a put and locking cash. Here you want to buy a call."]],
    ["When does the call end?", "Long Call is selected. Pick the expiry one week after 18 Dec, the date of this example.", "ETH · Long Call ▾     /     Expiry",
      ["19 Dec (1d)","25 Dec (7d)","1 Jan (14d)"],1,"The number in brackets is the time left. Look for seven days."],
    ["Where does the payout start?", "Choose a strike of $1,500. At expiry you get a payout only above that price.", "25 Dec · Buy call",
      ["$1,400","$1,500","$1,600"],1,"That changes the price where the payout starts. Use $1,500 to follow the example."],
    ["How do I spend up to $5?", "In USD is selected. The presets are too high. Find the button for a custom dollar budget.", "In USD",
      ["$50","$100","Max","$x"],3,"That chooses a different budget. The x lets you enter your own amount."],
    ["Enter your budget", "Type 5. Sending a number updates the preview. It leaves your balance alone.", "Send an amount in USD",
      ["Send ➤"],0,"Enter 5 for this example. In the bot, other amounts can give a different size."],
    ["Check before opening", "This call covers an estimated 0.16 ETH and can cost up to $4.79. Tap the practice order to see what filled.", "ETH · $1,500 call · 25 Dec",
      ["Open Long Call · 0.16 ETH · $4.79","Close"],0,
      "Close dismisses the quote. To see the practice receipt, choose Open."],
    ["What did you actually pay?", "The price changed before execution. Use the receipt to find your total cost.", "✓ Opened ETH Long Call",
      ["$5.00","$4.79","$4.50"],2,
      ["$5 was your budget. Read Spent for the actual cost.","$4.79 was the preview limit. Read Spent on the receipt.",""]],
    ["Find your position", "You spent $4.50 for a call covering 0.15 ETH. Where can you see what it’s worth now?", "✓ Opened ETH Long Call",
      ["View position","Close"],0,"Close hides this receipt. Tap View position or use /positions → Options in Telegram."],
    ["Choose a full sale", "Closing starts at 50% in this example. Select the entire position. This only changes your selection.", "Closing · 50% selected",
      ["25%","50%","75%","100%"],3,"That would leave part of the call open. Choose the full amount."],
    ["Refresh the estimate", "You have the whole call selected. A few minutes have passed. Get a new estimate before you decide.", "Closing · 100% selected",
      ["Refresh","Close"],0,dismiss],
    ["Which button sells the call?", "The red button shows an estimate. In Telegram it can submit a real sale in one tap. Here you’re practicing.", "ETH · $1,500 call · 25 Dec",
      ["Close 100% · ~$5.68","Close"],0,dismiss],
    ["How much came back?", "After Executing transaction…, wait for Closed. Which amount went back to the Options balance?", "✓ Closed 100% of ETH Long Call",
      ["$5.68","$4.68","$0.18"],1,
      ["That was the estimate. Look at Received on the final message.","","That’s the profit after the $4.50 cost. Received includes the cost you recovered."]],
    ["Check that the sale is complete", "You paid $4.50 and got $4.68 back. That leaves $0.18 profit. Open the list to verify the position is gone.", "✓ Closed 100% · +$0.18",
      ["/positions → Options"],0,""],
    ["You closed the whole call", "This example had one position. If you have other trades, check that this specific row is gone. The USDC stays in Options.", "No open options positions",
      [],0,""],
  ];
  const [title, body, heading, choices, correct, why] = steps[index];
  const choose = i => {
    if (index === 6 && !/^5([.]0{1,2})?$/.test(amount.trim())) {
      setNote(why);
      field.current?.focus();
      return;
    }
    if (i !== correct) return setNote(Array.isArray(why) ? why[i] : why);
    next(index + 1);
  };
  const line = (k,v) => <div className="oc-line"><span>{k}</span><b>{v}</b></div>;
  return <section ref={box} className="not-prose oc oc-walk" aria-label="Guided ETH call practice">
    <div className="oc-top"><span>Practice only · No orders</span><span>{index + 1} / {steps.length}</span></div>
    <div className="oc-steps" role="group" aria-label="Jump to a step">
      {phases.map(([label,i],n) => <button key={i} type="button" aria-pressed={phase === n} onClick={() => next(i)}>{label}</button>)}
    </div>
    <div className="oc-main" data-step={index}>
      <div aria-live="polite" aria-atomic="true">
        <strong className="oc-title" ref={prompt} tabIndex={-1}>{title}</strong>
        <p>{body}</p>
      </div>
      <div className="oc-demo">
        <b>{heading}</b>
        {index === 7 && <>{line("Max loss","$4.79")}{line("Breakeven at expiry","$1,530")}</>}
        {(index === 8 || index === 9) && <>{line("Spent","$4.50")}{line("Position","0.15 ETH at $29.97 per unit")}</>}
        {index === 10 && line("Close 50%","~$2.13")}
        {index === 11 && line("Close 100%","~$4.29")}
        {index === 12 && <>{line("Paid","$4.50")}{line("Worth","$5.69")}</>}
        {index === 13 && <>{line("Closed","0.15 ETH")}{line("Received","$4.68")}{line("Profit","+$0.18")}</>}
        {index === 15 && line("Asset","All")}
        {index === 6 && <input type="text" inputMode="decimal" maxLength={8} autoComplete="off" ref={field}
          aria-label="Practice budget in USD" placeholder="Enter budget" value={amount}
          onChange={event => { setAmount(event.target.value); setNote(""); }}
          onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); choose(0); } }} />}
        <div className={"oc-actions " + ([1,2,5,7,12].includes(index) ? "oc-stack" : "")}>
          {choices.map((choice,i) => <button key={index+"-"+i} type="button"
            className={(index === 7 && !i ? "oc-open" : index === 12 && !i ? "oc-sell" : "") + (help && i === correct ? " oc-target" : "")}
            onClick={() => choose(i)}>{choice}</button>)}
        </div>
      </div>
      {(note || help) && <div role="status" className="oc-explain">{note} {help && <b>{index === 6 ? "Type 5, then tap Send." : "Tap “" + choices[correct] + "”."}</b>}</div>}
    </div>
    <div className="oc-nav">
      <button type="button" onClick={() => next(index ? index-1 : 0)} disabled={index === 0}>Back</button>
      {index < 15 && <button type="button" onClick={() => setHelp(!help)}>{help ? "Hide hint" : "Show me"}</button>}
      {index === 15 ? <a href="#1-open-options-in-telegram" className="oc-primary">See the screenshots ↓</a> :
        <button type="button" onClick={() => next(0)}>Restart</button>}
    </div>
  </section>;
};
