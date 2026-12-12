# Dark Lore Tavern

A theme for Claude Code in the Claude desktop app, from [darklorebbs.com](https://www.darklorebbs.com): an island tavern at sunset, painted behind your conversation.

![The harbour Dark Lore Tavern paints behind the conversation: the tavern on its pier at left, the sun half under the sea, a sloop moored under the palms at right](images/harbour.png)

## What's in it

- **The harbour.** The tavern stands on stilts at the end of its pier: chimney smoking, windows lit, the door left ajar, the sign hung out. A lantern burns at the pier's end. Across the bay a sloop lies moored under leaning palms with her own small lamp lit. The sun is half under the sea, a far sail is out on the horizon, and the first stars are coming out.
- **It moves, slowly.** The stars twinkle, smoke rises, the boats bob, the sign and the palms sway, the lamps breathe and the water glitters under the sun. Nothing hurries.
- **The middle stays clear.** The scene keeps to the edges, so the conversation sits over open sky and sea, on a pane of frosted glass.
- **The frames.** Claude's replies sit on a dark board with amber corner brackets, like a BBS frame. Your own messages sit on dark wood with an amber edge. Tool calls are set like the site's status bar: amber monospace on near-black.
- **The type.** Reading text is serif, and headings are a bold, spaced serif in the board's gold. A theme can name a family but not a font, so your system's serif and monospace stand in for the site's IM Fell English and VT323.
- **The colours** are all sampled from darklorebbs.com.

## Install

In a Claude Code session, add the tavern's marketplace, then install the theme:

```
/plugin marketplace add gudetamafu/dark-lore-claude-code
/plugin install darklore-tavern@dark-lore
```

Pick **Install for you**, so it shows in every session. In the desktop app you can also just ask Claude, in a Code tab session, to install `darklore-tavern` from `gudetamafu/dark-lore-claude-code`.

From a shell, one line does both:

```
claude plugin install darklore-tavern --marketplace gudetamafu/dark-lore-claude-code
```

**Where it shows:** the Code tab of the Claude desktop app, in local sessions. The terminal doesn't draw it. If the desktop app can't paint it, the mod puts a line in the status bar saying why; updating the app is usually the fix. Tested on Windows. Not yet tried on a Mac.

**To put the old look back,** open **+** → **Manage plugins** in the Code tab and turn off `darklore-tavern`, or uninstall it.

**To update,** run `claude plugin update darklore-tavern@dark-lore`. Marketplaces like this one don't update on their own unless you turn that on.

## What it does on your machine

A mod is code that runs with your permissions, so here is all of this one. It handles two events: when a session starts, it sets the theme, and when the app draws its backdrop, it hands over the harbour. All it asks of Claude Code is to set the theme, draw the scene, and show a line if it can't paint. It reads none of your files, starts no programs, makes no network calls and calls no model. The harbour itself is one SVG with no images, fonts or links in it.

To check before you install, clone this repository and run `claude plugin validate .` in it. Its `hooks:` and `calls:` lines say the same:

```
hooks: session.start, ui.render{component=Backdrop}
calls: $.theme.set, $.ui.log, $.ui.resolve, $.ui.status, $.ui.toast
```

## Inside

- `hooks/register.tsx`: the look, and the two hooks
- `hooks/scene.ts`: the harbour, as one SVG
- `hooks/make-colors.js`: Claude Code's own colour helper, copied in unchanged
- `hooks/look.test.tsx`: four tests. Run them with `claude plugin test .`

## Licence

The mod's own code is under the MIT licence ([`LICENSE`](LICENSE)). `hooks/make-colors.js` is Claude Code's colour helper, included unchanged as its header asks, and isn't covered by that licence.

## Also from the tavern

- [Dark Lore](https://community.obsidian.md/themes/dark-lore), the same tavern as a theme for Obsidian.
- [Where Was I](https://github.com/gudetamafu/where-was-i), a plugin for Obsidian: open your vault and see where you left off and what's next.
- [Review Adjudicator](https://github.com/gudetamafu/review-adjudicator), a method and a small script for ruling on an AI's review one finding at a time.

How each was made is in the loft at [darklorebbs.com](https://www.darklorebbs.com/loft).

## Coffee

Dark Lore Tavern is free. Coffee money, if you've a coin and the mood: [ko-fi.com/darklorebbs](https://ko-fi.com/darklorebbs).
