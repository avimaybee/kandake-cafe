import { useEffect, useRef, useState } from 'react'
import { Icon } from './Art'
import Dialog from './Dialog'
import type { Language } from './content'
import { visitCopy } from './visitCopy'
import { mark, guestLeft, guestRight } from './images'
import { printWordmark } from './Wordmark'

const imageFiles = [mark, guestLeft, guestRight, printWordmark()]

function loadImage(src: string) {
  const image = new Image()
  image.src = src
  return image.decode().then(() => image)
}

// Split the personal note at spaces when possible, and fit unbroken words too.
function wrapNote(ctx: CanvasRenderingContext2D, note: string, maxWidth: number) {
  const lines = ['']
  for (const word of note.trim().split(/\s+/)) {
    const last = lines.length - 1
    const candidate = [lines[last], word].filter(Boolean).join(' ')
    if (ctx.measureText(candidate).width <= maxWidth) {
      lines[last] = candidate
      continue
    }
    if (lines[last]) lines.push('')
    for (const char of word) {
      if (ctx.measureText(lines[lines.length - 1] + char).width > maxWidth) lines.push('')
      lines[lines.length - 1] += char
    }
  }
  return lines
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  lang: Language,
  note: string,
  [mark, left, right, name]: HTMLImageElement[],
) {
  const t = visitCopy[lang]
  const ink = '#221e62'
  const paper = '#fffbf1'
  const red = '#dc4129'
  const baseline = 914
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 1600, 1050)
  // Match the diagonal red and blue postage stripes of the visit card.
  ctx.save()
  ctx.lineWidth = 25
  for (let x = -30; x < 1660; x += 62) {
    ctx.strokeStyle = (x + 30) % 124 === 0 ? red : ink
    ctx.beginPath()
    ctx.moveTo(x, -2)
    ctx.lineTo(x - 17, 24)
    ctx.stroke()
  }
  ctx.fillStyle = paper
  ctx.fillRect(0, 16, 1600, 40)
  ctx.restore()
  ctx.drawImage(left, -8, 202, 552, 690)
  ctx.drawImage(right, 1030, 202, 581, 690)
  ctx.strokeStyle = '#302886'
  ctx.lineWidth = 2.8
  ctx.beginPath()
  ctx.moveTo(489, 835)
  ctx.bezierCurveTo(591, 833, 614, 843, 701, 838)
  ctx.bezierCurveTo(769, 832, 873, 843, 1056, 835)
  ctx.stroke()
  ctx.drawImage(mark, 606, 87, 83, 64)
  ctx.drawImage(name, 706, 85, 291, 73)
  ctx.textAlign = 'center'
  ctx.fillStyle = ink
  const title = t.invitation.heading
  let size = 158
  do {
    ctx.font = `780 ${size}px "Bricolage Grotesque Variable", sans-serif`
    size -= 2
  } while (title.some((line) => ctx.measureText(line).width > 666) && size > 66)
  const y = (note.trim() ? 353 : 424) - (size - 100) * 0.36
  ctx.fillText(title[0], 800, y)
  ctx.fillText(title[1], 800, y + size)
  const underline = y + size + 63
  ctx.strokeStyle = red
  ctx.lineCap = 'round'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.moveTo(648, underline)
  ctx.quadraticCurveTo(770, underline - 33, 954, underline - 13)
  ctx.stroke()
  ctx.fillStyle = ink
  let noteSize = 51
  let lines: string[]
  do {
    ctx.font = `490 ${noteSize}px "Shantell Sans Variable", sans-serif`
    lines = wrapNote(ctx, note, 526)
    noteSize -= 2
  } while (lines.length > 3 && noteSize > 17)
  lines.forEach((line, idx) =>
    ctx.fillText(line, 800, 698 + (idx - (lines.length - 1) / 2) * noteSize * 1.36, 526),
  )
  ctx.fillRect(0, baseline, 1600, 1050 - baseline)
  ctx.fillStyle = paper
  ctx.font = '650 44px "Hanken Grotesk Variable", sans-serif'
  ctx.fillText(`Kandake Café   •   ${t.address}   •   ${t.city}`, 800, 998, 1490)
}

export default function Invitation({ lang, onDismiss }: { lang: Language; onDismiss: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const t = visitCopy[lang].invitation
  const [images, setImages] = useState<HTMLImageElement[]>()
  const [note, setNote] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([Promise.all(imageFiles.map(loadImage)), document.fonts.ready])
      .then(([loaded]) => {
        if (active) setImages(loaded)
      })
      .catch(() => {
        if (active) setError(true)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (ctx && images) drawCard(ctx, lang, note, images)
  }, [images, lang, note])

  function download() {
    if (!images || !canvas.current) return
    try {
      canvas.current.toBlob((file) => {
        if (!file) {
          setError(true)
          return
        }
        const link = document.createElement('a')
        const url = URL.createObjectURL(file)
        link.href = url
        link.download = `Kandake-${lang}.png`
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      }, 'image/png')
    } catch {
      setError(true)
    }
  }

  return (
    <Dialog className="invitation" lang={lang} onDismiss={onDismiss} labelledBy="invitation-title">
      <h3 id="invitation-title">{t.title}</h3>
      <canvas
        width="1600"
        height="1050"
        ref={canvas}
        aria-label={`${t.heading.join(' ')} ${note} ${visitCopy[lang].address}, ${visitCopy[lang].city}`}
        role="img"
      />
      <div className="invitation-fields">
        <label htmlFor="message" className="flex items-center justify-between font-semibold">
          {t.message}
          <span className="text-sm tabular-nums">{note.length}/42</span>
        </label>
        <input
          id="message"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={42}
          placeholder={t.placeholder}
          autoComplete="off"
        />
        {error && <p role="alert">{t.error}</p>}
        <button disabled={!images} onClick={download} className="button">
          {t.save}
          <Icon name="down" />
        </button>
      </div>
    </Dialog>
  )
}
