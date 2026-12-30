import { useContext } from "react"
import { LanguageContext, useTranslation } from "./i18n"
import SpeechControls from './SpeechControls'

import { useEffect, useRef, useState } from 'react'
import './ChatWidget.css'

const INTRO = {
  role: 'assistant',
  text: '¡Ciao! Soy el asistente de Fornaviva. Pregúntame por nuestra carta, horarios, alérgenos, servicios o reservas simuladas.',
}

const MAX_MESSAGE = 2000
const MAX_ASSISTANT_HISTORY = 6000
const MAX_HISTORY = 20000
const REQUEST_TIMEOUT = 20000

function ChefAvatar({ className }) {
  return <img className={className} src="/chef.svg" alt="" />
}

function formatInline(text) {
  return text
    .split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/g)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={index}>{part.slice(2, -2)}</strong>
      }

      if (
        part.length > 2 &&
        ((part.startsWith('*') && part.endsWith('*')) ||
         (part.startsWith('_') && part.endsWith('_')))
      ) {
        return <em key={index}>{part.slice(1, -1)}</em>
      }

      return part
    })
}

function MessageContent({ message }) {
  const t = useTranslation()
  const lang = useContext(LanguageContext)
  if (message.role === 'user') {
    return message.text
  }

  const limitedNotice = message.text.match(
    /^⚠️?\s*\[(?:Modo limitado|Limited mode)\s*—\s*([^\]]+)\]\s*/i
  )

  const content = limitedNotice
    ? message.text.slice(limitedNotice[0].length)
    : message.text

  const normalized = content.replace(
    /[ \t]+-[ \t]+(?=\*\*[^*\r\n]+\*\*:)/g,
    '\n- '
  )

  const lines = normalized.split(/\r?\n/)
  const blocks = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    const bullet = /^\s*[-*•]\s+/
    const numbered = /^\s*\d+[.)]\s+/

    if (!line.trim()) {
      index += 1
      continue
    }

    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line)
      const pattern = ordered ? numbered : bullet
      const List = ordered ? 'ol' : 'ul'
      const start = index
      const items = []

      while (index < lines.length && pattern.test(lines[index])) {
        items.push(
          <li key={index}>
            {formatInline(lines[index].replace(pattern, ''))}
          </li>
        )
        index += 1
      }

      blocks.push(<List key={start}>{items}</List>)
      continue
    }

    blocks.push(
      <p key={index}>{formatInline(line)}</p>
    )

    index += 1
  }

  return (
    <div className="fv-chat-content">
      {limitedNotice && (
        <div className="fv-chat-limited">
          <strong>
            <span aria-hidden="true">⚠ </span>
            {t("Modo limitado")}
          </strong>
          <p>{limitedNotice[1]}</p>
        </div>
      )}
      {Number.isInteger(message.reservationStep) &&
        message.reservationStep >= 1 &&
        message.reservationStep <= 5 && (
          <div className="fv-reservation-progress">
            <strong>
              {lang === "en" ? `Simulated booking - Step ${message.reservationStep} of 5` : `Reserva simulada - Paso ${message.reservationStep} de 5`}
            </strong>
            <div className="fv-reservation-track" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((step) => (
                <span
                  key={step}
                  className={step <= message.reservationStep ? 'active' : ''}
                />
              ))}
            </div>
          </div>
        )}
      {blocks}
    </div>
  )
}

export default function ChatWidget({ apiBase, reserveRequest = 0, speech }) {
  const lang = useContext(LanguageContext)
  const t = useTranslation()
  const [open, setOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [reservation, setReservation] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const visibleMessages = [{...INTRO, text: t(INTRO.text)}, ...messages]
  const latestAssistant = visibleMessages.filter(message => message.role === 'assistant').at(-1)

  const endRef = useRef(null)
  const inputRef = useRef(null)
  const launcherRef = useRef(null)
  const closeRef = useRef(null)
  const restoreFocusRef = useRef(false)
  const controllerRef = useRef(null)
  const requestIdRef = useRef(0)
  const busyRef = useRef(false)

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({
        behavior: 'auto',
        block: 'end',
      })

    }
  }, [messages, open, busy, error])

  useEffect(() => {
    return () => {
      requestIdRef.current += 1
      controllerRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    if (reserveRequest) { setOpen(true); setDraft(t("Quiero reservar una mesa")) }
  }, [reserveRequest])

  useEffect(() => {
    if (open) {
      setHasOpened(true)
      closeRef.current?.focus()
    } else if (restoreFocusRef.current) {
      launcherRef.current?.focus()
      restoreFocusRef.current = false
    }
  }, [open])

  function closeChat() {
    speech?.stop('chat')
    restoreFocusRef.current = true
    setOpen(false)
  }

  async function send(event, quickText) {
    event.preventDefault()

    const text = (quickText ?? draft).trim()

    if (!text || busyRef.current || text.length > MAX_MESSAGE) {
      return
    }

    speech?.stop('chat')
    let history = messages
      .filter((message) => !message.error)
      .slice(-20)
      .map((message) => ({
        rol: message.role === 'user' ? 'user' : 'assistant',
        contenido: message.text.slice(0, message.role === 'user' ? MAX_MESSAGE : MAX_ASSISTANT_HISTORY),
      }))

    while (history.reduce((sum, message) => sum + message.contenido.length, 0) > MAX_HISTORY) {
      history = history.slice(1)
    }

    const requestId = ++requestIdRef.current
    const controller = new AbortController()

    controllerRef.current = controller
    busyRef.current = true

    setMessages((current) => [
      ...current,
      { role: 'user', text },
    ])
    setDraft('')
    setError('')
    setBusy(true)

    const timeout = setTimeout(() => {
      controller.abort()
    }, REQUEST_TIMEOUT)

    try {
      const response = await fetch(`${apiBase}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mensaje: text,
          historial: history,
          estado_reserva: reservation,
          idioma: lang,
        }),
        signal: controller.signal,
      })

      if (requestId !== requestIdRef.current) {
        return
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()

      if (requestId !== requestIdRef.current) {
        return
      }

      if (
        !data ||
        typeof data !== 'object' ||
        typeof data.respuesta !== 'string'
      ) {
        throw new Error('Respuesta inválida del servidor')
      }

      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          text: data.respuesta,
          reservationStep: data.estado_reserva?.activa === true
            ? data.estado_reserva.paso
            : null,
        },
      ])

      setReservation(data.estado_reserva ?? null)
    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return
      }

      if (err.name === 'AbortError') {
        setError(
          t("El asistente ha tardado demasiado en responder. Inténtalo de nuevo."),
        )
      } else {
        setError(
          t("No se ha podido conectar con el asistente. Inténtalo de nuevo en unos instantes."),
        )
      }
    } finally {
      clearTimeout(timeout)

      if (requestId === requestIdRef.current) {
        controllerRef.current = null
        busyRef.current = false
        setBusy(false)
      }
    }
  }

  function reset() {
    speech?.stop('chat')
    requestIdRef.current += 1

    controllerRef.current?.abort()
    controllerRef.current = null
    busyRef.current = false

    setMessages([])
    setReservation(null)
    setDraft('')
    setError('')
    setBusy(false)
  }

  return (
    <div className="fv-chat-root">
      {open && (
        <section
          className="fv-chat-panel"
          id="fv-chat-panel"
          role="dialog"
          aria-label={t("Asistente de Fornaviva")}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              speech?.stop('chat')
              setOpen(false)
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              closeChat()
            }
          }}
        >
          <header className="fv-chat-header">
            <div className="fv-chat-identity">
              <ChefAvatar className="fv-chat-avatar" />
              <span className="fv-chat-overline">
                {t("FORNAVIVA · ASISTENTE")}
              </span>
              <strong>{t("¿En qué te ayudamos?")}</strong>
            </div>

            <div className="fv-chat-header-actions">
              <button
                type="button"
                onClick={reset}
                title={t("Nueva conversación")}
                aria-label={t("Nueva conversación")}
              >
                ↺
              </button>

              <button
                type="button"
                ref={closeRef}
                onClick={closeChat}
                title={t("Cerrar chat")}
                aria-label={t("Cerrar chat")}
              >
                ×
              </button>
            </div>
          </header>

          <div
            className="fv-chat-messages"
            role="log"
            tabIndex={0}
            aria-label={t("Historial de conversación")}
            aria-live="polite"
            aria-relevant="additions text"
          >
            {visibleMessages.map((message, index) => (
              <div
                key={index}
                className={`fv-chat-bubble ${
                  message.role === 'user'
                    ? 'fv-chat-user'
                    : 'fv-chat-assistant'
                }`}
              >
                <span className="fv-visually-hidden">{message.role === 'user' ? t("Tú: ") : t("Asistente: ")}</span>
                <MessageContent message={message} />
              </div>
            ))}

            {busy && (
              <div className="fv-chat-bubble fv-chat-assistant fv-chat-wait">
                <span className="fv-visually-hidden">
                  {t("El asistente está preparando una respuesta.")}
                </span>
                <span className="fv-chat-typing" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}

            {error && (
              <div className="fv-chat-error" role="alert">
                <strong>
                  <span aria-hidden="true">⚠ </span>
                  {t("No se ha podido responder")}
                </strong>
                <p>{error}</p>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <SpeechControls speech={speech} id="chat" label={t("Lectura de la última respuesta")} getText={() => latestAssistant.text.replace(/[*_#]/g, '')} />
          {!messages.length && !busy && <div className="fv-quick" aria-label={t("Consultas rápidas")}>{["Horarios", "Servicios", "Alérgenos", "Quiero reservar una mesa"].map(q => <button key={q} type="button" onClick={e => send(e, t(q))}>{t(q)}</button>)}</div>}
          <form className="fv-chat-form" onSubmit={send}>
            <label
              htmlFor="fv-chat-input"
              className="fv-visually-hidden"
            >
              {t("Escribe tu pregunta")}
            </label>

            <input
              ref={inputRef}
              id="fv-chat-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={MAX_MESSAGE}
              placeholder={t("Escribe tu pregunta…")}
              disabled={busy}
            />

            <button
              type="submit"
              disabled={busy || !draft.trim()}
              aria-label={t("Enviar mensaje")}
            >
              ↗
            </button>
          </form>

          <p className="fv-chat-disclaimer">
            {t("Restaurante ficticio · Reservas simuladas · Confirma alérgenos con el personal")}
          </p>
        </section>
      )}

      {!open && (
        <button
          ref={launcherRef}
          className="fv-chat-launcher"
          type="button"
          aria-expanded={false}
          aria-haspopup="dialog"
          aria-label={t("Abrir asistente de Fornaviva")}
          onClick={() => setOpen(true)}
        >
          {!hasOpened && (
            <span className="fv-chat-hint" aria-hidden="true">
              {t("¿Te ayudo?")}
            </span>
          )}
          <ChefAvatar className="launcher-avatar" />
        </button>
      )}
    </div>
  )
}
