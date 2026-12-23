// Match the staging captures in live type so Mintlify's image resizing never shrinks the labels.
// The full-size, unaltered capture is available from the whole figure.
export const DisperseScreen = ({ view, src }) => {
  const spread = view === "spread";
  const minimum = view === "minimum";
  const dialog = useRef(null);
  const viewport = useRef(null);
  const [zoom, setZoom] = useState(false);
  const [width, height] = spread ? [364, 437] : minimum ? [435, 546] : [429, 78];
  const alt = spread ? "Randomize all, Spread at 40% and Right away with $575 and $425 allocated." :
    minimum ? "Telegram blocks a $20.24 split between two wallets at a $12.50 minimum per recipient." :
    "Telegram shows Configure beside Best rate in the Private mode preview.";

  const showOriginal = () => {
    dialog.current.showModal();
    viewport.current.scrollTo(0, 0);
  };
  useEffect(() => {
    if (!dialog.current.open) return;
    const area = viewport.current;
    const center = spread || minimum ? 0.5 : 0.435;
    area.scrollLeft = zoom ? area.scrollWidth * center - area.clientWidth / 2 : 0;
    area.scrollTop = zoom && minimum ? area.scrollHeight * 0.45 - area.clientHeight / 2 : 0;
  }, [zoom]);

  const telegram = <span className="pds-chat">
    {minimum && <span className="pds-selection">
      <span>Send: <b>~$20.24</b></span>
      <span>Selected (2): <b>Wallet 8, Wallet 7</b></span>
    </span>}
    <span className="pds-heading">
      <svg width="26" height="24" viewBox="0 0 26 24" fill="currentColor" aria-hidden="true">
        <path d="M5 11 7.6 3.8Q8 2 10 2.8L13 4l3-1.2q2-.8 2.4 1L21 11zM1 12h24v2H1z" />
        <path d="M3 16h20l-1 4c-.5 2-6 2-7 0l-1-2h-2l-1 2c-1 2-6.5 2-7 0z" />
      </svg>
      <b>Private mode</b> · Instant
    </span>
    {minimum ? <span className="pds-warning">⚠ Below minimum for private mode (min ~$12.50 per recipient).</span> :
      <span className="pds-rate"><span>Via <b>Gate.io</b> · </span><span>Est. receive: <b>$18.73</b> </span><span>(fee ~$1.51)</span></span>}
    <span className="pds-actions">
      <span>Randomize</span><span>Best rate</span>
      <b>Configure <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="1.5" y="2" width="13" height="12" rx="2" /><path d="M2 10.5h12" />
      </svg></b>
    </span>
  </span>;

  const amounts = <span className="pds-app">
    <span className="pds-box">
      <span className="pds-randomize">Randomize all</span>
      <span className="pds-control">Spread <span className="pds-range" /> <b>40%</b></span>
      <span className="pds-control">Over <b className="pds-select">Right away</b></span>
    </span>
    {[[8, "57.5%", "$575.00", "ByBit"], [7, "42.5%", "$425.00", "Husher"]].map(([id, share, usd, via]) =>
      <span className="pds-box" key={id}>
        <span className="pds-control"><b>Wallet {id}</b><span>{share}</span></span>
        <b className="pds-amount">{usd}</b>
        <span className="pds-control pds-via">
          <span>Via <b className="pds-select">{via}</b></span>
          <span>After <b className="pds-delay">0 <span>m</span></b></span>
        </span>
      </span>)}
  </span>;

  return <figure className="not-prose os-frame pds">
    <button type="button" className="pds-preview" aria-haspopup="dialog"
      aria-label={"View original screenshot. " + alt} onClick={showOriginal}>
      {spread ? amounts : telegram}
      <span className="pds-caption">
        <span>{spread ? "Cove Wallets" : "Telegram"}</span>
        <span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M10 7v6M7 10h6" />
        </svg>Original screenshot</span>
      </span>
    </button>
    <dialog ref={dialog} className="os-dialog" aria-label={alt} onClose={() => setZoom(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="os-tools">
        <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? "Zoom out" : "Zoom in"}</button>
        <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
      </div>
      <div ref={viewport} className="os-scroll" role="region" aria-label="Original screenshot" tabIndex={0}>
        {/* The last third of the Telegram crop is empty. Keep the text in view on phones. */}
        <div className="os-image" style={{ width: zoom ? "max(165%, 680px)" :
          view === "configure" ? "min(144%, 838px)" : "100%" }}>
          <img src={src} width={width} height={height} alt={alt} decoding="async" />
        </div>
      </div>
    </dialog>
  </figure>;
};
