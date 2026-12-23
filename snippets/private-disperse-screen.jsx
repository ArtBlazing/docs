import { CaptureViewer, TransferTranscript } from "/snippets/capture-viewer.jsx";

export const DisperseScreen = ({ view, src }) => {
  const [mode, setMode] = useState(null);
  const spread = view === "spread";
  const minimum = view === "minimum";
  const [width, height] = spread ? [440, 548] : [544, minimum ? 684 : 618];
  const alt = spread ? "Randomize all, Spread at 40% and Right away with $525 and $475 allocated." :
    minimum ? "Telegram blocks a $20.24 split between two wallets at a $12.50 minimum per recipient." :
    "Two receiving wallets selected. Private sits above Disperse. Each wallet gets about $10.12.";

  const amounts = <span className="pds-app">
    <span className="pds-box">
      <span className="pds-randomize">Randomize all</span>
      <span className="pds-control">Spread <span className="pds-range" /> <b>40%</b></span>
      <span className="pds-control">Over <b className="pds-select">Right away</b></span>
    </span>
    {[[8, "52.5%", "$525.00", "Gate"], [7, "47.5%", "$475.00", "Sideshift"]].map(([id, share, usd, via]) =>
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
      aria-label={"View original screenshot. " + alt} onClick={() => setMode("image")}>
      {spread ? amounts : minimum ?
        <span className="pds-chat">
          <span className="pds-selection">
            <span>Send: <b>~$20.24</b></span>
            <span>Selected (2): <b>Wallet 8, Wallet 7</b></span>
          </span>
          <span><b>Private mode</b> · Instant</span>
          <span className="pds-warning">⚠ Below minimum for private mode (min ~$12.50 per recipient).</span>
          <span className="pds-actions">Randomize · Best rate · Configure</span>
        </span> :
        <span className="os-image"><img src={src} width={width} height={height} alt={alt} /></span>}
      <span className="pds-caption">
        <span>{spread ? "Cove Wallets" : "Telegram"}</span>
        <span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M10 7v6M7 10h6" />
        </svg>Original screenshot</span>
      </span>
    </button>
    <CaptureViewer mode={mode} setMode={setMode} src={src} width={width} height={height} alt={alt}>
      {spread ? amounts : <TransferTranscript multiple minimum={minimum} />}
    </CaptureViewer>
  </figure>;
};
