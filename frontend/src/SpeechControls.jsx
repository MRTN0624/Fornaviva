import { useTranslation } from './i18n'
import { normalizeSpeech, speechChunks } from './speechText'
import { useEffect, useRef, useState } from 'react'

export function useSpeech(lang = 'es') {
  const supported = typeof window !== 'undefined' && !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function'
  const t = useTranslation()
  const current = useRef(null)
  const [state, setState] = useState({ id: null, status: 'idle', error: '' })
  function stop(id) {
    if (!current.current || (id && current.current.id !== id)) return
    current.current = null
    window.speechSynthesis.cancel()
    setState({ id: null, status: 'idle', error: '' })
  }
  useEffect(() => () => {
    if (current.current) {
      current.current = null
      window.speechSynthesis.cancel()
    }
  }, [lang])
  useEffect(() => { setState({ id: null, status: 'idle', error: '' }) }, [lang])
  function play(id, text) {
    if (!supported || !text?.trim()) return
    stop()
    const chunks = speechChunks(normalizeSpeech(text, lang))
    if (!chunks.length) return
    const synth = window.speechSynthesis
    const session = { id, utterance: null }
    current.current = session
    const finish = error => {
      if (current.current !== session) return
      current.current = null
      setState({ id, status: 'idle', error })
    }
    const next = index => {
      if (current.current !== session) return
      if (index >= chunks.length) { finish(''); return }
      const utterance = new window.SpeechSynthesisUtterance(chunks[index])
      utterance.lang = lang === 'en' ? 'en-GB' : 'es-ES'
      const voices = synth.getVoices?.() ?? []
      const voice = voices.find(v => v.localService && v.lang === utterance.lang) || voices.find(v => v.localService && v.lang.toLowerCase().startsWith(lang))
      if (voice) utterance.voice = voice
      session.utterance = utterance
      utterance.onend = () => { if (session.utterance === utterance) next(index + 1) }
      utterance.onerror = () => { if (session.utterance === utterance) finish(t('No se ha podido reproducir la lectura.')) }
      try { synth.speak(utterance) } catch { finish(t('No se ha podido reproducir la lectura.')) }
    }
    setState({ id, status: 'playing', error: '' })
    next(0)
  }
  function pause(id) {
    if (current.current?.id !== id) return
    window.speechSynthesis.pause()
    setState(old => ({ ...old, status: 'paused' }))
  }
  function resume(id) {
    if (current.current?.id !== id) return
    window.speechSynthesis.resume()
    setState(old => ({ ...old, status: 'playing' }))
  }
  return { supported, state, play, pause, resume, stop }
}

// Read rendered content, excluding controls and collapsed details.
export function sectionText(id, includeCollapsed = false) {
  const section = document.getElementById(id)
  if (!section) return ''
  const clone = section.cloneNode(true)
  clone.querySelectorAll('button, [aria-hidden="true"], [hidden], [data-no-speech], .fv-visually-hidden').forEach(node => node.remove())
  if (!includeCollapsed) clone.querySelectorAll('details:not([open])').forEach(node => node.remove())
  return Array.from(clone.querySelectorAll('h1,h2,h3,p,dt,dd,.dish-title-row strong,.dish-category,summary'))
    .map(node => { node.querySelectorAll('br').forEach(br => br.replaceWith(' ')); return node.textContent.trim() }).filter(Boolean).join('. ')
}

export default function SpeechControls({ speech, id, label, getText, choices }) {
  const t = useTranslation()
  if (!speech) return null
  if (!speech.supported) return <p className="speech-unavailable">{t('Lectura por voz no disponible en este navegador.')}</p>
  const active = speech.state.id === id
  const status = active ? speech.state.status : 'idle'
  return <div className="speech-controls" role="group" aria-label={t(label)} data-no-speech="true">
    {choices ? choices.map(choice => <button key={choice.label} type="button" onClick={() => speech.play(id, choice.getText())}>{choice.label}</button>) : <button type="button" onClick={() => speech.play(id, getText())}>{t('Leer')}</button>}
    <button type="button" aria-disabled={status !== 'playing'} onClick={() => status === 'playing' && speech.pause(id)}>{t('Pausar')}</button>
    <button type="button" aria-disabled={status !== 'paused'} onClick={() => status === 'paused' && speech.resume(id)}>{t('Continuar')}</button>
    <button type="button" aria-disabled={status === 'idle'} onClick={() => status !== 'idle' && speech.stop(id)}>{t('Detener')}</button>
    <span role="status">{active && (speech.state.error || (status === 'playing' ? t('Leyendo') : status === 'paused' ? t('En pausa') : t('Lectura finalizada')))}</span>
  </div>
}
