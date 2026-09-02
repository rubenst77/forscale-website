import styles from "./HeroBackground.module.css";

export function HeroBackground() {
  return (
    <div className={styles.wrap} aria-hidden>
      <div className={styles.wash} />
      <svg className={styles.canvas} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="foldA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f3f3ef" />
            <stop offset="100%" stopColor="#e7e7e2" />
          </linearGradient>
          <linearGradient id="foldB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fcfcfa" />
            <stop offset="50%" stopColor="#ecece7" />
            <stop offset="100%" stopColor="#deded8" />
          </linearGradient>
          <linearGradient id="foldC" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#efefea" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="28" stdDeviation="32" floodColor="#151615" floodOpacity="0.08" />
          </filter>
          <filter id="softShadowLight" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#151615" floodOpacity="0.05" />
          </filter>
        </defs>

        <g className={styles.layerBack}>
          <path
            d="M860 120 C1040 80 1180 160 1260 300 C1340 440 1320 620 1180 720 C1040 820 860 780 760 660 C660 540 680 180 860 120 Z"
            fill="url(#foldA)"
            filter="url(#softShadow)"
          />
          <path
            d="M920 180 C1080 150 1210 240 1270 380 C1330 520 1290 650 1160 710 C1030 770 900 730 820 610 C740 490 760 230 920 180 Z"
            fill="url(#foldB)"
            opacity="0.92"
            filter="url(#softShadowLight)"
          />
        </g>

        <g className={styles.layerMid}>
          <path
            d="M700 260 C880 200 1040 280 1120 430 C1200 580 1140 760 980 820 C820 880 640 820 560 680 C480 540 520 340 700 260 Z"
            fill="url(#foldC)"
            filter="url(#softShadow)"
          />
          <path
            d="M780 340 C910 300 1020 360 1080 470 C1140 580 1100 690 980 740 C860 790 720 760 660 650 C600 540 650 390 780 340 Z"
            fill="#f8f8f5"
            opacity="0.88"
          />
        </g>

        <g className={styles.layerFront}>
          <path
            d="M620 420 C760 360 900 410 980 540 C1060 670 1000 820 840 860 C680 900 520 820 470 690 C420 560 480 480 620 420 Z"
            fill="#ffffff"
            filter="url(#softShadowLight)"
          />
          <path
            d="M1080 120 C1180 90 1280 150 1320 260 C1360 370 1310 500 1200 560 C1090 620 960 580 900 470 C840 360 980 150 1080 120 Z"
            fill="#fbfbfa"
            opacity="0.75"
          />
        </g>
      </svg>
      <div className={styles.emeraldGlow} />
      <div className={styles.grain} />
    </div>
  );
}
