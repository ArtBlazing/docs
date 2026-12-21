export const OptionControls = () => {
  // A lookup, separate from the simulator. No control here performs the named action.
  const groups = [
    ["Set up", [
      ["Market", "Choose what the option follows.", "Stocks → $NVDA opens options tied to NVDA. The number beside the ticker is the asset price. You haven’t bought any stock."],
      ["Bullish / Bearish", "Filter strategies by the move you expect.", "If ETH starts at $2,500 and you expect $2,800, Bullish shows strategies for a rise. Bearish shows ways to trade a fall. The view alone places no order."],
      ["Strategy ▾", "Change which options you buy or sell together.", "Under Bullish, Long Call gives you upside above one strike. Bull Call Spread sells a second call to reduce the cost and put a ceiling on gains."],
      ["Expiry", "Choose when the contract ends.", "25 Dec (7d) meant seven days from the day of our example. A longer date gives the price more time to move. The cost and available strikes can change."],
      ["Buy / Sell", "Each row is one part of the strategy. Its price is a strike.", "Buy call $1,500 pays on the part above $1,500 at expiry. Sell call $1,600 means you owe the part above $1,600. Together they cap the payout at $100 per unit."],
      ["Custom", "Request a specific expiry or strike.", "Enter 7d for about a week or 1500 for a strike. Read the actual date or price Cove selects from the available choices."],
      ["Reset strikes", "Return to automatic strike selection.", "If nobody quotes your custom $1,500 strike, try Reset strikes. The resulting quote may use different strikes. Check every row again."],
      ["How it works", "Open the explanation for the selected strategy.", "Under How Long Call works, look for where profit begins and what happens below the strike. You can read it before funding."],
      ["Sentiment", "Inspect market activity when the link is available.", "On the ETH screen this opens information about ETH options activity. A busy market alone cannot tell you where ETH will finish."],
    ]],
    ["Size", [
      ["In USD", "Set a dollar limit. The quantity can change.", "On our call a $5 budget previewed 0.16 ETH. After the quote moved, $4.50 bought 0.15 ETH. Read Position on the receipt."],
      ["In ETH", "Set a quantity instead. Tap In USD to switch.", "Request 0.15 ETH of exposure. At $30 per ETH that costs $4.50. Cove checks the displayed cost limit. The label follows the market, such as In BTC or In ANT."],
      ["$x / x ETH", "Type your own budget or quantity.", "Under In USD, tap $x and send 5 for a $5 budget. Under In ETH, use x ETH for a size such as 0.15. Sending the number updates the preview."],
      ["Max", "Size from the available Options balance.", "With $56.38 free, Max can put nearly all of it at risk. The final amount depends on size steps and a reserve. Use $x for a smaller limit."],
      ["Pay", "Choose the maximum risk for a strategy you pay to open.", "A $5 Long Call budget can produce a $4.79 spending limit. The actual amount spent is the maximum you can lose on that purchased call."],
      ["Get paid", "Receive a credit and set aside cash to cover losses.", "A spread that pays $70 and locks $200 uses $130 of your free funds. That $130 is at risk. For Sell Puts the amount sets secured cash instead."],
      ["Sell Puts", "Choose how much cash to secure against a drop.", "A $2,400 put with a $60 credit locks $2,400. You provide $2,340. If ETH settles at $2,000, you owe $400 and lose $340 after the credit."],
      ["Customize", "Change your own preset buttons and Options settings.", "Change a $50 Pay preset to $10. This changes a shortcut. It doesn’t resize an open position or guarantee that $10 meets the minimum."],
    ]],
    ["Order", [
      ["Free / Locked", "Free cash is available. Locked cash backs a position.", "If $200 of $500 cash is locked and there are no other holds, up to $300 is free. The balance total can also include the value of positions."],
      ["To Options", "Move USDC from the designated wallet into Options.", "A $10 transfer can fund a future $5 trade. Check the minimum and costs. Confirm and add on the first deposit starts a real transfer. Wait for the credit receipt."],
      ["To on-chain", "Return free funds to your wallet.", "After selling a call, the proceeds stay in Options. Switch the transfer direction to To on-chain. Check the amount and fees before confirming."],
      ["Refresh", "Update the quote or estimate on this screen.", "Our full-sale estimate changed from $4.29 to $5.68. Refresh didn’t sell anything. Check the latest numbers before you decide."],
      ["Open", "Submit an order with real USDC in Telegram.", "Open Long Call · 0.16 ETH · $4.79 shows a preview. It can submit immediately. Tap once only if you intend to buy. Wait for Opened."],
      ["Executing", "The order is being processed.", "Closing 100% reports what you requested. Wait for Closed. If the result is unclear, check /positions and your balance before trying again."],
      ["No fill", "This attempt did not execute.", "A failed purchase leaves you without that new position. A failed sale leaves the original position open. Review a new quote before retrying."],
      ["Share", "Send someone a strategy preview.", "The recipient chooses their own amount and sees a fresh price. Opening a shared link cannot place an order."],
    ]],
    ["Manage", [
      ["View position", "Check the trade you actually opened.", "Use the receipt or /positions → Options. Match the market, strikes and expiry. Paid $4.50 and Worth $3.72 means an estimated $0.78 loss before any earlier closes."],
      ["PnL", "Profit and loss tells you how the trade is doing.", "Pay $100, sell half for $70 and keep a half worth $40. You made $20 on the sold half. The rest is down $10. Overall you’re up $10."],
      ["Closing", "Choose how much of the existing position to exit.", "50% selects roughly half. A 15-lot position can sell 7 whole lots at 50%. Choose 100% to target the full remaining size."],
      ["Adding", "Increase the same trade.", "Tap Closing to switch when available. Adding 0.05 ETH to 0.15 ETH makes 0.20 ETH after a fill. Check the extra risk and review your exit levels."],
      ["x% / $x", "Set a custom exit share.", "Enter 25 for a quarter in x%. Where $x is offered, the bot converts a dollar amount to a share. Valid size increments can reduce the amount sold."],
      ["Close 100%", "The red button sends a real close request.", "The button estimated $5.68. Received was $4.68. Only the final receipt tells you what you got back or paid to close."],
      ["Close", "Dismiss the Telegram panel.", "If you tap the plain Close below TP/SL, the trade stays open. Find it again under /positions → Options."],
      ["TP/SL", "Ask Cove to try to exit at a profit or loss level.", "On a $100 paid call, a +25% take profit targets $125 of value. A −25% stop loss targets $75. Triggers watch the position and can fail to fill."],
      ["Off", "Remove an automatic exit after confirming.", "Choose Stop loss → Off and confirm. The take profit can stay active. Check /orders → Options to verify what remains."],
      ["Generate PnL", "Create a result card for review.", "Choose the full or percentage-only view. Check what’s visible before sharing. Creating a card leaves the position unchanged."],
    ]],
  ];
  const [tab, setTab] = useState(0);
  const [item, setItem] = useState(0);
  const [label, meaning, example] = groups[tab][1][item];
  return <section className="not-prose oc oc-controls" aria-label="Options button guide">
    <div className="oc-top"><span>Choose a button to explain</span><span>Guide only</span></div>
    <div className="oc-steps" role="group" aria-label="Button category">
      {groups.map(([name],i) => <button key={name} type="button" aria-pressed={i===tab} onClick={() => {setTab(i);setItem(0);}}>{name}</button>)}
    </div>
    <div className="oc-main">
      <div className="oc-buttons">{groups[tab][1].map(([name],i) => <button key={name} type="button" aria-pressed={i===item} onClick={() => setItem(i)}>{name}</button>)}</div>
      <div className="oc-explain" aria-live="polite">
        <b>{label} · {meaning}</b>
        <p>{example}</p>
      </div>
    </div>
  </section>;
};
