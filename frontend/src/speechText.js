const hours = ['doce','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once']
function time(h, m) {
  const n = Number(h), minutes = Number(m)
  const period = n < 6 ? 'de la madrugada' : n < 12 ? 'de la mañana' : n < 20 ? 'de la tarde' : 'de la noche'
  return `${hours[n % 12]}${minutes === 0 ? '' : minutes === 30 ? ' y media' : ` y ${minutes} minutos`} ${period}`
}
const clock = '(\\d{1,2}):([0-5]\\d)'
export function normalizeSpeech(text, lang = 'es') {
  if (lang === 'en') return normalizeEnglish(text)
  return text.replace(new RegExp(`\\b${clock}\\s*[–—-]\\s*${clock}\\b`, 'g'), (_, h,m,h2,m2) => `de ${time(h,m)} a ${time(h2,m2)}`)
    .replace(new RegExp(`\\b${clock}\\b`, 'g'), (_,h,m) => time(h,m))
    .replace(/(\d+)(?:[,.](\d{1,2}))?\s*€/g, (_, euros, cents) => `${euros} ${euros === '1' ? 'euro' : 'euros'}${Number(cents) ? ` con ${Number(cents.padEnd(2,'0'))} céntimos` : ''}`)
    .replace(/(\d+)\s*(kg|g|ml|l|cm|%)(?![\p{L}])/gu, (_,n,u) => `${n} ${({kg:'kilogramos',g:'gramos',ml:'mililitros',l:'litros',cm:'centímetros','%':'por ciento'})[u]}`)
    .replace(/\bpers\./gi,'personas').replace(/\bLun\s*[–-]\s*Vie\b/gi,'de lunes a viernes')
    .replace(/⚠️?/gu,'Atención. ').replace(/·/g, '; ').replace(/✳|↗|↓|↑/gu,' ').replace(/[*_#]/g,'').replace(/\s+/g,' ').trim()
}
export function menuSpeech(dishes, allergens, onlyAllergens = false, lang = 'es', t = value => value) {
  if (lang === 'en') return 'Absence of cross-contamination cannot be guaranteed. Consult staff. ' + dishes.map(dish => {
    const item = allergens.platos.find(p => p.id === dish.id)
    const declared = !item || item.alergenos == null ? 'Allergen information is unconfirmed.' : item.alergenos.length ? `Declared allergens: ${item.alergenos.map(value => t(value)).join(', ')}.` : 'No allergens declared according to available information.'
    return [t(dish.nombre), onlyAllergens ? '' : `${t(dish.categoria)}. ${t(dish.descripcion)}. €${dish.precio.toFixed(2)}`, declared, item?.nota ? t(item.nota) : ''].filter(Boolean).join('. ')
  }).join('. ') + '.'
  return 'No se garantiza ausencia de contaminación cruzada. Consulta con el personal. ' + dishes.map(dish => {
    const item = allergens.platos.find(p => p.id === dish.id)
    const declared = !item || item.alergenos == null ? 'Información de alérgenos no confirmada.' : item.alergenos.length ? `Alérgenos declarados: ${item.alergenos.join(', ')}.` : 'Ningún alérgeno declarado según los datos disponibles.'
    return [dish.nombre, onlyAllergens ? '' : `${dish.categoria === 'Bevande' ? 'Bebidas' : dish.categoria}. ${dish.descripcion}. ${dish.precio.toFixed(2)} €`, declared, item?.nota].filter(Boolean).join('. ')
  }).join('. ') + '.'
}

function normalizeEnglish(text) {
  const clock = '([01]?\\d|2[0-3]):([0-5]\\d)'
  const time = (h,m) => `${Number(h)%12 || 12}${m === '00' ? '' : `:${m}`} ${Number(h)<12 ? 'a.m.' : 'p.m.'}`
  const money = (_,amount) => { const [whole, fraction = ''] = amount.replace(',', '.').split('.'); const cents = Number(fraction.padEnd(2,'0')); return `${whole} ${Number(whole)===1?'euro':'euros'}${cents ? ` and ${cents} ${cents===1?'cent':'cents'}` : ''}` }
  return text.replace(new RegExp(`\\b${clock}\\s*[–—-]\\s*${clock}\\b`, 'g'), (_,h,m,h2,m2) => `from ${time(h,m)} to ${time(h2,m2)}`)
    .replace(new RegExp(`\\b${clock}\\b`, 'g'), (_,h,m) => time(h,m))
    .replace(/€\s*(\d+(?:[.,]\d{1,2})?)/g, money).replace(/(\d+(?:[.,]\d{1,2})?)\s*€/g, money)
    .replace(/(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|cm|%)(?![\p{L}])/gu, (_,n,u) => `${n} ${{kg:'kilograms',g:'grams',ml:'millilitres',l:'litres',cm:'centimetres','%':'percent'}[u]}`)
    .replace(/⚠️?/gu,'Warning. ').replace(/·/g,'; ').replace(/✳|↗|↓|↑/gu,' ').replace(/[*_#]/g,'').replace(/\s+/g,' ').trim()
}

// Keep utterances short for browser voices that cannot handle long passages.
export function speechChunks(text, limit = 180) {
  const chunks = []
  let rest = text.trim()
  while (rest.length > limit) {
    let end = rest.lastIndexOf(' ', limit)
    if (end <= 0) end = limit
    chunks.push(rest.slice(0, end).trim())
    rest = rest.slice(end).trim()
  }
  if (rest) chunks.push(rest)
  return chunks
}
