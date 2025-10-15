const { useEffect, useRef, useState } = React;

function encodeTweet(text, author) {
  const content = `"${text}" — ${author}`;
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`;
}

// Citazioni locali in italiano
const IT_QUOTES = [
  { text: "La semplicità è l’ultima sofisticazione.", author: "Leonardo da Vinci" },
  { text: "Sii il cambiamento che vuoi vedere nel mondo.", author: "Mahatma Gandhi" },
  { text: "Il futuro appartiene a coloro che credono nella bellezza dei propri sogni.", author: "Eleanor Roosevelt" },
  { text: "Poco a poco si va lontano.", author: "Proverbio" },
  { text: "La fortuna aiuta gli audaci.", author: "Virgilio" },
  { text: "La conoscenza è potere.", author: "Francis Bacon" },
  { text: "Chi ha un perché per vivere può sopportare quasi ogni come.", author: "Friedrich Nietzsche" },
  { text: "Veni, vidi, vici.", author: "Giulio Cesare" }
];

function getRandomQuote() {
  const i = Math.floor(Math.random() * IT_QUOTES.length);
  return IT_QUOTES[i];
}

const COLORS = [
  '#ef4444', // rosso
  '#f59e0b', // arancione
  '#10b981', // verde
  '#3b82f6', // blu
  '#8b5cf6', // viola
  '#ec4899', // fucsia
  '#22c55e', // verde lime
  '#eab308'  // giallo
];

function setBackground(color) {
  document.body.style.background = `radial-gradient(1200px 800px at 80% -200px, #1f2937 0%, ${color} 60%)`;
}

function hexToRgb(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return { r: 255, g: 255, b: 255 };
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function getReadableTextColor({ r, g, b }) {
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? '#0b1220' : '#ffffff';
}

function App() {
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [loading, setLoading] = useState(true);
  const prevColorRef = useRef(null);
  const [boxStyle, setBoxStyle] = useState({});

  const pickColor = () => {
    let color = COLORS[Math.floor(Math.random() * COLORS.length)];
    if (prevColorRef.current && COLORS.length > 1) {
      let guard = 0;
      while (color === prevColorRef.current && guard++ < 6) {
        color = COLORS[Math.floor(Math.random() * COLORS.length)];
      }
    }
    prevColorRef.current = color;
    return color;
  };

  const loadQuote = () => {
    setLoading(true);
    const q = getRandomQuote();
    setQuote(q);
    const color = pickColor();
    setBackground(color);
    const rgb = hexToRgb(color);
    const textColor = getReadableTextColor(rgb);
    const bg = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.28)`;
    const border = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.55)`;
    setBoxStyle({ backgroundColor: bg, borderColor: border, color: textColor });
    setLoading(false);
  };

  useEffect(() => { loadQuote(); }, []);

  const tweetHref = encodeTweet(quote.text, quote.author);

  return (
    <div id="quote-box" style={boxStyle}>
      <div id="text">{loading ? 'Caricamento…' : quote.text}</div>
      <div id="author">{loading ? '' : `— ${quote.author}`}</div>
      <div className="actions">
        <a
          id="tweet-quote"
          className="btn share"
          href={tweetHref}
          target="_blank"
          rel="noreferrer noopener"
          title="Condividi su Twitter"
        >
          Tweet
        </a>
        <button id="new-quote" className="btn primary" onClick={loadQuote} disabled={loading}>
          {loading ? 'Caricamento…' : 'Nuova citazione'}
        </button>
      </div>
      <div className="small">Generatore di citazioni casuali — FCC</div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
