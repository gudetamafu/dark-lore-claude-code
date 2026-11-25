import { expect, test } from 'claude-code/testing'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

test('the palette paints on Desktop', () => {
  const { problems } = makeColors({
    label: 'Dark Lore Tavern',
    only: 'dark',
    roles: { accent: '#c8923a', danger: '#922a12', success: '#2f7470', warning: '#ff8a30', pro: '#7a68c8' },
    dark: {
      gray: {
        anchors: {
          'surface-0': '#140c06',
          'surface-1': '#1e1008',
          'surface-2': '#28180a',
          'surface-3': '#2e1a0a',
          'text-primary': '#fff6d6',
          'text-secondary': '#e8d4a0',
          'text-muted': '#b4862c',
        },
      },
    },
  })

  // Printed so the contrast notes show in the run.
  console.log(problems.length === 0 ? 'no contrast notes' : problems.join('\n'))
  expect(problems.some(line => line.startsWith("Desktop won't paint"))).toBe(false)
})

test('the scene stays inside the backdrop limits', () => {
  expect(SCENE.length < 131072).toBe(true)
  expect(/<image|@font-face|@import|data:|&(?!amp;|lt;|gt;|quot;|apos;)/.test(SCENE)).toBe(false)
})

test('session start sets the whole look, scene included', async ($, on) => {
  const sets: unknown[] = []

  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(sets.length).toBe(1)
  const look = sets[0] as { backdrop?: { scene?: string }; style?: object }
  expect(look.backdrop?.scene).toBe('harbour')
  expect(look.style !== undefined).toBe(true)
})

test('the harbour is drawn on desktop and mobile only', async ($, on) => {
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'darklore-tavern',
      component: 'Backdrop',
      requestId: 'backdrop',
      surface,
      props: { scene: 'harbour' },
    })

    expect((await ui.find({ type: 'Svg' })) !== undefined).toBe(true)
    await ui.unmount()
  }
})
