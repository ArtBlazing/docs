export const OptionsTicket = () => {
  const [budget, setBudget] = useState(100);
  const size = budget / 100;
  const payout = size * (2700 - 2500);
  return (
    <div className="not-prose cove-lesson" role="group" aria-label="Compare sample ETH call sizes">
      <div className="ol-tag">Example only · No live order</div>
      <div className="ol-pane">
        <div className="ol-label">ETH · Long Call</div>
        <div className="ol-line"><span>Expiry</span><b>25 Dec · 08:00 UTC</b></div>
        <div className="ol-line"><span>Buy call</span><b>$2,500</b></div>
        <div className="ol-line"><span>In USD</span><b>Choose a budget</b></div>
        <div className="ol-grid">
          {[50,100,250].map(n => <button key={n} type="button" aria-pressed={budget === n}
            onClick={() => setBudget(n)}>{'$' + n}</button>)}
        </div>
        <div aria-live="polite">
          <div className="ol-line"><span>Size</span><b>{size} ETH</b></div>
          <div className="ol-line"><span>Max loss</span><b className="ol-negative">{'$' + budget}</b></div>
          <div className="ol-line"><span>Breakeven</span><b>$2,600</b></div>
          <div className="ol-line"><span>Profit at $2,700</span><b className="ol-positive">{'+$' + (payout - budget)}</b></div>
          <div className="ol-note">The button would read</div>
          <div className="ol-label">Open Long Call · {size} ETH · {'$' + budget}</div>
        </div>
      </div>
    </div>
  );
};
