// The four pictures are captures of a single staging draft. No requests to the bot.
export const PrivateTransferPanel = ({ guide = "" }) => {
  const [view, setView] = useState("off");
  const [zoom, setZoom] = useState(false);
  const dialog = useRef(null);
  const area = useRef(null);
  const preview = useRef(null);
  const enabled = view !== "off";
  const shots = {
    off: ["off", "", ""],
    on: ["on", "Bybit", "18.68"],
    randomize: ["randomize", "Gate.io", "18.73"],
    best: ["best", "Husher", "18.68"]
  };
  const [name, via, receive] = shots[view];
  const src = "/assets/guide-screenshots/private-panel-" + name + ".png";
  const alt = "Transfer USDC in Telegram, from Experimental to Wallet 8. " +
    (enabled ? "Private mode on. Via " + via + ", estimated receipt $" + receive + "." :
      "Private is above the green Send button.");
  const configure = guide + "#set-the-spread-and-timing";
  const randomize = () => setView(view === "randomize" ? "on" : "randomize");
  const toggle = () => setView(enabled ? "off" : "on");
  useEffect(() => {
    if (!enabled || !preview.current) return;
    const rect = preview.current.getBoundingClientRect();
    if (rect.top < 135 || rect.bottom > window.innerHeight * 0.62)
      preview.current.scrollIntoView({ block: "center" });
  }, [enabled]);
  const enlarge = () => {
    dialog.current.showModal();
    area.current.scrollTo(0, 0);
  };
  useEffect(() => {
    if (!dialog.current.open) return;
    const scroller = area.current;
    scroller.scrollLeft = zoom ? scroller.scrollWidth * (enabled ? 0.3 : 0.5) - scroller.clientWidth / 2 : 0;
    scroller.scrollTop = zoom ? scroller.scrollHeight * (enabled ? 0.48 : 0.8) - scroller.clientHeight / 2 : 0;
  }, [zoom]);

  return <figure className="not-prose os-frame pt-panel" aria-label="Private transfer screenshot walkthrough">
    <div className="pt-layout">
      <div className="pt-stage">
        <div className="pt-tabs">
          <button type="button" aria-pressed={!enabled} onClick={() => setView("off")}>Private off</button>
          <button type="button" aria-pressed={enabled} onClick={() => setView("on")}>Private on</button>
          <button type="button" className="pt-expand" aria-haspopup="dialog" onClick={enlarge}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M10 7v6M7 10h6" />
            </svg>Enlarge
          </button>
        </div>
        <div className="pt-capture" data-private={enabled ? "on" : "off"}>
          <button type="button" className="pt-original" aria-label="Enlarge the Telegram panel" aria-haspopup="dialog" onClick={enlarge}>
            <img src={src} width={435} height={enabled ? 547 : 477} alt={alt} />
          </button>
          <button type="button" className="pt-private" aria-label="Private" aria-pressed={enabled} onClick={toggle}>
            {!enabled && <span aria-hidden="true">← Tap here</span>}
          </button>
          {enabled && <div className="pt-highlight" ref={preview}>
            <div className="pt-hotspots">
              <button type="button" aria-label="Randomize" onClick={randomize} />
              <button type="button" aria-label="Best rate" onClick={() => setView("best")} />
              <a href={configure} aria-label="Configure" />
            </div>
          </div>}
        </div>
      </div>
      <figcaption className="pt-explain">
        <div className="pt-result" aria-live="polite">
          {enabled ? <>
            <b>Via {via}</b>
            <span>Est. receive <strong>${receive}</strong></span>
            <small>Staging quote for $20.24</small>
          </> : <>
            <b>Tap Private</b>
            <span>Three links appear in the message above the buttons.</span>
          </>}
        </div>
        <button type="button" onClick={randomize}>
          <b>Randomize</b>
          <span>Try a different mix of exchanges. The split stays equal before fees.</span>
        </button>
        <button type="button" onClick={() => setView("best")}>
          <b>Best rate</b>
          <span>Get a quote from Husher, Cove’s routing provider. Compare <strong>Est. receive</strong> after fees.</span>
        </button>
        <a href={configure}>
          <b>Configure ↘</b>
          <span>Open Cove Wallets to vary amounts, choose exchanges or set delays.</span>
        </a>
      </figcaption>
    </div>
    <dialog ref={dialog} className="os-dialog" aria-label="Original Telegram screenshot" onClose={() => setZoom(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="os-tools">
        <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? "Zoom out" : "Zoom in"}</button>
        <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
      </div>
      <div ref={area} className="os-scroll" role="region" aria-label="Enlarged Telegram panel" tabIndex={0}>
        <div className="os-image" style={{ width: zoom ? "max(155%, 720px)" : "100%" }}>
          <img src={src} width={435} height={enabled ? 547 : 477} alt={alt} />
        </div>
      </div>
    </dialog>
  </figure>;
};
