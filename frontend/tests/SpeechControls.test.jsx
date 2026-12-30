// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import SpeechControls, { useSpeech, sectionText } from '../src/SpeechControls'

afterEach(() => { cleanup(); vi.unstubAllGlobals() })
function Harness() {
  const speech = useSpeech()
  return <><SpeechControls speech={speech} id="web" label="Web" getText={() => 'Hola'} /><SpeechControls speech={speech} id="chat" label="Chat" getText={() => 'Pizza'} /></>
}
it('does not speak automatically; supports pause, resume, stop and switching sources', () => {
  const synth = { speak: vi.fn(), cancel: vi.fn(), pause: vi.fn(), resume: vi.fn(), getVoices: () => [] }
  vi.stubGlobal('speechSynthesis', synth)
  vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(text) { this.text = text } })
  render(<Harness />)
  expect(synth.speak).not.toHaveBeenCalled()
  fireEvent.click(screen.getAllByRole('button', { name: 'Leer' })[0])
  expect(synth.speak.mock.calls[0][0].text).toBe('Hola')
  fireEvent.click(screen.getAllByRole('button', { name: 'Pausar' })[0])
  expect(synth.pause).toHaveBeenCalledOnce()
  fireEvent.click(screen.getAllByRole('button', { name: 'Continuar' })[0])
  expect(synth.resume).toHaveBeenCalledOnce()
  fireEvent.click(screen.getAllByRole('button', { name: 'Leer' })[1])
  expect(synth.cancel).toHaveBeenCalledOnce()
  expect(synth.speak.mock.calls[1][0].text).toBe('Pizza')
  fireEvent.click(screen.getAllByRole('button', { name: 'Detener' })[1])
  expect(synth.cancel).toHaveBeenCalledTimes(2)
})
it('provides a fallback when speech is unavailable', () => {
  vi.stubGlobal('speechSynthesis', undefined)
  render(<Harness />)
  expect(screen.getAllByText(/Lectura por voz no disponible/)).toHaveLength(2)
})
it('reads only selected section content and open details', () => {
  render(<section id="sample"><h2>Carta</h2><p>Pizza</p><details><summary>Oculto</summary><p>Secreto</p></details><details open><summary>Alérgenos</summary><p>Gluten</p></details><button>Leer</button></section>)
  expect(sectionText('sample')).toBe('Carta. Pizza. Alérgenos. Gluten')
})
