export const TonTradingVideo = () => (
  <video
    controls
    playsInline
    preload="none"
    crossOrigin="anonymous"
    aria-label="Simulated jetton purchase and partial sale in the cove Telegram bot"
    poster="https://www.cove.trade/videos/cove-ton-poster.jpg"
    style={{ width: "100%", maxWidth: "440px", aspectRatio: "1", margin: "0 auto", display: "block" }}
  >
    <source src="https://www.cove.trade/videos/cove-ton.mp4" type="video/mp4" />
    <track kind="captions" src="https://www.cove.trade/videos/cove-ton.vtt" srcLang="en" label="English" />
  </video>
);
