# Fizika interaktív bemutató – megvalósítási terv

Alapja: [idea.md](idea.md) (tananyag, évfolyamok, érettségi kísérletek).

## 1. Cél és használat

- **Felhasználó:** a tanár. Kivetítőn, órán mutatja be a jelenségeket; a diákok nézik, tippelnek, néha ők is kipróbálnak valamit.
- **Cél:** minden témához legyen egy látványos, azonnal kipróbálható szimuláció, amit óra közben egy-két csúszkával lehet "elrontani" és újra megmutatni.
- **Nem cél (most):** diák-fiókok, pontozás, tanári admin felület, szerver, adatbázis.
- **Kudarc, ha:** a tanárnak telepítenie kell valamit, vagy a demó betöltése lassú, vagy kivetítőn olvashatatlan.

## 2. Technológiai döntések (az én javaslatom, módosítható)

| Terület | Döntés | Miért |
| --- | --- | --- |
| Alap | Statikus oldal: HTML + CSS + sima JavaScript | Nincs build, nincs szerver, `index.html` dupla kattintásra megy, bárhol hostolható |
| Rajzolás | `<canvas>` 2D, kézzel írt szimuláció | A fizika (Euler/Verlet, RK4) 20–60 sornyi kód; nincs függőség |
| Grafikonok | Saját kis canvas-rajzoló (később szükség esetén Chart.js) | Ne legyen felesleges függőség |
| 3D (csak ha kell) | Three.js, helyi fájlként | Csak Lorentz-erő, mágneses tér 3D-hez |
| Képletek | KaTeX, helyi másolat | Szép képletek, offline is működik |
| Hosting | GitHub Pages vagy a mappa pendrive-on | A tanár iskolai gépen is eléri |
| Nyelv | Magyar felület, a kód angol | |

> Fontos: klasszikus `<script>` címkéket használunk (nem ES modulokat), különben `file://` alól nem fut. Így internet nélkül is megy.

## 3. Mappaszerkezet

```
fizika/
  index.html              # főoldal: évfolyam-/témaválasztó
  css/style.css           # közös stílus (nagy betű, kontrasztos, sötét/világos)
  js/
    core.js               # közös: animációs ciklus, csúszka-kötés, canvas-segédek
    plot.js               # egyszerű grafikonrajzoló
  lib/                    # katex, (three.js ha kell)
  demos/
    9-ferde-hajitas.html
    9-utkozes.html
    ...                   # témánként 1 fájl, a saját JS-ével
  data/demos.json         # a főoldal ebből építi a kártyákat (cím, évfolyam, szint, téma, kép)
```

Egy demó = egy önálló HTML. Új demó hozzáadása: fájl + egy sor a `demos.json`-ban.

## 4. Közös demó-sablon (minden demó ezt követi)

Egységes felépítés, hogy a tanár mindig ugyanott találjon mindent:

1. **Nagy canvas** a szimulációval (kivetítőbarát, a képernyő ~70%-a).
2. **Vezérlők oldalt:** csúszkák (nagy fogantyú), Start / Szünet / Újra / Lassítás gombok.
3. **Élő mérőértékek** (idő, sebesség, energia stb.) nagy számokkal.
4. **Grafikon** a lényeges mennyiségről (pl. s–t, v–t, p–V).
5. **"Tippelj!" mód:** a tanár beállít valamit, a diákok megtippelik az eredményt, majd a Start megmutatja. (Egy gomb, ami elrejti az eredményt indulásig.)
6. **Képlet-panel** (kinyitható): a jelenség képlete KaTeX-szel, a változók színe egyezik a csúszkákéval.
7. **Teljes képernyő** gomb és billentyűk: `Szóköz` start/szünet, `R` reset, `F` teljes képernyő.
8. **Előre beállított helyzetek** (presets): pl. "Hold gravitációja", "légellenállással" – egy kattintás.

A `core.js` adja: fix időlépéses animációs ciklus, csúszka↔változó kötés, presetek, teljes képernyő. A demók csak a fizikát és a rajzolást írják meg.

## 5. Ütemterv (fázisok)

### Fázis 0 – Váz (0,5 nap)
- Mappaszerkezet, `index.html` kártyás főoldal, szűrés évfolyamra és témára, `core.js`, stílus.
- **Kész, ha:** a főoldalról megnyílik egy üres demósablon és vissza lehet lépni.

### Fázis 1 – Első demó: ferde hajítás (9. ofő) (0,5 nap)
- Csúszkák: kezdősebesség, szög, magasság, g (preset: Föld/Hold/Mars), légellenállás be/ki.
- Pálya, nyomvonal (előző kísérletek halványan maradnak), v–t grafikon, "Tippelj!" mód.
- **Kész, ha:** a tanár 30 mp alatt be tudja állítani és megmutatni, hogy a 45° miért optimális, és mi változik légellenállással.
- Ez a minta minden további demóhoz; itt finomítjuk a sablont.

### Fázis 2 – 9. évfolyam mechanika (2–3 nap)
Ütközés-szimulátor (rugalmas/rugalmatlan, lendület- és energiamérleg), szabadesés, körmozgás, lejtő + súrlódás, bolygópálya (Kepler), egyszerű gépek/forgatónyomaték, PID-es inverz inga.

### Fázis 3 – 10. évfolyam (3 nap)
p–V diagram + részecskeszimuláció (gáztörvények, Carnot), csillapított rezgés és rezonancia, Doppler-effektus, állóhullám, Bernoulli/kontinuitás áramlás, Arkhimédész-törvény, kaloriméter.

### Fázis 4 – 8. és 11. évfolyam (4 nap)
Áramkör-építő (soros/párhuzamos, Ohm, Kirchhoff), optikai pad (lencse, tükör, törés), elektromos erőtér-rajzoló, Lorentz-erő, indukció, RLC-kör, kettős rés/optikai rács, fotoeffektus, radioaktív bomlás, speciális relativitás (idődilatáció), Holdfázisok és fogyatkozás.

### Fázis 5 – Érettségi virtuális labor (2 nap)
Az [idea.md](idea.md) 3. fejezetének mérései, lépésről lépésre: eszközök → mérés → táblázat → grafikon → kiértékelés (pl. g mérése fonálingával, törésmutató mérése, belső ellenállás mérése). Egy "labor mód" kapcsoló a demókban: mérési zaj hozzáadása, hogy a mérés valósághű legyen.

### Fázis 6 – Csiszolás (1–2 nap)
Kivetítős tesztelés, billentyűparancsok, előadói mód (csak canvas + a legfontosabb vezérlők), "kedvenc demók" a főoldalon a böngésző `localStorage`-jában, nyomtatható/mentett pillanatkép gomb.

## 6. Prioritás: mit csináljunk először?

Ahol a **látvány és az óra közbeni játék** a legnagyobb, és a megvalósítás olcsó:
1. Ferde hajítás, ütközés, bolygópálya (9.)
2. Részecskés gáz + p–V, rezonancia, Doppler (10.)
3. Áramkör-építő, optikai pad, kettős rés (8., 11.)
4. Relativitás, radioaktív bomlás (11., emelt)

## 7. Minőségi szabályok

- **Fizikai pontosság:** a szimulációt egy zárt alakú képlettel hasonlítjuk össze (pl. légellenállás nélküli hajítás hatótávja = `v²·sin(2α)/g`). Minden demóhoz legalább egy ilyen önellenőrző teszt (`console.assert`, vagy kis `tests.html`).
- **Stabilitás:** fix időlépés (pl. 1/240 s), nem a képkockaidő; RK4 vagy Verlet ott, ahol az energia elsodródna (rezgés, pályák).
- **Olvashatóság kivetítőn:** minimum 18 px szöveg, kontrasztos színek, színvakbarát paletta, nem csak színnel jelzett információ.
- **Teljesítmény:** 60 fps egy átlagos iskolai laptopon; részecskeszám legyen csúszkával állítható.
- **Reszponzív:** kivetítő (16:9) az elsődleges, de tableten/telefonon is használható legyen.
- **Egységek:** SI, mindig kiírva; a csúszkáknak értelmes tartománya és lépése legyen.

## 8. Kockázatok

| Kockázat | Kezelés |
| --- | --- |
| Túl sok demó, kevés idő | A fázisok sorrendje prioritás; minden demó önállóan használható, ha kész |
| Iskolai gépen nincs internet | Minden könyvtár helyben (`lib/`), `file://` alól is fut |
| Szimuláció fizikailag pontatlan | Képletes önellenőrzés (7. pont) |
| Kód-duplikáció demók között | Közös részek a `core.js`-be, de csak ha már 3 demó használja |

## 9. Nyitott kérdések a tanárnak

1. Melyik évfolyamot/témát tanítod éppen, hogy az legyen az első demó a ferde hajítás után?
2. Van-e iskolai gép/böngésző megkötés (pl. régi böngésző, nincs internet)?
3. Kell-e a mérési jegyzőkönyv exportja (PDF/nyomtatás) a virtuális laborhoz?
4. Magyar felület elég, vagy később angol is kellene?

## 10. Következő lépés

Jóváhagyás után: **Fázis 0 és 1** (váz + ferde hajítás), amit kipróbálhatsz, és a visszajelzésed alapján finomítjuk a közös sablont, mielőtt a többi demót legyártjuk.
