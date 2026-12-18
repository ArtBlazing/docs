export const OptionsScreen = ({ name }) => {
  // Coordinates use pixels in the original Telegram capture. Blue marks explain a value.
  const screens = {
    command: {
      size: [503, 336],
      alt: "Cove replies to /options with BTC selected and a free balance next to Transfer.",
      marks: [
        [12, 294, 331, 40, "Free balance and Transfer", "read"],
      ],
    },
    market: {
      size: [503, 280],
      alt: "Select ETH in the top row, then Bullish directly below.",
      marks: [
        [252, 0, 251, 45, "ETH"],
        [0, 47, 503, 45, "Bullish"],
      ],
    },
    expiry: {
      size: [593, 234],
      alt: "The selected strategy is Long Call. In the first row under Expiry, choose 25 Dec (7d).",
      marks: [
        [0, 0, 295, 45, "Long Call", "check"],
        [198, 94, 196, 45, "25 Dec (7d)"],
      ],
    },
    strike: {
      size: [593, 94],
      alt: "The second price under Buy call is the $1,500 strike. Custom is on the right.",
      marks: [
        [148, 47, 147, 46, "Buy call · $1,500"],
      ],
    },
    budget: {
      size: [593, 140],
      alt: "The amount mode is In USD. Tap $x in the bottom right to enter your own budget.",
      marks: [
        [0, 0, 593, 45, "In USD", "check"],
        [396, 94, 197, 45, "$x"],
      ],
    },
    send: {
      size: [744, 160],
      alt: "Cove asks for a dollar amount. Type 5 in the Telegram message field and tap the send arrow.",
      marks: [
        [127, 110, 93, 46, "Enter 5", "read"],
        [686, 109, 54, 48, "Send", "arrow"],
      ],
    },
    deposit: {
      size: [593, 92],
      alt: "Transfer to Options appears instead of Open when the available balance is too low.",
      marks: [
        [0, 47, 593, 45, "Transfer to Options"],
      ],
    },
    transfer: {
      size: [384, 252],
      alt: "Verify the To Options direction and use $X to enter a deposit. The minimum here is $10.",
      marks: [
        [0, 63, 384, 46, "To Options", "check"],
        [193, 157, 191, 46, "$X"],
      ],
    },
    credited: {
      size: [398, 133],
      alt: "Cove confirms the deposit in the Options balance. Tap Trade Options to return.",
      marks: [
        [0, 88, 198, 45, "Trade Options"],
      ],
    },
    preview: {
      size: [593, 581],
      alt: "ETH call preview with $1,500 strike, $4.79 maximum loss and $1,530 breakeven. The chart rounds the cost to $5.",
      marks: [
        [178, 91, 236, 90, "Breakeven $1,530", "read"],
        [7, 502, 208, 32, "Max loss $4.79", "read"],
      ],
    },
    open: {
      size: [593, 187],
      alt: "The $5 budget is selected. The green order button reads Open Long Call, 0.16 ETH, $4.79.",
      marks: [
        [0, 94, 593, 46, "Open Long Call · 0.16 ETH · $4.79"],
      ],
    },
    receipt: {
      size: [444, 199],
      alt: "Opened ETH Long Call. The fill cost $4.50 and covers 0.15 ETH. View position is below the receipt.",
      marks: [
        [5, 46, 421, 53, "Spent and size", "read"],
        [0, 154, 222, 45, "View position"],
      ],
    },
    positions: {
      size: [593, 282],
      alt: "In /positions choose Options, then tap the blue ETH link in the row for Long Call, $1,500, 25 Dec.",
      marks: [
        [396, 237, 197, 45, "Options"],
        [7, 42, 301, 31, "ETH · Long Call", "right"],
      ],
    },
    portfolio: {
      size: [593, 302],
      alt: "The Options list shows one open position. Paid $4.50, worth $3.77, down $0.73 at this moment.",
      marks: [
        [20, 85, 370, 100, "Value and PnL", "read"],
      ],
    },
    details: {
      size: [593, 531],
      alt: "Position snapshot with $4.50 paid, $3.72 worth and a $0.78 unrealized loss. The chart rounds to whole dollars.",
      marks: [
        [6, 453, 318, 29, "Paid $4.50 · Worth $3.72", "read"],
      ],
    },
    "exit-list": {
      size: [484, 381],
      alt: "Options positions on Main. Refresh the list, then tap ETH for the $1,500 Long Call expiring on 25 Dec.",
      marks: [
        [162, 336, 160, 45, "Refresh"],
        [6, 49, 294, 32, "Open the ETH row", "right"],
      ],
    },
    "close-size": {
      size: [593, 517],
      alt: "Closing mode with 50% selected and an estimated $2.13 for half. Tap the 100% preset for the whole call.",
      marks: [
        [0, 237, 295, 45, "Closing mode", "check"],
        [148, 284, 147, 45, "50% selected", "check"],
        [446, 284, 147, 45, "Choose 100%"],
      ],
    },
    "close-refresh": {
      size: [593, 186],
      alt: "With 100% selected, the first estimate is about $4.29. Tap Refresh beside Closing to get a new estimate.",
      marks: [
        [446, 47, 147, 45, "100% selected", "check"],
        [297, 0, 296, 45, "Refresh"],
      ],
    },
    closing: {
      size: [593, 588],
      alt: "After Refresh the call is worth $5.69. Red Close 100% shows about $5.68 and submits the sale. The plain Close at bottom right only dismisses the panel.",
      marks: [
        [446, 355, 147, 45, "100% selected", "check"],
        [0, 449, 593, 45, "Sell · ~$5.68"],
        [297, 543, 296, 45, "Dismiss only", "check"],
      ],
    },
    executing: {
      size: [191, 142],
      alt: "Executing transaction. ETH Long Call, closing 100%. Wait for a receipt.",
      marks: [
        [4, 71, 122, 31, "Wait for Closed", "read"],
      ],
    },
    closed: {
      size: [403, 221],
      alt: "Closed 100% of ETH Long Call. Sold calls on 0.15 ETH, received $4.68, realized profit +4.1% (+$0.18).",
      marks: [
        [5, 3, 393, 36, "Closed 100%", "read", 381, 44],
        [6, 74, 226, 49, "Received and PnL", "read"],
      ],
    },
    empty: {
      size: [484, 271],
      alt: "Options positions on Main with Asset set to All. The message says No open options positions.",
      marks: [
        [0, 179, 241, 45, "Asset · All", "check"],
        [6, 47, 438, 36, "No open options positions", "read"],
      ],
    },
    triggers: {
      size: [593, 426],
      alt: "Take profit and Stop loss are both off. Choose a tab, then a preset or custom value.",
      marks: [
        [0, 193, 593, 45, "Choose a trigger"],
      ],
    },
    share: {
      size: [593, 84],
      alt: "Share is the blue link below Customize on the preview.",
      marks: [
        [6, 41, 98, 38, "Share"],
      ],
    },
  };
  const { size: [width, height], alt, marks } = screens[name];
  const dialog = useRef(null);
  const viewport = useRef(null);
  const [mode, setMode] = useState("closed");
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    if (mode === "closed") return;
    const area = viewport.current;
    const [x, y, w, h] = marks[focus];
    area.scrollLeft = ((x + w / 2) / width) * area.scrollWidth - area.clientWidth / 2;
    area.scrollTop = ((y + h / 2) / height) * area.scrollHeight - area.clientHeight / 2;
  }, [mode, focus]);

  // When the reader taps a specific button on a phone, pan to that button.
  const enlarge = event => {
    const bounds = event.currentTarget.querySelector(".os-image").getBoundingClientRect();
    const px = (event.clientX - bounds.left) * width / bounds.width;
    const py = (event.clientY - bounds.top) * height / bounds.height;
    const hit = marks.findIndex(([x, y, w, h]) => px >= x && px <= x + w && py >= y && py <= y + h);
    setFocus(Math.max(hit, 0));
    dialog.current.showModal();
    setMode(viewport.current.clientWidth < width ? "detail" : "fit");
  };

  const picture = (
    <span className="os-image">
      <img src={"/assets/options-guide/" + name + ".png"} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <svg viewBox={"0 0 " + width + " " + height} aria-hidden="true">
        {marks.map(([x, y, w, h, label, type, badgeX, badgeY], i) => {
          const color = type === "read" || type === "check" ? "#66dcff" : "#ffd34d";
          const cx = badgeX ?? (type === "arrow" ? x - 58 : type === "right" || type === "read" ? x + w - 21 : x + 22);
          const cy = badgeY ?? y + h / 2;
          return (
            <g key={label}>
              <rect x={x+2} y={y+2} width={w-4} height={h-4} rx={7} fill="none" stroke="#091420" strokeWidth={5} />
              <rect x={x+2} y={y+2} width={w-4} height={h-4} rx={7} fill="none" stroke={color} strokeWidth={3} />
              {marks.length > 1 && <g>
                <circle cx={cx} cy={cy} r={13} fill={color} />
                <text x={cx} y={cy+5.6} fontSize={16} fontWeight={800} textAnchor="middle" fill="#081725">{i+1}</text>
              </g>}
            </g>
          );
        })}
      </svg>
    </span>
  );

  const labels = <span className="os-labels">
    {marks.map((m, i) => <span className="os-label" key={m[4]}>
      {marks.length > 1 && <b className={m[5] === "read" || m[5] === "check" ? "os-read" : ""}>{i+1}</b>}
      {m[4]}
    </span>)}
  </span>;

  return (
    <figure className="not-prose os-frame" style={{ maxWidth: Math.min(672, Math.round(width * 1.28)) }}>
      <button type="button" className="os-expand" aria-label={"Enlarge screenshot. " + alt} aria-haspopup="dialog"
        onClick={enlarge}>
        {picture}
        <span className="os-footer">
          {labels}
          <span className="os-zoom">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M10 7v6M7 10h6" />
            </svg>
            Enlarge
          </span>
        </span>
      </button>
      <dialog ref={dialog} className="os-dialog" aria-label={alt} onClose={() => setMode("closed")}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
        <div className="os-tools">
          <button type="button" onClick={() => setMode(mode === "detail" ? "fit" : "detail")}>{mode === "detail" ? "Fit to screen" : "Zoom in"}</button>
          <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        <div className="os-scroll" ref={viewport} tabIndex={0} role="region" aria-label="Enlarged image">
          {mode !== "closed" && <div style={{ width: mode === "detail" ? "max(125%, " + width + "px)" : "100%",
            margin: "auto", maxWidth: mode === "fit" ? "calc((94dvh - 156px) * " + (width / height) + ")" : "none" }}>{picture}</div>}
        </div>
        <div className="os-footer os-jump">
          {marks.map((m, i) => <button key={m[4]} type="button" className="os-label"
            aria-pressed={mode === "detail" && focus === i} onClick={() => { setFocus(i); setMode("detail"); }}>
            {marks.length > 1 && <b className={m[5] === "read" || m[5] === "check" ? "os-read" : ""}>{i+1}</b>}
            {m[4]}
          </button>)}
        </div>
      </dialog>
    </figure>
  );
};
