# Fizika és Geometria – Interaktív bemutatók

30 darab, kivetítő- és érintőképernyő-barát interaktív szimuláció a 8–12. osztályos fizika és térgeometria órákra. Teljesen statikus HTML/CSS/JS, külső függőség és build lépés nélkül — működik közvetlenül `file://` alól (pendrive-ról) és GitHub Pages-en is.

## Tartalom (30 bemutató)

- **8. osztály:** Soros és párhuzamos áramkör · Optikai pad · Holdfázisok és fogyatkozások
- **9. osztály:** Ferde hajítás (`Tippelj!` móddal) · Ütközés-szimulátor · Lejtő és súrlódás · Bolygópálya (Kepler) · Forgatónyomaték · Inverz inga PID szabályozás
- **10. osztály:** Ideális gáz és *p–V* diagram · Rezgések és rezonancia · Doppler-effektus · Állóhullámok · Arkhimédész-törvény
- **11. osztály:** Elektromos erőtér · Lorentz-erő · Kettős rés és optikai rács · Fotoeffektus · Radioaktív bomlás · Speciális relativitás (fényóra)
- **12. érettségi labor:** *g* mérése fonálingával (10 lengés, mérési zaj, *T*²–*l* egyenes illesztés)
- **Geometria (3D):** Kúp és csonkakúp · Henger · Gúla és csonkagúla · Téglatest és kocka · Gömb és gömbszelet · Paralelepipedon · Gömböc · Möbius-szalag · Tórusz

## Gyorsbillentyűk a demókban

- **Szóköz:** indítás / szünet / animáció
- **R:** alaphelyzet / újraindítás
- **H:** előadói mód (oldalsáv elrejtése)
- **F:** teljes képernyő
- **☾ / ☀:** világos / sötét kivetítő mód
- **Csúszka jobb szélén lévő értékre kattintva:** kézi számbevitel

## GitHub Pages bekapcsolása

1. Töltsd fel a repót GitHubra (`main` ágra).
2. A repóban nyisd meg a **Settings → Pages → Build and deployment → Source** menüt, és válaszd a **GitHub Actions** opciót.
3. A `.github/workflows/pages.yml` minden `main` push után automatikusan közzéteszi az oldalt.
