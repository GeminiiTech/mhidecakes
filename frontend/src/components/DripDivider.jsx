export default function DripDivider({ fill = 'var(--color-blush)', flip = false, className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 800 36"
        preserveAspectRatio="none"
        className="block w-[110%] -ml-[5%] h-9 anim-wave-drip"
        style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      >
        <path
          d="M0,0 L0,6 Q20,30 40,8 Q60,28 80,10 Q100,30 120,8 Q140,26 160,12 Q180,30 200,8 Q220,28 240,12 Q260,26 280,8 Q300,30 320,10 Q340,26 360,12 Q380,30 400,8 Q420,28 440,10 Q460,30 480,8 Q500,26 520,12 Q540,30 560,8 Q580,28 600,12 Q620,30 640,8 Q660,26 680,10 Q700,30 720,8 Q740,28 760,12 Q780,30 800,8 L800,0 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
