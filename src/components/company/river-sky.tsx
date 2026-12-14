import type { Sky } from "./orla";

function Rain() {
  return (
    <div className="shower">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="falling-rain" patternUnits="userSpaceOnUse" width="306" height="360">
            {Array.from({ length: 64 }, (_, i) => {
              const x = (i * 197) % 306;
              const y = (i * i * 51 + i * 43) % 339;
              const length = 7 + (i % 5) * 3;
              return <path d={`M${x} ${y}l${-length / 5} ${length}`} key={i} opacity={.18 + (i % 3) * .12} />;
            })}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#falling-rain)" />
      </svg>
    </div>
  );
}

export function RiverSky({ sky }: { sky: Sky }) {
  return (
    <div className="river-sky" aria-hidden="true">
      {sky === "rain" && <Rain />}
      {sky === "night" && (
        <svg className="constellations" width="100%" height="62%">
          {Array.from({ length: 62 }, (_, i) => (
            <circle key={i} cx={`${(i * 37) % 99}%`} cy={`${(i * i * 47 + i) % 97}%`}
              r={i % 5 ? .9 : 1.75} opacity={.32 + (i % 4) * .18} />
          ))}
        </svg>
      )}
      <div className="flock">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 50 32">
            <path className="wing" d="M24 18Q21 5 0 7Q12 7 21 20Z" />
            <path className="wing" d="M22 18Q32 3 49 9Q34 9 25 20Z" />
            <path d="M10 20L17 17Q20 15 23 17L34 21L23 20L25 22L17 19Z" />
          </svg>
        ))}
      </div>
      <div className="reflections">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{
            left: `${(i * 37) % 99}%`, top: `${(i * 23) % 92}%`,
            width: `${10 + i % 6 * 5}px`, animationDelay: `${i * .093}s`,
          }} />
        ))}
      </div>
    </div>
  );
}
