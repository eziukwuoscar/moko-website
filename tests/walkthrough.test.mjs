import assert from 'node:assert/strict'
import test from 'node:test'
import { steps, playback } from '../src/components/sections/HowItWorks/walkthrough.ts'

const start = { index: 0, playing: true }

test('automatic playback stops at the open recommendation', () => {
  let state = start
  for (const index of [1, 2, 3]) {
    state = playback(state, { type: 'tick' })
    assert.deepEqual(state, { index, playing: index !== 3 })
  }
  assert.match(steps[state.index].result, /Open/)
  assert.deepEqual(playback(state, { type: 'tick' }), state)
  assert.deepEqual(playback(state, { type: 'toggle' }), start)
})

test('direct selection and Next pause playback, including the return to the baseline', () => {
  const risk = playback(start, { type: 'select', index: 2 })
  assert.deepEqual(risk, { index: 2, playing: false })
  assert.deepEqual(playback(risk, { type: 'tick' }), risk)
  assert.deepEqual(playback(risk, { type: 'toggle' }), { index: 2, playing: true })
  assert.deepEqual(playback(start, { type: 'next' }), { index: 1, playing: false })
  assert.deepEqual(playback({ index: 3, playing: false }, { type: 'next' }), {
    index: 0,
    playing: false,
  })
})

test('pause and resume keep the same scene', () => {
  const paused = playback(start, { type: 'toggle' })
  assert.deepEqual(paused, { index: 0, playing: false })
  assert.deepEqual(playback(paused, { type: 'toggle' }), start)
})
