---
name: twinky
sub: Tree Lights You Can Play
intro: My animated Christmas tree lights.
play: /twinky/
poster: /media/twinky-tree.jpg
---

I've always been a light enjoyer. Building my own individually addressable LEDs for a tree could have been a fun adventure, I guess, but really I just wanted some fancy lights. So in 2024 I got 800 Twinkly lights in two strips and wrapped my tree.

What sold me on Twinkly is that it can work out where every one of your lights actually sits on the tree, so an animation doesn't just run along the strand, it runs across the tree. And each set of lights has a capable UDP endpoint, so you can sling your own frames at it.

In 2025 I didn't use a single one of the app's presets. Instead I built a (rather boring-looking) TUI for controlling the tree myself. It had none of the fancy "nudges" and such that Twinky has today. It had no music responsiveness, no browser-based UI and no MIDI controls.

Twinky has all of that now, and bringing interactivity and responsiveness to my art is something I'll be doing more of.

## Playing it

Here in the browser, on a simulated tree:

- <kbd>Pattern list</kbd> change pattern
- <kbd>Walk</kbd> the autopilot: it starts paused, and switched on it drifts the look a step at a time
- <kbd>Pace - +</kbd> how often it steps: slow, easy, brisk or fast
- <kbd>Reach - +</kbd> how far it goes: near, far, any or jump
- <kbd>Stay</kbd> keep to this pattern
- <kbd>Back</kbd> undo the walk's last step
- <kbd>Nudge</kbd> one step now
- <kbd>Controls</kbd> set any of the pattern's controls
- <kbd>Pin</kbd> hold a feature still while the walk moves the rest
- <kbd>Drag</kbd> look round the tree; scroll or pinch to zoom
- <kbd>H / ?</kbd> help, also the HELP button
- <kbd>Esc</kbd> close the help

At home the tree is played from two controllers. The X-Touch Mini:

- <kbd>Top row</kbd> pick the feature the knobs change
- <kbd>Knobs</kbd> turn for one option on or back, push for the next
- <kbd>Layer A / B</kbd> more knobs, for a feature with more than 8
- <kbd>MC</kbd> walk on or paused
- <kbd>Fader</kbd> walk pace, a step every 10 s at the bottom to every 1 s at the top
- <kbd>2nd</kbd> stay on the pattern
- <kbd>LOOP</kbd> pin the chosen feature
- <kbd>◀◀</kbd> undo the walk's last step
- <kbd>▶▶</kbd> nudge
- <kbd>■</kbd> save the pattern
- <kbd>●</kbd> shuffle the chosen feature
- <kbd>▶</kbd> random pattern

And the DJ2GO2:

- <kbd>Sync</kbd> Performance on or off: two patterns at once, one on each deck
- <kbd>Crossfader</kbd> blend deck A and deck B
- <kbd>Jog wheel</kbd> spin on to speed the deck up, back to slow it and run it backwards
- <kbd>Hand on top</kbd> stop the deck and scratch it
- <kbd>Pitch</kbd> the deck's own speed: 1× in the middle, down to 4×, up to ¼×
- <kbd>Play</kbd> play or pause the deck
- <kbd>Cue</kbd> run the deck backwards
- <kbd>Load 1 / 2</kbd> a new pattern onto that deck
- <kbd>Pads</kbd> hit the deck: flash, flicker, sparkles, hue
- <kbd>PFL</kbd> help

Out of Performance the DJ2GO2 plays the walk: the pads are random pattern, shuffle, walk / pause and nudge, either pitch fader is the walk's pace, and Load is a random pattern. In Performance the walk pauses, and the X-Touch's knobs drive one deck, picked with Layer A or B. The top row picks what they hold: Core, the pattern's own values, or Layers, which work like jog wheels and fall back when you let go.

To play to music:

- <kbd>Listen</kbd> hear a mic or line-in, picked in the input list
- <kbd>Listen to a tab</kbd> hear a browser tab: pick it and tick Share tab audio
- <kbd>Tap</kbd> tap the tempo in
- <kbd>Stop</kbd> stop listening

## What it needs

A browser with WebGL2. No tree needed: with no `twinky.py` to talk to, the page runs Twinky's own engine in your browser on a simulated tree.

Lighting a real tree takes Twinkly lights and `twinky.py` running on the same network. The two controllers and Listen need `twinky.py` too.

## A few of the patterns

![Aurora](/media/twinky-aurora.webp)
![Coiled Spring](/media/twinky-coiled-spring.webp)
![Rainbow Storm](/media/twinky-rainbow-storm.webp)
![Spiral Top](/media/twinky-spiral-top.webp)
