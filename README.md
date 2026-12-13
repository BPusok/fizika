<div align="center">

<img src="assets/favicon.svg" width="64" height="64" alt="Fizikaszertár logo">

# Physics, Chemistry, Math &amp; Geometry

### Don't just read it — push it, drag it, test its limits.

**44 interactive simulations · Physics · Chemistry · Mathematics · 3D Geometry · Virtual exam lab**

[![Try it live](https://img.shields.io/badge/▶_Try_it_live-fizikaszertar.hu-111111?style=for-the-badge)](https://fizikaszertar.hu/)
&nbsp;
&nbsp;
[![Stars](https://img.shields.io/github/stars/BPusok/fizika?style=flat-square&color=e69f00)](https://github.com/BPusok/fizika/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/BPusok/fizika?style=flat-square&color=0072b2)](https://github.com/BPusok/fizika/commits/main)
[![License: MIT](https://img.shields.io/badge/license-MIT-cc79a7?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-009e73?style=flat-square)](#-contributing)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0_%C2%B7_no_build-111111?style=flat-square)
![Offline Ready](https://img.shields.io/badge/offline-ready-d55e00?style=flat-square)

![Physics](https://img.shields.io/badge/Physics-25_demos-0072b2?style=flat-square)
![Chemistry](https://img.shields.io/badge/Chemistry-1_demo-56b4e9?style=flat-square)
![Mathematics](https://img.shields.io/badge/Mathematics-9_demos-009e73?style=flat-square)
![3D Geometry](https://img.shields.io/badge/3D_Geometry_%26_Curiosities-9_demos-d55e00?style=flat-square)

<br>

[✨ Highlights](#-why-its-special) &nbsp;·&nbsp;
[📚 All 44 Demos](#-all-44-interactive-demos) &nbsp;·&nbsp;
[⚡ Add a Demo in 5 Min](#-add-a-new-demo-in-5-minutes) &nbsp;·&nbsp;
[🗺️ Roadmap](#️-roadmap--good-first-issues) &nbsp;·&nbsp;
[🤝 Contributing](#-contributing) &nbsp;·&nbsp;
[📄 License](#-license)

<br>

<a href="https://fizikaszertar.hu/">
  <img src="assets/social-preview.png" alt="Fizika, Matematika és Geometria — Interaktív szertár" width="760">
</a>

<sub>Note: the classroom UI inside the demos is in Hungarian for 8th–12th grade teaching.</sub>

<details>
<summary><b>🇭🇺 Magyar összefoglaló tanároknak és diákoknak</b></summary>

<br>

44 interaktív, kivetítő- és érintőképernyő-barát fizika, kémia, matematika és 3D térgeometria bemutató a 8–12. évfolyamos tananyaghoz. Telepítés, build és internet nélkül működik (`file://` alól pendrive-ról és a [fizikaszertar.hu](https://fizikaszertar.hu/) oldalon is). Minden csúszka mellett az értékre kattintva kézzel is beírhatók a számok, az `S` / `Szóköz` / `R` / `H` / `F` billentyűkkel, az `📷` PNG-mentéssel és az automatikus (`◐ Auto` / `☀` / `☾`) sötét kivetítő móddal pedig kényelmesen használható tanórán.

</details>

</div>

---

## ✨ Why it's special

| Feature | Classroom benefit |
|---|---|
| 🎛️ **Control everything** | Smooth sliders, quick classroom presets, or click any value to type an exact number. |
| 🔮 **Guess! mode** | Let students predict the landing spot or curve parameters first, then run the simulation. |
| 🧊 **True 3D** | Orbit with touch or mouse, pinch-zoom, **explode parts**, and **unfold nets in 3D** (including orange-peel sphere gores). |
| 🧪 **Virtual exam lab** | Simple pendulum lab with toggleable measurement noise, data table, and least-squares *T*²–*l* fit. |
| 🌗 **Auto & dark projector mode** | Automatically follows the device theme (`◐ Auto`), with manual `☀ / ☾` override for projectors. |
| 📷 **1-click PNG export** | Press `📷` (or `S`) on any simulation to download a crisp Swiss-grid PNG snapshot for slides or worksheets. |
| 📱 **Touch & mobile ready** | Designed for smartboards, projectors, tablets, and phones with zero external dependencies. |

### 🎮 Keyboard Shortcuts

`Space` play / pause / animate &nbsp;·&nbsp; `R` reset &nbsp;·&nbsp; `S` save PNG snapshot &nbsp;·&nbsp; `H` presenter mode (hide sidebar) &nbsp;·&nbsp; `F` fullscreen

---

## 📚 All 44 Interactive Demos

<details open>
<summary><b>⚙️ Mechanics &amp; Virtual Lab (7 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Projectile Motion](https://fizikaszertar.hu/demos/9-ferde-hajitas.html) | Initial speed, angle, height, Earth/Moon/Mars gravity, drag, `v(t)` graph &amp; **Guess!** flags |
| [Collision Simulator](https://fizikaszertar.hu/demos/9-utkozes.html) | 1D elastic/inelastic collisions (`e = 0..1`), velocity vectors, momentum &amp; kinetic energy balance |
| [Inclined Plane &amp; Friction](https://fizikaszertar.hu/demos/9-lejto-surlodas.html) | Static vs. kinetic friction (`μ₀`, `μ`), live `G`, `G∥`, `G⊥`, `N`, `Fₛ` force vectors |
| [Torque &amp; Balance](https://fizikaszertar.hu/demos/9-forgatonyomatek.html) | Interactive lever/seesaw (`-4 m .. +4 m`), clickable 1 kg weights, torque equilibrium |
| [Inverted Pendulum (PID)](https://fizikaszertar.hu/demos/9-pid-inga.html) | Live `Kp`, `Ki`, `Kd` tuning, disturbance poke button, and `θ(t)` stability trace |
| [Archimedes' Principle](https://fizikaszertar.hu/demos/10-arkhimedesz.html) | Buoyancy, object vs. fluid density, submerged percentage, and water-level rise |
| [Measuring *g* with a Pendulum](https://fizikaszertar.hu/demos/12-labor-fonalinga.html) | Oral-exam virtual lab: 10-swing timer, `±0.03 s` noise toggle, data table &amp; *T*²–*l* linear fit |

</details>

<details>
<summary><b>🌡️ Thermodynamics, Waves &amp; Sound (6 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Ideal Gas &amp; *p–V* Diagram](https://fizikaszertar.hu/demos/10-gaztorvenyek.html) | Bouncing gas particles in a cylinder with movable piston alongside live isothermal/isobaric/isochoric curves |
| [Oscillations &amp; Resonance](https://fizikaszertar.hu/demos/10-rezges-rezonancia.html) | Driven damped spring-mass oscillator, live `x(t)` graph &amp; resonance amplitude curve `A(f)` |
| [Doppler Effect](https://fizikaszertar.hu/demos/10-doppler.html) | Moving sound source wavefronts, subsonic frequency shift &amp; supersonic Mach cone |
| [Standing Waves](https://fizikaszertar.hu/demos/10-allohullam.html) | Harmonics `n = 1..7` on a string, nodes, antinodes &amp; opposite traveling wave components |
| [Calorimetry &amp; Phase Change](https://fizikaszertar.hu/demos/10-kalorimetria.html) | Ice-to-steam heating beaker with live `T(Q)` staircase curve (`Q = c·m·ΔT` &amp; latent heat plateaus `Q = L·m`) |
| [2D Wave Ripple Tank](https://fizikaszertar.hu/demos/11-hullamkad.html) | Two-source, single-slit &amp; double-slit interference, nodal hyperbolas &amp; interactive path-difference probe |

</details>

<details>
<summary><b>⚡ Electromagnetism (4 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Series &amp; Parallel Circuits](https://fizikaszertar.hu/demos/8-aramkor.html) | Ohm's law, animated current dots, power-scaled bulb glow, switch &amp; blown-bulb fault test |
| [Electric Field](https://fizikaszertar.hu/demos/11-elektromos-ter.html) | Place &amp; drag `+q`/`−q` charges, field lines, vector grid &amp; movable `+q₀` test charge |
| [Lorentz Force](https://fizikaszertar.hu/demos/11-lorentz-ero.html) | Charged particle in uniform `B` field (`⊗`/`⊙`), RK4 circular orbit, radius &amp; force vector |
| [Series RLC AC Circuit](https://fizikaszertar.hu/demos/11-rlc-kor.html) | Rotating phasor diagram (`U_R`, `U_L`, `U_C`, `U`), live `u(t)`/`i(t)` waves &amp; impedance resonance curve `I₀(f)` |

</details>

<details>
<summary><b>🔬 Optics &amp; Modern Physics (6 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Optical Bench](https://fizikaszertar.hu/demos/8-optikai-pad.html) | Convex/diverging lens &amp; concave mirror, draggable object arrow, 3 principal rays &amp; virtual extensions |
| [Snell's Law, TIR &amp; Prism](https://fizikaszertar.hu/demos/11-fenytores-prizma.html) | Refraction across media, critical-angle total internal reflection &amp; Cauchy prism white-light dispersion |
| [Double Slit &amp; Grating](https://fizikaszertar.hu/demos/11-kettos-res.html) | `N = 2..10` slits, wavelength-colored interference fringes &amp; intensity profile `I(y)` |
| [Photoelectric Effect](https://fizikaszertar.hu/demos/11-fotoeffektus.html) | Cs/Na/Zn/Cu work functions, threshold wavelength `λ₀`, photon intensity vs. kinetic energy |
| [Radioactive Decay](https://fizikaszertar.hu/demos/11-radioaktiv-bomlas.html) | Stochastic nuclei grid (`100–400`) vs. theoretical exponential curve `N₀·2^(−t/T½)` |
| [Special Relativity](https://fizikaszertar.hu/demos/11-relativitas.html) | Stationary vs. moving spaceship light clock, time dilation (`γ`) &amp; length contraction |

</details>

<details>
<summary><b>🪐 Astronomy (2 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Moon Phases &amp; Eclipses](https://fizikaszertar.hu/demos/8-holdfazisok.html) | Top-down Sun–Earth–Moon view, live Earth-perspective phase disk &amp; solar/lunar eclipses |
| [Planetary Orbits (Kepler)](https://fizikaszertar.hu/demos/9-bolygopalya.html) | Velocity-Verlet circular/elliptical/comet orbits &amp; Kepler's 2nd law equal-area wedges |

</details>

<details>
<summary><b>🧪 Chemistry (1 demo)</b></summary>

| Demo | What you can explore |
|---|---|
| [VSEPR 3D Molecular Geometry](https://fizikaszertar.hu/demos/kem-molekula.html) | `CO₂`, `BF₃`, `SO₂`, `CH₄`, `NH₃`, `H₂O` &amp; `SF₆` in interactive 3D with lone-pair repulsion &amp; dipole vectors |

</details>

<details>
<summary><b>📐 Mathematics (9 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Function Plotter](https://fizikaszertar.hu/demos/mat-abrazolo.html) | Arbitrary `f(x)` &amp; `g(x)` formulas (no `eval`), live `a` parameter animation, roots &amp; intersections |
| [Function Transformations](https://fizikaszertar.hu/demos/mat-fuggveny.html) | Quadratic, sine, exponential &amp; absolute-value shifts/stretches with **Guess!** mode |
| [Unit Circle &amp; Trigonometry](https://fizikaszertar.hu/demos/mat-egysegkor.html) | Draggable angle on unit circle with live `sin`, `cos`, `tan` waves &amp; projection |
| [Derivatives &amp; Tangents](https://fizikaszertar.hu/demos/mat-derivalt.html) | Draggable `x₀`, secant-to-tangent `h → 0` animation &amp; aligned `f'(x)` graph |
| [Integrals &amp; Riemann Sums](https://fizikaszertar.hu/demos/mat-integral.html) | Left/midpoint/right rectangles &amp; trapezoidal rule (`n = 2..80`) vs. exact area |
| [Taylor &amp; Fourier Series](https://fizikaszertar.hu/demos/mat-taylor-fourier.html) | Step-by-step Maclaurin polynomials (`sin`, `eˣ`, `ln(1+x)`) &amp; Fourier harmonic waveform synthesis |
| [Probability (Dice &amp; Galton)](https://fizikaszertar.hu/demos/mat-valoszinuseg.html) | 1–3 dice sums &amp; animated Galton board illustrating convergence to binomial/normal distributions |
| [Quadratic Equations &amp; D](https://fizikaszertar.hu/demos/mat-masodfoku.html) | Live parabola, discriminant `D = b²−4ac` root counter, vertex &amp; Vieta's formulas |
| [Triangle &amp; Thales's Theorem](https://fizikaszertar.hu/demos/mat-sikgeometria.html) | Draggable vertices, centroid/orthocenter/circumcenter/incenter, Euler line &amp; Thales's circle |

</details>

<details>
<summary><b>🧊 3D Geometry &amp; Curiosities (9 demos)</b></summary>

| Demo | What you can explore |
|---|---|
| [Cone &amp; Frustum (3D)](https://fizikaszertar.hu/demos/geo-kup.html) | Touch 3D orbit, exploded parts, slant height `a`, and smooth 3D isometric mantle unrolling |
| [Cylinder (3D)](https://fizikaszertar.hu/demos/geo-henger.html) | 3D unrolling into a `2πr × m` rectangle, exploded caps &amp; axial cross-section diagonal |
| [Pyramid &amp; Frustum (3D)](https://fizikaszertar.hu/demos/geo-gula.html) | `3–6` sided regular pyramid/frustum, 3D hinged star-net unfolding &amp; apothem `mₒ` |
| [Box &amp; Cube (3D)](https://fizikaszertar.hu/demos/geo-hasab.html) | Hierarchical 3D cross-net unfolding, exploded faces, face diagonal `d` &amp; space diagonal `D` |
| [Sphere &amp; Spherical Cap (3D)](https://fizikaszertar.hu/demos/geo-gomb.html) | Explodable spherical cap with cut circle `ρ`, plus 6–24 orange-peel gore net unrolling |
| [Parallelepiped (3D)](https://fizikaszertar.hu/demos/geo-paralelepipedon.html) | Sheared prism, Cavalieri tilt animation, edge vectors `a⃗, b⃗, c⃗` &amp; space diagonal |
| [**Gömböc** (3D · Curiosity)](https://fizikaszertar.hu/demos/geo-gomboc.html) | The Hungarian discovery (Domokos &amp; Várkonyi): 1 stable (`S`) and 1 unstable (`U`) self-righting body |
| [Möbius Strip (3D)](https://fizikaszertar.hu/demos/geo-mobius.html) | `0–3` half-twists, ant crawler across the 1-sided surface &amp; center-cut experiment |
| [Torus (3D)](https://fizikaszertar.hu/demos/geo-torusz.html) | Sliceable cross-section (`0°–180°`), horn torus &amp; Pappus–Guldin surface/volume theorems |

</details>

---

## 💻 Run Locally

Zero dependencies and no build step. Clone or download the repository and open `index.html` in any browser — works completely offline.

```bash
git clone https://github.com/BPusok/fizika.git
```

---

## ⚡ Add a New Demo in 5 Minutes

1. Copy [`demos/_template.html`](demos/_template.html) to `demos/<topic>-<name>.html`.
2. Keep the pure math/physics helpers + `selfTest()` (`console.assert(...)`) right above `// --- DOM ---`.
3. Clear the canvas with `ctx.clearRect(0, 0, w, h)` and use `Phys.setupCanvas`, `Phys.bindSlider`, `Phys.bindShortcuts` (plus `Phys.attachOrbit` for 3D).
4. Add 1 entry to `DEMOS` in `index.html` (and optionally a row in `README.md`), then open a PR!

### Design System & Conventions

- **Zero-build & offline-first:** single self-contained `.html` files using classic `<script>` tags — no external CDNs, no bundlers, must run under `file://`.
- **3-Layer Token Architecture (`css/style.css`):**
  1. **Primitives** (`--p-paper`, `--p-ink-900`, `--p-okabe-*`, `--radius-*`)
  2. **Semantic** (`--bg`, `--panel`, `--panel-alt`, `--ink`, `--muted`, `--border` with light/dark theme overrides)
  3. **Component** (`--grid-dot-size`, `--brand-pill-border`, `--card-hover-bg`, `--slider-track-h`, `--slider-thumb-size`)
- **Colorblind-safe Okabe-Ito accents:** `--c-blue` (`#0072b2`), `--c-orange` (`#d55e00`), `--c-green` (`#009e73`), `--c-purple` (`#cc79a7`), `--c-amber` (`#e69f00`) reserved for canvas vectors, curves, category dots, and formula highlights.

---

## 🗺️ Roadmap & Good First Issues

Want to contribute? These are great starting points:

- [x] **Physics:** RLC AC circuit with phasor diagram &amp; impedance resonance
- [x] **Physics:** Calorimetry &amp; phase-change heating curve (`Q = c·m·ΔT`)
- [x] **Physics:** Snell's law, total internal reflection &amp; prism dispersion
- [x] **Physics:** 2D wave ripple tank (interference &amp; diffraction)
- [x] **Math:** Taylor series &amp; Fourier square-wave harmonic synthesis
- [x] **Chemistry:** VSEPR 3D molecular geometry &amp; Pauling dipole polarity
- [x] **Polish:** Smoother particle/trail animations &amp; classroom screenshot/PNG export button

**Next ideas for contributors:**
- [ ] **Physics:** Bohr hydrogen atom &amp; emission/absorption spectral lines
- [ ] **Physics:** Transformer, AC generator &amp; electromagnetic induction
- [ ] **Chemistry:** Acid–base titration pH curve &amp; buffer capacity
- [ ] **Math:** Complex plane, Mandelbrot zoom &amp; Euler's formula `e^(iφ)`

---

## 🤝 Contributing

**Anyone is warmly welcome to contribute!** Whether you're a teacher, student, or developer, the goal is purely educational: making physics, math, and geometry click visually. Open an issue with a classroom idea or send a pull request with improved animations or a brand-new demo.

### Contributors

<a href="https://github.com/BPusok/fizika/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=BPusok/fizika" alt="Contributors" />
</a>

### Star History

[![Star History Chart](https://api.star-history.com/svg?repos=BPusok/fizika&type=Date)](https://www.star-history.com/#BPusok/fizika&Date)

---

## 📄 License

Released under the **[MIT License](LICENSE)** — free to use, remix, teach with, and improve.

---

<div align="center">
<sub>Built for teachers and students, out of curiosity. 🔭</sub>
</div>
