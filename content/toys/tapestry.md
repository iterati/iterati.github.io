---
name: Tapestries
parent: bermuda
tile: A shader instrument. Stack patterns, ride slow waves, play it with MIDI.
sub: Live, Layered Music Visualizer
intro: Tapestries draws patterns on the GPU, live: hexes, stars, pinwheels, rings. Each look is a stack of levels - a lattice, a shape, a twist, a colour - and any knob can ride a slow wave or a MIDI control.
play: /bermuda/tapestry/
poster: /media/tapestry-clip.jpg
clip: /media/tapestry-clip.mp4
---

I got my start making things early. The first one I remember was a mana-steal function for a MUD I played back in 9th grade. Then came AVS. I had a big MP3 collection before Napster, and every song I listened to went through WinAMP. I loved Milkdrop, so when AVS dropped I spent HOURS making visualizers and sharing them online. A few of mine ended up highly rated.

I had some programming in college, but my major leaned more toward hardware. What really got me to learn programming was seeing Electric Sheep running on someone's PC. My first thought was: "how do I make that respond to music?" Flam3 took forever to render, so I built Python software that gave me a language for higher-level mutations on a flame, so I could push it toward the results I was after.

Music visualization in real time has always been the goal: something with the complexity of the sheep, but as responsive as AVS. Separately, when I had some free time and the creative juices were flowing, I found ShaderToy and discovered the "tapestry" kind of fractal. It was so close to flam3!

Tapestries is all of those things rolled into one: fractals, shaders and flam3, layered together and driven by MIDI and the music itself. And more. It's a project I've been working on for a long time, and with my notes, a proper agentic workflow and a little time, I was able to build my dream in days. If there's one thing it taught me, it's that knowing what you want, and how you want it to work, is critical to really working with agents and getting proper results.

## Playing it

- <kbd>Tab</kbd> hide the panels
- <kbd>E</kbd> edit
- <kbd>Space</kbd> pause
- <kbd>1 - 6</kbd> jump to a look
- <kbd>[ ]</kbd> step through presets
- <kbd>M</kbd> MIDI learn

## What it needs

Runs in a desktop browser with WebGL2. A MIDI controller is a bonus, not a must.

Six looks come with it. Every knob can be tied to a modulator - a slow cosine called breathe is my favourite - or learned to a MIDI control.

## A few of the looks

![Tapestry 3 - sdStar is fun](/media/bermuda-look3.jpg)
![Tapestry 4 - You spin me right round](/media/bermuda-look4.jpg)
