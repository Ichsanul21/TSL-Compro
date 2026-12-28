export type WaveTone =
  | 'toPaper'
  | 'toMist'
  | 'toDeep'
  | 'toPaperFromDeep'
  | 'toBlush'
  | 'toFooter'

type WavePreset = {
  fills: [string, string, string]
  paths: [string, string, string]
}

// Paths extend past the viewBox (x -80 to 1520) so scroll-linked sway never shows a gap.
const rolling: [string, string, string] = [
  'M-80 104 C160 46 360 138 600 98 C840 58 1060 126 1280 90 C1380 74 1460 86 1520 98 L1520 220 L-80 220 Z',
  'M-80 128 C180 78 380 152 620 118 C860 84 1080 142 1300 112 C1390 100 1460 108 1520 120 L1520 220 L-80 220 Z',
  'M-80 150 C200 112 400 170 640 140 C880 110 1100 158 1320 134 C1400 126 1470 132 1520 142 L1520 220 L-80 220 Z',
]

const sweep: [string, string, string] = [
  'M-80 132 C240 66 520 34 820 78 C1080 116 1320 128 1520 76 L1520 220 L-80 220 Z',
  'M-80 148 C260 94 560 70 840 104 C1100 136 1320 144 1520 100 L1520 220 L-80 220 Z',
  'M-80 164 C280 120 600 102 860 130 C1120 156 1340 160 1520 130 L1520 220 L-80 220 Z',
]

const lens: [string, string, string] = [
  'M-80 118 C280 26 600 24 880 86 C1080 130 1300 118 1520 78 L1520 220 L-80 220 Z',
  'M-80 140 C260 66 620 56 900 108 C1100 144 1320 138 1520 104 L1520 220 L-80 220 Z',
  'M-80 160 C280 102 600 96 880 134 C1100 162 1340 158 1520 132 L1520 220 L-80 220 Z',
]

const crest: [string, string, string] = [
  'M-80 138 C120 68 260 48 420 88 C620 140 760 148 940 100 C1120 52 1300 56 1520 108 L1520 220 L-80 220 Z',
  'M-80 154 C140 98 280 82 440 114 C640 154 780 164 960 124 C1140 84 1320 86 1520 128 L1520 220 L-80 220 Z',
  'M-80 170 C150 128 300 116 460 138 C660 168 800 176 980 148 C1160 118 1330 116 1520 148 L1520 220 L-80 220 Z',
]

const ripples: [string, string, string] = [
  'M-80 128 C100 88 220 88 360 120 C520 156 640 156 780 120 C920 86 1060 90 1200 120 C1320 146 1420 138 1520 108 L1520 220 L-80 220 Z',
  'M-80 148 C100 112 240 112 380 142 C540 174 660 174 800 142 C940 110 1080 114 1220 142 C1340 164 1430 158 1520 134 L1520 220 L-80 220 Z',
  'M-80 168 C110 138 250 138 390 164 C550 190 670 190 810 164 C950 138 1090 140 1230 164 C1350 182 1430 178 1520 160 L1520 220 L-80 220 Z',
]

const presets: Record<WaveTone, WavePreset> = {
  toPaper: {
    fills: ['#7cc7ea', '#c6e6f7', '#f8f8ff'],
    paths: rolling,
  },
  toMist: {
    fills: ['#8fd0ef', '#c2e3f5', '#eaf1f8'],
    paths: sweep,
  },
  toDeep: {
    fills: ['#bfe4f6', '#6fb5e2', '#1c4f93'],
    paths: lens,
  },
  toPaperFromDeep: {
    fills: ['#5f8fc4', '#dbeaf8', '#f8f8ff'],
    paths: crest,
  },
  toBlush: {
    fills: ['#8fd0ef', '#cfeaf8', '#e8f5fc'],
    paths: ripples,
  },
  toFooter: {
    fills: ['#69b9e3', '#c6e6f7', '#1b4d8f'],
    paths: lens,
  },
}

/** Layered animated wave divider. Fill of the last layer matches the next section background. */
export function Wave({ tone }: { tone: WaveTone }) {
  const preset = presets[tone]

  return (
    <div aria-hidden="true" className="wave-divider">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
        {preset.paths.map((d, index) => (
          <path key={index} d={d} fill={preset.fills[index]} className={`wave-layer wave-layer--${index + 1}`} />
        ))}
      </svg>
    </div>
  )
}
