// Dice Twice: o que o wasm não alcança sozinho, localStorage e Web Audio.
// `window.js` chama `opened` uma vez e `stepped` depois de cada quadro.

const KEY = 'dice-twice:save'
const NOTICE = { clear: 0, loadFailed: 1, noBackup: 2, saveFailed: 3 }
const SAVE_BIT = 256
const WAV_ROOM = 1 << 20
const encoder = new TextEncoder()
const decoder = new TextDecoder()

let wasm = null
let handle = 0n
let blocked = false
let notice = NOTICE.clear
let audio = null
const sounds = new Map()

// Empresta `size` bytes da memória do wasm durante `use`.
function scratch(size, use) {
  const ptr = wasm.blood_alloc(size, 16) >>> 0
  if (!ptr) throw Error('Wasm allocation failed')
  try { return use(ptr) } finally { wasm.blood_free(ptr, size) }
}

function setNotice(code) {
  if (code === notice) return false
  notice = code
  wasm.set_notice(handle, code)
  return true
}

// Copia o progresso ilegível para uma chave livre antes de qualquer gravação.
function keepCopy(text) {
  try {
    let target = `${KEY}.bak`
    for (let n = 2; localStorage.getItem(target) !== null; n++) {
      // Recarregar com o mesmo texto ruim não empilha cópias iguais.
      if (localStorage.getItem(target) === text) return true
      target = `${KEY}.bak${n}`
    }
    localStorage.setItem(target, text)
    return true
  } catch {
    return false
  }
}

function load() {
  let text
  try {
    text = localStorage.getItem(KEY)
  } catch {
    blocked = true
    setNotice(NOTICE.saveFailed)
    return
  }
  if (text === null) return
  const bytes = encoder.encode(text)
  const ok = bytes.length > 0 && scratch(bytes.length, ptr => {
    new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes)
    return !!wasm.restore_save(handle, ptr, bytes.length)
  })
  if (ok) return
  blocked = !keepCopy(text)
  setNotice(blocked ? NOTICE.noBackup : NOTICE.loadFailed)
}

function save() {
  if (blocked) return false
  const text = scratch(4096, ptr => {
    const len = wasm.read_save(handle, ptr, 4096) >>> 0
    return len ? decoder.decode(new Uint8Array(wasm.memory.buffer, ptr, len).slice()) : ''
  })
  try {
    if (!text) throw Error('empty save')
    localStorage.setItem(KEY, text)
    return setNotice(NOTICE.clear)
  } catch {
    return setNotice(NOTICE.saveFailed)
  }
}

function synth(code) {
  return scratch(WAV_ROOM, ptr => {
    const len = wasm.sound_wav(code, ptr, WAV_ROOM) >>> 0
    return len ? new Uint8Array(wasm.memory.buffer, ptr, len).slice().buffer : null
  })
}

function buffer(code) {
  if (!sounds.has(code)) {
    const wav = synth(code)
    sounds.set(code, wav ? audio.decodeAudioData(wav) : Promise.resolve(null))
  }
  return sounds.get(code)
}

// Sem som o jogo continua: só avisa no console.
function play(code) {
  if (!audio || audio.state !== 'running') return
  buffer(code).then(data => {
    if (!data) return
    const source = audio.createBufferSource()
    source.buffer = data
    source.connect(audio.destination)
    source.start()
  }).catch(err => console.warn('som indisponível', err))
}

// O navegador só libera áudio depois de um gesto.
function unlock() {
  const Context = window.AudioContext || window.webkitAudioContext
  if (!Context) return
  audio ??= new Context()
  if (audio.state === 'suspended') audio.resume().catch(() => {})
}

if (typeof window !== 'undefined') {
  for (const type of ['pointerdown', 'pointerup', 'keydown']) {
    window.addEventListener(type, unlock, { capture: true })
  }
}

export function opened(exports, surface) {
  wasm = exports
  handle = surface
  load()
}

// Devolve `true` quando o aviso mudou e o quadro precisa ser redesenhado.
export function stepped() {
  const flags = wasm.take_events(handle) >>> 0
  if (flags & 255) play(flags & 255)
  return flags & SAVE_BIT ? save() : false
}
