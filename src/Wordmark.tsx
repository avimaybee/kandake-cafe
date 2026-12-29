import type { CSSProperties } from 'react'

// Drawn for the café. Rotations follow the arch of the courtyard entrance.
const letters = [
  {
    letter: 'K',
    transform: 'translate(2 43) rotate(-7 83 88)',
    path: 'M6 26 Q3 19 14 15 Q41 6 57 10 C64 13 55 46 59 83 C83 59 93 29 104 9 Q109 0 124 2 Q153 6 154 13 C152 21 123 62 93 83 C118 94 117 134 152 142 Q162 144 159 152 Q155 171 135 178 C108 188 87 157 79 130 Q73 108 59 108 Q60 145 66 167 Q68 175 60 176 L29 181 Q11 183 10 170 C15 126 14 74 6 26Z',
  },
  {
    letter: 'a',
    transform: 'translate(164 72) rotate(-5 65 60)',
    path: 'M75 14 Q77 5 85 4 L113 1 C125 0 125 8 123 19 Q115 72 128 103 C132 113 125 121 104 125 Q82 129 78 108 C62 137 6 137 2 77 C-2 23 40-9 75 14Z M74 42 C73 27 49 34 48 66 C46 103 72 101 75 76 Q76 59 74 42Z',
  },
  {
    letter: 'n',
    transform: 'translate(298 61) rotate(-3 62 61)',
    path: 'M3 18 C2 9 28 3 40 3 Q48 4 49 11 L50 26 C68 -9 126 -13 125 41 Q124 87 129 104 C132 117 121 120 94 121 Q80 122 81 110 C82 89 88 39 74 38 C49 35 50 81 56 112 Q57 120 46 121 L17 123 Q7 123 7 115 C10 79 9 47 3 18Z',
  },
  {
    letter: 'd',
    transform: 'translate(435 0) rotate(-1 67 100)',
    path: 'M80 64 C80 44 76 31 73 19 Q71 11 87 7 Q130-7 128 10 C124 53 119 120 133 160 Q137 173 105 177 C95 179 87 176 83 161 C61 194 3 181 1 125 C-2 75 39 42 80 64Z M80 97 C78 72 47 83 48 120 C49 156 78 148 80 124 L80 97Z',
  },
  {
    letter: 'a',
    transform: 'translate(572 58) rotate(4 62 65)',
    path: 'M75 16 C77 4 110 -1 119 3 Q126 6 123 20 C117 53 121 87 130 106 C133 114 125 119 114 122 Q80 134 78 106 C60 139 1 130 2 70 C3 17 46-11 75 16Z M75 47 C73 22 48 37 47 68 C46 101 72 101 75 78 Q77 60 75 47Z',
  },
  {
    letter: 'k',
    transform: 'translate(710 9) rotate(5 67 96)',
    path: 'M1 21 Q-2 13 11 9 L42 1 Q56-1 55 13 Q51 51 51 106 Q74 84 80 63 C85 52 123 57 127 68 C131 76 101 103 85 109 C108 114 107 146 133 155 C144 158 135 177 120 182 C89 192 80 156 68 136 Q62 123 52 125 Q53 149 57 171 C60 181 48 183 22 183 Q6 184 8 168 C11 114 11 59 1 21Z',
  },
  {
    letter: 'e',
    transform: 'translate(846 78) rotate(9 61 65)',
    path: 'M49 77 C60 105 95 94 111 78 Q118 71 121 82 C126 100 110 119 83 126 C40 137 1 115 1 70 C1 29 29-1 73 1 C104 2 128 24 119 53 C113 71 83 79 49 77Z M47 57 C83 53 88 21 68 24 C56 24 46 40 47 57Z',
  },
]

const viewBox = '-6 -4 987 246'

// The invitation canvas uses the very same letterforms as the live SVG.
export function printWordmark() {
  const paths = letters
    .map(({ transform, path }) => `<path transform="${transform}" d="${path}"/>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="#221e62" fill-rule="evenodd">${paths}</svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export default function Wordmark() {
  return (
    <svg
      className="wordmark"
      aria-hidden="true"
      viewBox={viewBox}
      fill="currentColor"
      fillRule="evenodd"
    >
      {letters.map(({ letter, transform, path }, i) => (
        <g key={i} transform={transform} data-glyph={letter} style={{ '--glyph': i } as CSSProperties}>
          <path d={path} />
        </g>
      ))}
    </svg>
  )
}
