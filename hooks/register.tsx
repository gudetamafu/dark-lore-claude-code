import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Colors sampled from darklorebbs.com (board.css and the Index page's <style>),
// not guessed:
//   --tb-amber  #c8923a   the one dominant light: accent, tool rows, brackets
//   --tb-parch  #e8d4a0   scroll parchment: secondary text
//   --tb-red    #922a12   danger
//   rgba(255,246,214)     #fff6d6, scroll highlight: primary text
//   rgba(20,12,6)         #140c06, button backing: the page
//   #1e1008               status-bar rule: cards
//   rgba(40,24,10)        #28180a, open button: panels
//   #2e1a0a               menu ink ramp: menus
//   #b4862c, #e6bf66      the board's gold ramp: muted text, headings
//   #ff8a30               title glow: warning
//   #7a68c8               "BBS" title glow: pro
//   #2f7470               the scene's teal water (the CSS has no green): success
const { theme, problems } = makeColors({
  label: 'Dark Lore Tavern',
  only: 'dark',
  roles: {
    accent: '#c8923a',
    danger: '#922a12',
    success: '#2f7470',
    warning: '#ff8a30',
    pro: '#7a68c8',
  },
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

// The reading voice. The theme can only name a generic family, so serif stands
// in for IM Fell English, and mono for VT323.
const userMessage: ThemeMessageRule = {
  color: '#fff6d6',
  backgroundColor: '#28180a',
  borderColor: '#87591a',
  borderWidth: 1,
  radius: 2,
  paddingX: 16,
  paddingY: 12,
  shadow: { y: 2, blur: 12, color: '#000000aa' },
}

// Claude's reply: a dark board with amber corner brackets, like a BBS frame.
const assistantMessage: ThemeMessageRule = {
  color: '#fff6d6',
  backgroundColor: '#140c06',
  padding: 18,
  shadow: { y: 2, blur: 14, color: '#000000aa' },
  fill: {
    vector: {
      viewBox: 48,
      slice: 12,
      paths: [
        { d: 'M0 0H48V48H0Z', color: '#140c06' },
        { d: 'M0.5 0.5H47.5V47.5H0.5Z', strokeWidth: 1, color: '#40220a' },
        { d: 'M1.5 10V1.5H10M38 1.5H46.5V10M46.5 38V46.5H38M10 46.5H1.5V38', strokeWidth: 1.5, color: '#c8923a' },
      ],
    },
  },
}

const GROUND: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'harbour', glass: { blur: 12, tint: '#140c06', opacity: 0.8 } },
}

const LOOK: ThemeSetArgs = {
  ...GROUND,
  style: {
    Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 26 },
    // Cinzel Decorative's stand-in: bold, spaced serif in the board's gold.
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 1.5, color: '#e6bf66' },
    UserMessage: userMessage,
    AssistantMessage: assistantMessage,
    // The BBS bits: tool rows set like the site's status bar.
    ToolUse: {
      fontFamily: ['mono'],
      color: '#c8923a',
      backgroundColor: '#050305',
      borderColor: '#1e1008',
      radius: 2,
      paddingX: 10,
      paddingY: 4,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set

    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An older build that doesn't take `style`: keep the colors and the scene.
      $.ui.log(String(error))
      set = await $.theme.set(GROUND)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'harbour') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return (
      <Svg
        source={SCENE}
        alt="A painted island harbour at sunset: a tavern on stilts with lit windows, a moored sloop and palms against an amber sky"
        isInteractive
      />
    )
  })
}
