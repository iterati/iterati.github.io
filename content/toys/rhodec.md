---
name: RhoDec
sub: Zen Shape Garden
intro: Take one rhombic dodecahedron, a solid with twelve diamond faces that fills space with no gaps, and repeat it. Then repeat what you got. I print these and give them away at festivals; this is the tool I design them with.
play: /rhodec/
action: Open the designer
poster: /media/rhodec-s5-2.jpg
---

The RhoDec project was my first attempt at using my new 3D printer for art. I wasn't experienced with CAD and didn't have a strong idea of what to build, so I thought about geometry. Only so many shapes can tile endlessly in 3D space, and the RhoDec is one of them. Fun fact: my inspiration for using it came from Jeff Weeks' [Curved Spaces](https://www.geometrygames.org/CurvedSpaces/index.html.en), a project I'm currently building on in my Manifolds project.

I learned a lot about how to make things that are hard to print printable. I used to joke that I was a "zen shape gardener": as my models grew in complexity, OnShape would take forever to load, so waiting 15-20 seconds between commands to get a re-render wasn't unusual. The manual supports were an issue too. There were so many, and it was easy to miss one.

So I built the RhoDec app. In it, a shape is a short list of steps that starts from a single RhoDec: repeat it in a grid, turn copies about any of the cell's 13 axes, mirror it, move it, or delete part of it. A click on a copy leaves it out or brings it back. Every cell sits on the same lattice, so there's no chamfering or booleaning to fight with, and the app works out the supports for me: any cell with nothing under it gets a post, ready to export and print.

At first the S-series was something I printed for myself, just some art lying around. But I also like to go to music festivals, and I've always been a gifter. So in 2025 I printed 12 colors, 12 models each, made from a shape with 12 sides. In 2026 I did 144 again, but this time it was 6 models, in 6 glow-in-the-dark plastics, 4 of each.

I still feel there are more shapes out there to find, and that's what the app is for. Next on my list is an H3C, so I can print in PLA with a dissolvable support material, and never have to hunt for a missed support again.

## Making one

- **Pick a design** or start from one cell
- **Recipe** place a shape at every cell of another, in rings, rows or by hand
- **Shift-click** a face to add a cell there, click a cell to take it away
- **Layer** slide down to look inside
- **Supports** posts under every cell that hangs, yours to move
- **Export for printing** a 3MF with the model and its supports

## How it works

A design is a short recipe, not a drawing. The largest here, S7.3, is six steps and 36,288 cells. CAD programs gave up on shapes that size, so this one only ever thinks in whole cells: which are there, which are missing, and which have nothing underneath.

Nothing is sent anywhere. Your designs stay in your browser, and you can save them to a file. It works on a phone, but it's best on a desktop.

Made with [React and three.js](/rhodec/licenses.txt).

## A few of them

![S2.3 - 3,552 cells](/media/rhodec-s2-3.jpg)
![S5.2 - 7,992 cells](/media/rhodec-s5-2.jpg)
![S4.Cross - 792 cells](/media/rhodec-s4-cross.jpg)
