import { useEffect, useRef } from 'react';
import './Hero.css';

// Listed back to front, as [x, y] points where a smaller y is higher. The
// middle stays low to leave room for the text and buttons. Each layer's scroll
// speed is set in Hero.css.
const ridges = [
  {
    name: 'far',
    points: [
      [0, 120], [60, 150], [190, 20], [260, 95], [310, 75], [420, 250],
      [500, 300], [600, 232], [690, 290], [770, 262], [850, 325], [950, 270],
      [980, 285], [1100, 170], [1130, 195], [1260, 15], [1330, 90], [1370, 70],
      [1440, 140],
    ],
  },
  {
    name: 'middle',
    points: [
      [0, 200], [90, 110], [160, 190], [210, 165], [360, 300], [450, 270],
      [540, 330], [660, 275], [760, 335], [850, 345], [960, 300], [1040, 320],
      [1180, 190], [1240, 240], [1350, 95], [1440, 190],
    ],
  },
  {
    name: 'near',
    points: [
      [0, 250], [60, 290], [210, 215], [330, 325], [420, 300], [540, 355],
      [680, 320], [800, 365], [900, 340], [1000, 360], [1130, 265],
      [1200, 310], [1320, 230], [1440, 300],
    ],
  },
];

const SNOW_LINE = 180;

const toPath = (points) => `M${points.map((p) => p.join(' ')).join('L')}Z`;

// Finds a point partway from a peak to a neighboring valley. Different across
// and down amounts give the edges of the shading their jagged look.
const between = ([x1, y1], [x2, y2], across, down = across) => [
  Math.round(x1 + (x2 - x1) * across),
  Math.round(y1 + (y2 - y1) * down),
];

function getPeaks(points) {
  return points
    .map((peak, i) => ({ left: points[i - 1], peak, right: points[i + 1] }))
    .filter(
      ({ left, peak, right }) =>
        left && right && peak[1] < left[1] && peak[1] < right[1]
    );
}

const moonlitSide = ({ peak, right }) =>
  toPath([
    peak,
    right,
    between(peak, right, 0.3, 1.3),
    between(peak, right, 0.02, 0.8),
    between(peak, right, 0.24, 0.45),
  ]);

const snowcap = ({ left, peak, right }) =>
  toPath([
    peak,
    between(peak, right, 0.36),
    between(peak, right, 0.2, 0.3),
    between(peak, right, 0.08, 0.46),
    between(peak, left, 0.1, 0.26),
    between(peak, left, 0.2, 0.42),
    between(peak, left, 0.3),
  ]);

const mountains = ridges.map(({ name, points }) => {
  const peaks = getPeaks(points);
  return {
    name,
    outline: toPath([...points, [1440, 400], [0, 400]]),
    light: peaks.map(moonlitSide).join(''),
    snow: peaks
      .filter(({ peak }) => peak[1] < SNOW_LINE)
      .map(snowcap)
      .join(''),
  };
});

const swells = ['back', 'middle', 'front'];

// Both wave shapes are wider than the banner, so they can slide sideways
// without showing an edge.
const swell =
  'M0 10Q90 -2 180 10T360 10T540 10T720 10T900 10T1080 10T1260 10T1440 10T1620 10T1800 10T1980 10T2160 10T2340 10T2520 10T2700 10T2880 10V200H0Z';
const shoreline =
  'M0 30Q90 0 180 30T360 30T540 30T720 30T900 30T1080 30T1260 30T1440 30T1620 30T1800 30T1980 30T2160 30T2340 30T2520 30T2700 30T2880 30V80H0Z';

function Hero({ children }) {
  const heroRef = useRef(null);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const hero = heroRef.current;
      const scrolled = Math.min(Math.max(window.scrollY, 0), hero.offsetHeight);
      hero.style.setProperty('--scroll', `${scrolled}px`);
      hero.style.setProperty('--progress', scrolled / (hero.offsetHeight || 1));
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-moon" />
        {mountains.map(({ name, outline, light, snow }) => (
          <svg
            key={name}
            className={`hero-ridge hero-ridge-${name}`}
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
          >
            <path d={outline} />
            <path className="hero-ridge-light" d={light} />
            <path className="hero-ridge-snow" d={snow} />
          </svg>
        ))}
        {swells.map((name) => (
          <svg
            key={name}
            className={`hero-swell hero-swell-${name}`}
            viewBox="0 0 2880 200"
            preserveAspectRatio="none"
          >
            <path d={swell} />
          </svg>
        ))}
        <svg
          className="hero-moonlight"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path d="M12 8H88M24 24H70M34 40H82M20 56H60M40 72H72M34 88H58" />
        </svg>
        <svg
          className="hero-shoreline"
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
        >
          <path d={shoreline} />
        </svg>
      </div>
      <div className="hero-content">{children}</div>
    </section>
  );
}

export default Hero;
