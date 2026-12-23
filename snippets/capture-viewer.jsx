// Keep the original PNG and the large, reflowable transcript separate.
export const CaptureViewer = ({ mode, setMode, src, alt, width, height, children }) => {
  const dialog = useRef(null);
  const area = useRef(null);
  const text = mode === "text";
  useEffect(() => {
    if (!mode) return;
    if (!dialog.current.open) dialog.current.showModal();
    area.current.scrollTo(0, 0);
  }, [mode]);

  return <dialog ref={dialog} className="os-dialog capture-viewer"
    aria-label={text ? "Large text" : "Original screenshot"}
    data-mode={mode} style={{ "--capture-width": width + "px" }}
    onClose={() => setMode(null)}
    onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
    <div className="os-tools">
      <button type="button" aria-pressed={!text} onClick={() => setMode("image")}>Screenshot</button>
      <button type="button" aria-pressed={text} onClick={() => setMode("text")}>Large text</button>
      <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
    </div>
    <div ref={area} className="os-scroll" role="region" aria-label={alt} tabIndex={0}>
      {text ? children :
        <a className="os-image" href={src} target="_blank" rel="noopener noreferrer"
          aria-label="Open original PNG in a new tab">
          <img src={src} width={width} height={height} alt={alt} />
        </a>}
    </div>
  </dialog>;
};

export const TransferTranscript = ({ via, receive, fee, multiple = false, minimum = false }) => {
  const active = via || minimum;
  const operation = multiple ? "Disperse" : "Transfer";
  return <div className="pt-transcript">
    <div className="pt-message">
      <b>Transfer USDC</b>
      <div><b>From</b><br />Main · <span>Switch</span><br />Selected (1): <b>Experimental</b></div>
      <div>Send: <b>~$20.24</b>{multiple && !minimum && <div>Get: <b>~$10.12/wallet</b></div>}</div>
      <div><b>To</b><br />Main · <span>Switch</span><br />
        {multiple ? <>Selected (2): <b>Wallet 8, Wallet 7</b></> : <>Selected (1): <b>Wallet 8</b></>}
      </div>
      {active && <div className="pt-detail">
        <b>Private mode</b> · Instant
        {minimum ? <div className="pds-warning">⚠ Below minimum for private mode (min ~$12.50 per recipient).</div> :
          <div>Via <b>{via}</b> · Est. receive: <b>${receive}</b> (fee ~${fee})</div>}
        <span>Randomize · Best rate · Configure</span>
      </div>}
      <div>Operation: <b>{operation}</b></div>
    </div>
    <div className="pt-keyboard">
      <b>From · Experimental ▾</b>
      <b>To · Wallet 8{multiple ? ", +1" : ""} ▾</b>
      <div><b>25%</b><b>50%</b><b className="pt-chosen">100%</b><b>Custom</b></div>
      <b className={active ? "pt-chosen" : "pt-target"}>Private</b>
      <b className={minimum ? "" : "pt-green"}>{active && "Private "}{multiple ? "Disperse" : "Send"} ~20.24 USDC</b>
      <div><b>Main menu</b><b>Reset form</b><b>Close</b></div>
    </div>
  </div>;
};
