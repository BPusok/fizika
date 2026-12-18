// Single source of truth for all 52 demos, Hungarian pedagogy, and kid-friendly glossary.
// Loaded by index.html, js/core.js, sw.js, and scripts/verify.js (classic script + CommonJS export).
(function (global) {
  'use strict';

  const GLOSSARY = {
    'eredő ellenállás': 'Az egész áramkör együttes „fékező” hatása: mintha minden izzót egyetlen közös ellenállással helyettesítenénk.',
    'feszültség': 'Az „elektromos nyomás” (V), amely hajtja a töltéseket az áramkörben – minél nagyobb, annál erősebb a lökés.',
    'áramerősség': 'Hány töltés halad át egy dróton másodpercenként (amper, A). Olyan, mint a vízhozam a csőben.',
    'teljesítmény': 'Mennyi energiát alakít át vagy ad le a rendszer másodpercenként (watt, W). Izzónál ez adja a fényerőt.',
    'impedancia': 'Váltakozó áramnál az összesített „fékezés” (ohm, Ω), amelyben az ellenállás, a tekercs és a kondenzátor is benne van.',
    'reaktancia': 'Tekercs vagy kondenzátor frekvenciafüggő ellenállása váltakozó áramú körben.',
    'rezonancia': 'Amikor a gerjesztés üteme eltalálja a rendszer saját ritmusát, és a rezgés vagy áram hatalmasra nő.',
    'fázisszög': 'Megmutatja, mennyivel „jár előrébb” vagy „marad le” a feszültség hulláma az áraméhoz képest.',
    'fajhő': 'Mennyi hő kell ahhoz, hogy 1 kg anyag 1 °C-kal melegedjen. A víz fajhője nagyon nagy, ezért lassan melegszik és lassan hűl.',
    'latens hő': 'Az a „rejtett” hőmennyiség, amely halmazállapot-változáskor (olvadás, forrás) nem emeli a hőmérsékletet, csak a részecskék kötéseit bontja.',
    'izoterm': 'Állandó hőmérsékleten végbemenő gázfolyamat (pl. lassan összenyomott pumpa).',
    'izobár': 'Állandó nyomáson végbemenő gázfolyamat (pl. szabadon mozgó dugattyú alatt melegített gáz).',
    'izochor': 'Állandó térfogaton végbemenő gázfolyamat (pl. lezárt konzervdoboz melegítése).',
    'határszög': 'Az a legnagyobb beesési szög (sűrűbb közegből ritkább felé), amelynél a fény még ki tud lépni; ennél nagyobb szögben teljesen visszaverődik.',
    'teljes visszaverődés': 'Amikor a fény egyáltalán nem lép ki a határfelületen, hanem tükörként 100%-ban visszaverődik (pl. optikai szálban).',
    'diszperzió': 'A fehér fény színekre bomlása, mert a különböző hullámhosszúságú színek kissé eltérően törnek meg az üvegben.',
    'interferencia': 'Két vagy több hullám találkozása: ahol összeadódnak, erősítik egymást; ahol kioltják, ott nyugalom vagy sötét csík marad.',
    'elhajlás': 'A hullámok „bekanyarodnak” egy akadály vagy keskeny rés mögé.',
    'csomóvonal': 'Olyan pontok sora a hullámkádban vagy húron, ahol a két hullám állandóan kioltja egymást.',
    'kilépési munka': 'A legkisebb energia, amely ahhoz kell, hogy egy foton kiszakítson egy elektront a fém felületéről.',
    'felezési idő': 'Ennyi idő alatt bomlik el a radioaktív atommagok pontosan fele.',
    'idődilatáció': 'Nagy sebességgel mozgó megfigyelő órája kívülről nézve lassabban jár, mint a nyugvó óra.',
    'Lorentz-erő': 'A mágneses térben mozgó töltött részecskére ható, mindig a sebességre merőleges erő.',
    'forgatónyomaték': 'Az erő „csavaró” hatása egy tengely körül: erő × erőkar.',
    'erőkar': 'A forgásponttól az erő hatásvonaláig mért merőleges távolság.',
    'felhajtóerő': 'A folyadék vagy gáz felfelé toló ereje; akkora, mint a kiszorított folyadék súlya.',
    'sűrűség': 'Mennyi tömeg jut egységnyi térfogatra (kg/m³ vagy g/cm³). Ez dönti el, hogy úszik-e a test.',
    'lendület': 'A mozgás „lendülete” (tömeg × sebesség). Zárt rendszerben ütközéskor mindig megmarad.',
    'hatótáv': 'Milyen messze ér földet egy elhajított test vízszintesen.',
    'diszkrimináns': 'A másodfokú egyenlet D = b² − 4ac száma: előjele elárulja, hány valós megoldása van (2, 1 vagy 0).',
    'derivált': 'Egy függvény pillanatnyi meredeksége (érintőjének meredeksége) és változási sebessége.',
    'érintő': 'Az az egyenes, amely egyetlen pontban „simán hozzásimul” a görbéhez.',
    'Riemann-összeg': 'A görbe alatti terület közelítése sok keskeny téglalappal vagy trapézzal.',
    'Taylor-sor': 'Görbült függvény közelítése egyre magasabb fokú polinomokkal egy pont körül.',
    'Fourier-sor': 'Összetett, szaggatott jelek felépítése sok egyszerű szinuszhullám összegeként.',
    'nemkötő pár': 'Olyan elektronpár a központi atom körül, amely nem köt másik atomot, mégis erősen taszítja a többi kötést.',
    'dipólus': 'Olyan molekula vagy kötés, amelynek egyik vége kissé pozitívabb, a másik kissé negatívabb.',
    'elektronegativitás': 'Megmutatja, mennyire erősen húzza magához egy atom a közös kötőelektronokat (Pauling-skála).',
    'ionizációs energia': 'Mennyi energia kell az első elektron leszakításához egy semleges atomból.',
    'pH': 'A savasság vagy lúgosság skálája (0–14): 7 alatt savas, 7-nél semleges, 7 felett lúgos.',
    'ekvivalenciapont': 'Titráláskor az a pillanat, amikor a hozzáadott lúg pontosan semlegesítette az összes savat.',
    'aktiválási energia': 'Az az „energiagát”, amelyet az ütköző molekuláknak meg kell ugraniuk, hogy elinduljon a reakció.',
    'katalizátor': 'Olyan segítő anyag, amely alacsonyabb energiagáton gyorsítja a reakciót, miközben maga nem fogy el.',
    'alkotó': 'A kúp csúcsát az alapkör szélével összekötő egyenes szakasz.',
    'apotéma': 'A szabályos gúla oldallapjának (háromszögének) a magassága.',
    'palást': 'A test oldalsó borítófelülete az alaplapok és fedőlapok nélkül.',
    'testátló': 'A téglatest vagy kocka két legtávolabbi, átellenes csúcsát összekötő szakasz.',
    'lapátló': 'Egy síklap két szemközti csúcsát összekötő szakasz.',
    'Cavalieri-elv': 'Ha két test minden magasságban azonos területű metszetet ad, a térfogatuk megegyezik.',
    'Gömböc': 'Magyar matematikusok által felfedezett test: mindössze 1 stabil és 1 instabil egyensúlyi pontja van.',
    'Möbius-szalag': 'Különleges, félcsavarásos szalag, amelynek csak egyetlen oldala és egyetlen éle van.',
    'Pappus–Guldin': 'Forgástestek felszínének és térfogatának számolása a középpont által bejárt út segítségével.',
    'következtetés': 'Olyan állítás, amelyet megfigyelésekből vagy mérésekből vezetünk le.',
    'atomsugár': 'Az atom középpontjától a külső elektronfelhő széléig mért távolság (pm).',
    'tömegmegmaradás': 'Kémiai reakcióban az atomok nem tűnnek el és nem keletkeznek a semmiből – csak átrendeződnek, így az össztömeg változatlan.'
  };

  const ch = (title, check) => ({ title, check });

  const DEMOS = [
    // --- Grade 5–7 Foundation (equation-free discovery) ---
    {
      file: 'demos/5-uszik-sullyed.html', cat: 'mech', topic: 'Alapozó (5–7.)', level: 'alap', grades: [5, 6, 7], gradeLabel: '5–7. oszt.',
      title: 'Úszik vagy elsüllyed?',
      desc: 'Képletmentes felfedezés: fa, alma, jég, gumikacsa, kavics és vas csapvízben, étolajban és sós vízben.',
      realLife: 'Ezért marad fent egy hatalmas acélhajó (átlagosan kevésbé sűrű a levegő miatt) és ezért könnyebb lebegni a Holt-tenger sós vizében.',
      misconception: {
        myth: 'A nagyobb és nehezebb tárgy mindig elsüllyed, a kicsi meg mindig úszik.',
        truth: 'Nem a méret, hanem az anyag sűrűsége dönt! Egy hatalmas fatörzs úszik, egy apró vasgolyó elsüllyed.',
        preset: { act: ['objWood', 'flWater'], set: { sSize: 2.0 } }
      },
      predict: {
        q: 'Mi történik egy jégkockával, ha víz helyett étolajba tesszük?',
        options: ['Úszik az olaj tetején', 'Elsüllyed az olaj aljára', 'Középen lebeg'],
        answer: 1,
        explain: 'A jég (0,92 g/cm³) ritkább a víznél, ezért a vízben úszik — de az étolaj (0,90 g/cm³) még ritkább nála, így abban elsüllyed!',
        setup: { act: ['objIce', 'flOil'] }
      },
      challenges: [
        ch('1. Alap: Dobd a jégkockát csapvízbe, és nézd meg a víz alatti részt!', { active: 'objIce', readouts: { oState: { includes: 'Úszik' } } }),
        ch('2. Közép: Érd el, hogy ugyanaz a jégkocka elsüllyedjen folyadékcserével!', { active: 'objIce', readouts: { oState: { includes: 'Elsüllyed' } } }),
        ch('3. Haladó: Duplázd meg a fatörzs méretét (2,0×), és bizonyítsd be, hogy mégis úszik!', { active: 'objWood', sliders: { sSize: { min: 1.9 } } })
      ],
      teacher: {
        plan: '5 perces indító kérdés: miért úszik a jég a limonádéban? Utána olajváltással látványos meglepetés.',
        questions: ['Ha kettévágsz egy almát, elsüllyed-e a fele? — Nem, az anyaga ugyanaz marad.', 'Miért lebeg jobban a test a sós vízben? — A sós víz sűrűbb, nagyobb a felhajtóereje.']
      }
    },
    {
      file: 'demos/5-arnyekok.html', cat: 'modern', topic: 'Alapozó (5–7.)', level: 'alap', grades: [5, 6, 7], gradeLabel: '5–7. oszt.',
      title: 'Fény és árnyék',
      desc: 'Zseblámpa, fal és napszakos napóra: miért egyenes vonalban terjed a fény, és mikor nő meg az árnyék?',
      realLife: 'Árnyjáték a falon, napóra a parkban, valamint az épületek nyári és téli árnyékhossza.',
      misconception: {
        myth: 'Az árnyék egy önálló fekete anyag, amit a tárgy kibocsát.',
        truth: 'Az árnyék egyszerűen a fény hiánya ott, ahol egy átlátszatlan tárgy útját állja az egyenes fénysugaraknak.',
        preset: { act: ['modeLamp'], set: { sDist: 25, sLight: 50 } }
      },
      predict: {
        q: 'Ha a tárgyat közelebb viszed a zseblámpához, mi történik a falon lévő árnyékkal?',
        options: ['Kisebb lesz', 'Nagyobb lesz', 'Nem változik'],
        answer: 1,
        explain: 'Közelebb a fényforráshoz a tárgy nagyobb szögben takarja ki a fénysugarakat, ezért az árnyék megnyúlik.',
        setup: { act: ['modeLamp'], set: { sDist: 20 } }
      },
      challenges: [
        ch('1. Alap: Érj el legalább 2,0×-es árnyéknagyítást zseblámpával!', { active: 'modeLamp', readouts: { oMag: { min: 2.0 } } }),
        ch('2. Közép: Válts Napszakok (Napóra) módra és állíts be déli időpontot!', { active: 'modeSun', sliders: { sLight: { eq: 50, tol: 5 } } }),
        ch('3. Haladó: Készíts hosszú esti árnyékot a Napórával (fényforrás ≥ 85)!', { active: 'modeSun', sliders: { sLight: { min: 85 } } })
      ],
      teacher: {
        plan: 'Húzd végig a lámpát a képernyőn, majd kapcsold át Napóra módra, hogy a diákok lássák a reggeli/déli/esti árnyékot.',
        questions: ['Mikor a legrövidebb az árnyékod az udvaron? — Délben, amikor a Nap a legmagasabban jár.', 'Hová tennéd a bábút, ha óriási árnyékszörnyet akarnál? — Egészen közel a zseblámpához.']
      }
    },
    {
      file: 'demos/6-egyszeru-gepek.html', cat: 'mech', topic: 'Alapozó (5–7.)', level: 'alap', grades: [5, 6, 7], gradeLabel: '5–7. oszt.',
      title: 'Egyszerű gépek: emelő és csiga',
      desc: 'Emelő és csigasor: hogyan emelhetsz fel nehéz ládát kisebb erővel — és mit adsz érte cserébe?',
      realLife: 'Feszítővas, talicska, diótörő, olló és építkezési daruk csigasorai.',
      misconception: {
        myth: 'A csigasorral és az emelővel ingyen spórolunk munkát.',
        truth: 'Erőt spórolsz, de ugyanannyiszor hosszabb úton kell húznod a kötelet — a munka nem csökken (a mechanika aranyszabálya).',
        preset: { act: ['modePulley'], set: { sLoad: 400, sRatio: 4, sLift: 75 } }
      },
      predict: {
        q: 'Ha 4 kötélágú csigasorral negyedannyi erővel emeled a 400 N-os ládát, mennyivel több kötelet kell húznod?',
        options: ['Ugyanannyit', 'Kétszer annyit', 'Négyszer annyit'],
        answer: 2,
        explain: 'Negyedakkora erőhöz négyszer hosszabb húzási út tartozik.',
        setup: { act: ['modePulley'], set: { sLoad: 400, sRatio: 4, sLift: 60 } }
      },
      challenges: [
        ch('1. Alap: Emelj 400 N-os ládát emelővel legfeljebb 200 N erővel!', { active: 'modeLever', sliders: { sLoad: { eq: 400, tol: 20 } }, readouts: { oEffort: { max: 200 } } }),
        ch('2. Közép: Válts csigasorra és állíts be 4× erőmegtakarítást!', { active: 'modePulley', readouts: { oSaving: { min: 4 } } }),
        ch('3. Haladó: Emeld fel a ládát legalább 80%-ra!', { sliders: { sLift: { min: 80 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze a piros Teher és zöld Kifejtett erő nyilat, majd a mérőszalagon mutasd meg a hosszabb utat.',
        questions: ['Miért van több kötélág a darun? — Hogy kisebb motorerővel is nehéz elemeket emeljen.', 'Miért hosszabb a szerpentinút a hegyre? — Kisebb erő kell, de hosszabb úton.']
      }
    },
    {
      file: 'demos/6-magnesek.html', cat: 'em', topic: 'Alapozó (5–7.)', level: 'alap', grades: [5, 6, 7], gradeLabel: '5–7. oszt.',
      title: 'Mágnesek és iránytű',
      desc: 'Két rúdmágnes pólusai, forgó mini iránytűk és anyagpróba: mit vonz a mágnes?',
      realLife: 'Hűtőmágnes, iránytű a túrázásnál, hangszórók és mágneses szekrényzárak.',
      misconception: {
        myth: 'A mágnes minden fémet (például a rézérmét vagy az alumíniumot) magához vonz.',
        truth: 'A mágnes főként a vasat, nikkelt, kobaltot és az acélt vonzza — a rezet, fát és műanyagot nem!',
        preset: { act: ['modeTest', 'matCoin'] }
      },
      predict: {
        q: 'Ha két mágnes északi (É) pólusát fordítjuk egymás felé, mi történik?',
        options: ['Összetapadnak (vonzás)', 'Eltaszítják egymást', 'Nem történik semmi'],
        answer: 1,
        explain: 'Az azonos pólusok (É–É, D–D) taszítják egymást, az ellentétesek (É–D) vonzzák egymást.',
        setup: { act: ['modePair'], set: { sDist: 30 } }
      },
      challenges: [
        ch('1. Alap: Érj el taszítást két rúdmágnes között!', { active: 'modePair', readouts: { oInter: { includes: 'Taszítás' } } }),
        ch('2. Közép: Válts tárgypróbára és teszteld a rézérmét!', { active: 'modeTest', readouts: { oMat: { includes: 'Réz' } } }),
        ch('3. Haladó: Találj egy mágnesezhető tárgyat tárgypróba módban!', { active: 'modeTest', readouts: { oInter: { includes: 'Vonzás' } } })
      ],
      teacher: {
        plan: 'Mutasd meg a mini iránytűk beállását a mágnes közelében, majd fordítsd meg a jobb mágnest.',
        questions: ['Merre mutat az iránytű tűje egy erős rúdmágnes közelében? — A mágnes mezővonalainak irányába.', 'Vonz-e a mágnes rézpénzt? — Nem, mert a réz nem mágnesezhető.']
      }
    },

    // --- Mechanics & Virtual Lab ---
    {
      file: 'demos/9-ferde-hajitas.html', cat: 'mech', topic: 'Mechanika', level: 'közép', grades: [9, 10], gradeLabel: '9. oszt.',
      title: 'Ferde hajítás',
      desc: 'Kezdősebesség, szög, magasság, bolygók gravitációja, légellenállás és Tippelj! mód.',
      realLife: 'Kosárlabda-dobás, szabadrúgás, szökőkút íve és a vízsugár pályája a kertben.',
      misconception: {
        myth: 'A pálya legmagasabb pontján a test sebessége nulla.',
        truth: 'A csúcsponton csak a függőleges sebesség (vᵧ) nulla; a vízszintes vₓ ugyanakkora marad.',
        preset: { set: { angle: 45, v0: 25, drag: false } }
      },
      predict: {
        q: 'Légellenállás nélkül, talajról indulva melyik hajítási szög adja a legnagyobb hatótávot?',
        options: ['30°', '45°', '60°'],
        answer: 1,
        explain: 'Az R = v₀²·sin(2α)/g képletben sin(2α) pontosan α = 45°-nál veszi fel a maximumát (1-et).',
        setup: { set: { h0: 0, angle: 45, drag: false } }
      },
      challenges: [
        ch('1. Alap: Állíts be 45°-os hajítási szöget talajról (h₀ = 0 m)!', { sliders: { angle: { eq: 45, tol: 1 }, h0: { eq: 0, tol: 0.1 } } }),
        ch('2. Közép: Kapcsold be a vektorok megjelenítését és indíts nagyobb sebességgel (v₀ ≥ 30 m/s)!', { checked: { vectors: true }, sliders: { v0: { min: 30 } } }),
        ch('3. Haladó: Kapcsold be a légellenállást és figyeld, mennyivel csökken a hatótáv!', { checked: { drag: true } })
      ],
      teacher: {
        plan: 'Először használd a Tippelj! gombot a kivetítőn, hogy a diákok zászlókat helyezzenek a várható becsapódáshoz.',
        questions: ['Miért ad azonos hatótávot a 30° és a 60°? — Mert sin(60°) = sin(120°).', 'Hogyan változik a pálya a Holdon? — Kisebb g miatt hatszor messzebbre repül.']
      }
    },
    {
      file: 'demos/9-utkozes.html', cat: 'mech', topic: 'Mechanika', level: 'közép', grades: [9, 10], gradeLabel: '9. oszt.',
      title: 'Ütközés-szimulátor',
      desc: 'Rugalmas és rugalmatlan ütközések, lendület- és mozgásienergia-mérleg.',
      realLife: 'Biliárdgolyók, autó ütközésvizsgálat (gyűrődő zóna), Newton-bölcső.',
      misconception: {
        myth: 'Minden ütközésben megmarad a mozgási energia.',
        truth: 'A lendület mindig megmarad, de rugalmatlan ütközéskor a mozgási energia egy része hővé és hanggá alakul.',
        preset: { set: { sE: 0, sM1: 2, sV1: 4, sM2: 2, sV2: 0 } }
      },
      predict: {
        q: 'Azonos tömegű két golyó tökéletesen rugalmasan (e = 1) ütközik; a második áll. Mi történik?',
        options: ['Mindkettő együtt gurul', 'Sebességet cserélnek (az 1. megáll)', 'Az 1. visszapattan'],
        answer: 1,
        explain: 'A lendület- és energiamegmaradás egyszerre csak sebességcserével teljesül: az első megáll, a második elindul.',
        setup: { set: { sM1: 2, sV1: 4, sM2: 2, sV2: 0, sE: 1 } }
      },
      challenges: [
        ch('1. Alap: Állíts be teljesen rugalmatlan ütközést (e = 0)!', { sliders: { sE: { eq: 0, tol: 0.02 } } }),
        ch('2. Közép: Készíts frontális ütközést ellentétes sebességekkel (v₁ > 0, v₂ < 0)!', { sliders: { sV1: { min: 1 }, sV2: { max: -1 } } }),
        ch('3. Haladó: Tökéletesen rugalmas ütközésben (e = 1) legyen az energiaveszteség 0%!', { sliders: { sE: { eq: 1, tol: 0.02 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze az e = 1 és e = 0 esetek energiaveszteségét ugyanazokkal a tömegekkel.',
        questions: ['Miért van gyűrődő zóna az autókon? — Hogy az ütközés rugalmatlan legyen és elnyelje a mozgási energiát.']
      }
    },
    {
      file: 'demos/9-lejto-surlodas.html', cat: 'mech', topic: 'Mechanika', level: 'közép', grades: [9, 10], gradeLabel: '9. oszt.',
      title: 'Lejtő és súrlódás',
      desc: 'Tapadási és csúszási súrlódás, erővektorok felbontása és gyorsulás.',
      realLife: 'Síelés, havas úton fékezés, rámpa használata költöztetésnél.',
      misconception: {
        myth: 'A súrlódási erő mindig μ₀·N, álló testnél is.',
        truth: 'Nyugalomban a tapadási súrlódás pontosan akkora, mint a lejtő irányú erő (G∥), és csak megcsúszáskor éri el a maximumát.',
        preset: { set: { sAng: 15, sMu0: 0.5, sMu: 0.35 } }
      },
      predict: {
        q: 'Mikor indul meg a láda a lejtőn (ha elhanyagoljuk a rázkódást)?',
        options: ['Már 5°-nál', 'Ha tan(α) > μ₀', 'Csak 45° felett'],
        answer: 1,
        explain: 'A megcsúszás feltétele: G·sin(α) > μ₀·G·cos(α), vagyis tan(α) > μ₀ (a tömeg kiesik!).',
        setup: { set: { sAng: 30, sMu0: 0.5, sMu: 0.35 } }
      },
      challenges: [
        ch('1. Alap: Állítsd be úgy a lejtőt, hogy a test még nyugalomban maradjon!', { readouts: { rState: { includes: 'nyugalom' } } }),
        ch('2. Közép: Emeld a hajlásszöget, hogy a test meginduljon (csúszás)!', { sliders: { sAng: { min: 25 } } }),
        ch('3. Haladó: Duplázd meg a tömeget és figyeld, hogy a gyorsulás nem változik!', { sliders: { sM: { min: 8 } } })
      ],
      teacher: {
        plan: 'Mutasd meg a súlyerő felbontását G∥ és G⊥ komponensekre, majd növeld lassan α-t.',
        questions: ['Függ-e a megcsúszás szöge a láda tömegétől? — Nem, mert a tömeg minden tagból kiesik.']
      }
    },
    {
      file: 'demos/9-forgatonyomatek.html', cat: 'mech', topic: 'Statika', level: 'közép', grades: [8, 9], gradeLabel: '8–9. oszt.',
      title: 'Forgatónyomaték és egyensúly',
      desc: 'Interaktív mérleghinta súlyokkal, erőkarok és nyomatéki egyensúly.',
      realLife: 'Játszótéri libikóka, villáskulcs, kilincs elhelyezése az ajtó szélén.',
      misconception: {
        myth: 'A mérleghintán csak két azonos tömegű gyerek lehet egyensúlyban.',
        truth: 'A nagyobb tömeg közelebb ülve pontosan kiegyenlíti a távolabb ülő könnyebbet (m₁·d₁ = m₂·d₂).',
        preset: { set: { sM1: 4, sD1: 1.5, sM2: 2, sD2: 3 } }
      },
      predict: {
        q: 'Bal oldalon 4 kg van 1,5 m-re. Hová üljön a 2 kg-os tömeg jobb oldalon?',
        options: ['1,5 m-re', '3,0 m-re', '4,0 m-re'],
        answer: 1,
        explain: '4 · 1,5 = 6, tehát 2 · d₂ = 6 → d₂ = 3,0 m.',
        setup: { set: { sM1: 4, sD1: 1.5, sM2: 2, sD2: 3 } }
      },
      challenges: [
        ch('1. Alap: Egyensúlyozd ki a hintát eltérő tömegekkel (m₁ ≠ m₂)!', { readouts: { rNet: { eq: 0, tol: 0.2 } } }),
        ch('2. Közép: Hozz létre legalább 20 N·m bal oldali forgatónyomatékot!', { readouts: { rML: { min: 20 } } }),
        ch('3. Haladó: Érj el egyensúlyt d₂ ≥ 3 m erőkarral!', { sliders: { sD2: { min: 3 } }, readouts: { rNet: { eq: 0, tol: 0.2 } } })
      ],
      teacher: {
        plan: 'Hívj ki egy diákot, hogy egyetlen erőkar-változtatással egyensúlyozza ki a két különböző súlyt.',
        questions: ['Miért van a kilincs mindig a zsanértól legtávolabb? — Hogy nagyobb legyen az erőkar, így kisebb erő is elég.']
      }
    },
    {
      file: 'demos/9-pid-inga.html', cat: 'mech', topic: 'Dinamika', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Inverz inga – PID szabályozás',
      desc: 'P, I, D tagok élő hangolása és lökés-teszt egyensúlyozó ingán.',
      realLife: 'Segway, önkiegyensúlyozó robotok, drónok stabilizálása és rakéták függőleges leszállása.',
      misconception: {
        myth: 'Minél erősebb a visszahúzó P tag, annál nyugodtabb a szabályozás.',
        truth: 'D (fékező) tag nélkül a nagy P tag csak vad oszcillációt és felborulást okoz.',
        preset: { set: { sKp: 60, sKi: 0, sKd: 0 } }
      },
      predict: {
        q: 'Melyik tag csillapítja a túllendülést, mint egy lengéscsillapító?',
        options: ['Csak a P tag', 'A D (derivált) tag', 'Az I (integrál) tag'],
        answer: 1,
        explain: 'A D tag a dőlési sebesség ellen dolgozik, így időben lefékezi a visszahúzást.',
        setup: { set: { sKp: 60, sKi: 2, sKd: 18 } }
      },
      challenges: [
        ch('1. Alap: Próbáld meg csillapítás nélkül (Kd = 0)!', { sliders: { sKd: { eq: 0, tol: 0.2 } } }),
        ch('2. Közép: Adj hozzá D fékezést (Kd ≥ 12) és tarts stabil egyensúlyt!', { sliders: { sKd: { min: 12 }, sKp: { min: 30 } } }),
        ch('3. Haladó: Kapcsold be az I tagot (Ki ≥ 2) a maradandó hiba eltüntetéséhez!', { sliders: { sKi: { min: 2 } } })
      ],
      teacher: {
        plan: 'Nyomd meg a lökés gombot (pokeBtn) P-only és PID módban is!',
        questions: ['Mit csinál a P, I és D tag emberi hasonlattal? — Jelen (P), múlt (I) és jövő (D) alapján korrigál.']
      }
    },
    {
      file: 'demos/10-arkhimedesz.html', cat: 'mech', topic: 'Folyadékok', level: 'közép', grades: [9, 10], gradeLabel: '9–10. oszt.',
      title: 'Arkhimédész-törvény',
      desc: 'Úszás, lebegés, süllyedés; sűrűség, felhajtóerő és vízszint-emelkedés.',
      realLife: 'Hajók merülése, tengeralattjárók ballaszttartálya, hőlégballon és mentőmellény.',
      misconception: {
        myth: 'Egy süllyedő tárgyra egyáltalán nem hat felhajtóerő.',
        truth: 'A víz alatt lévő vasgolyóra is ugyanúgy hat felhajtóerő, csak kisebb, mint a súlya.',
        preset: { act: ['presetIron'] }
      },
      predict: {
        q: 'Ha egy test sűrűsége pontosan megegyezik a víz sűrűségével, mit tesz?',
        options: ['Elsüllyed', 'Lebeg a vízben', 'Kibukkan a tetejére'],
        answer: 1,
        explain: 'Ilyenkor a súlyerő és a maximális felhajtóerő egyenlő, a test bárhol lebeg.',
        setup: { act: ['presetEgg'] }
      },
      challenges: [
        ch('1. Alap: Állíts be jégkockát és nézd meg a 92%-os merülést!', { active: 'presetIce' }),
        ch('2. Közép: Süllyessz el egy vasat és ellenőrizd, hogy F_fel > 0!', { active: 'presetIron', readouts: { outState: { includes: 'Süllyed' } } }),
        ch('3. Haladó: Érj el tökéletes lebegést (sűrűség ≈ folyadék)!', { readouts: { outState: { includes: 'Lebeg' } } })
      ],
      teacher: {
        plan: 'Kapcsold össze az 5–7. osztályos Úszik vagy elsüllyed? demóval, immár számszerű erővektorokkal.',
        questions: ['Miért merül mélyebbre egy hajó édesvízben, mint tengervízben? — Az édesvíz sűrűsége kisebb.']
      }
    },
    {
      file: 'demos/12-labor-fonalinga.html', cat: 'mech', topic: 'Virtuális labor', level: 'labor', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'g mérése fonálingával',
      desc: 'Érettségi mérés: 10 lengés mérése mérési zajjal, táblázat és T²–l egyenes illesztés.',
      realLife: 'Érettségi szóbeli kísérlet, ingaórák kalibrálása és gravitációs gyorsulás mérése.',
      misconception: {
        myth: 'A lengésidő a fonalon függő golyó tömegétől és az indulási szögtől is erősen függ.',
        truth: 'Kis kitérés esetén T = 2π·√(l/g): kizárólag a fonál hossza és a nehézségi gyorsulás számít.',
        preset: { act: ['preMid'] }
      },
      predict: {
        q: 'Ha megnégyszerezzük a fonál hosszát (l → 4l), hányszorosára nő a lengésidő?',
        options: ['Kétszeresére', 'Négyszeresére', 'Nem változik'],
        answer: 0,
        explain: 'Mivel T ∝ √l, a 4× hossz √4 = 2× lengésidőt jelent.',
        setup: { act: ['preLong'] }
      },
      challenges: [
        ch('1. Alap: Válassz rövid ingát és végezz egy mérést!', { active: 'preShort' }),
        ch('2. Közép: Mérd meg a hosszú ingát is (l ≥ 1,2 m)!', { sliders: { sL: { min: 1.2 } } }),
        ch('3. Haladó: Kapcsold be a mérési zajt és vizsgáld a g hibáját!', { checked: { noiseChk: true } })
      ],
      teacher: {
        plan: 'Vegyél fel 3–4 mérési pontot eltérő fonálhosszal, majd mutasd meg a T²–l egyenes meredekségét.',
        questions: ['Miért 10 lengés idejét mérjük 1 helyett? — Tizedére csökken a reakcióidőből adódó hiba.']
      }
    },

    // --- Thermodynamics, Waves & Sound ---
    {
      file: 'demos/10-gaztorvenyek.html', cat: 'thermo', topic: 'Hőtan', level: 'közép', grades: [10], gradeLabel: '10. oszt.',
      title: 'Ideális gáz és p–V diagram',
      desc: 'Részecskeszimuláció mozgó dugattyúval, izoterm, izobár és izochor folyamatok.',
      realLife: 'Kerékpárpumpa felmelegedése, gőzgép és belső égésű motor munkaciklusa.',
      misconception: {
        myth: 'Melegítéskor maguk a gázmolekulák fúvódnak fel nagyobbra.',
        truth: 'A molekulák mérete nem változik, csak gyorsabban mozognak és erősebben ütköznek a falhoz.',
        preset: { act: ['presetIsoV'], set: { slT: 540 } }
      },
      predict: {
        q: 'Állandó hőmérsékleten (izoterm) felére nyomjuk össze a gáz térfogatát. Mi lesz a nyomással?',
        options: ['Feleződik', 'Kétszeresére nő', 'Négyszeresére nő'],
        answer: 1,
        explain: 'Boyle–Mariotte-törvény: p·V = állandó, így fele térfogatban kétszer sűrűbben ütköznek a falnak a részecskék.',
        setup: { act: ['presetIsoT'], set: { slV: 2.5 } }
      },
      challenges: [
        ch('1. Alap: Izoterm módban nyomd össze a gázt V ≤ 3,0 L-re!', { active: 'presetIsoT', sliders: { slV: { max: 3.0 } } }),
        ch('2. Közép: Válts izochor folyamatra és melegítsd T ≥ 500 K-re!', { active: 'presetIsoV', sliders: { slT: { min: 500 } } }),
        ch('3. Haladó: Válts izobár módra és tágítsd a gázt V ≥ 7,0 L-re!', { active: 'presetIsoP', sliders: { slV: { min: 7.0 } } })
      ],
      teacher: {
        plan: 'Húzd fel és le a dugattyút izoterm módban, figyelve a hiperbola rajzolódását.',
        questions: ['Mit jelent a gázmolekulák sebességcsíkja? — A hőmérséklet növekedését szemlélteti.']
      }
    },
    {
      file: 'demos/10-rezges-rezonancia.html', cat: 'thermo', topic: 'Rezgések', level: 'közép', grades: [10], gradeLabel: '10. oszt.',
      title: 'Rezgések és rezonancia',
      desc: 'Csillapított és kényszerrezgés, élő x(t) görbe és rezonanciagörbe.',
      realLife: 'Hinta lökése a megfelelő ütemben, autó lengéscsillapítója, hidak rezonanciája.',
      misconception: {
        myth: 'Minél gyorsabban lökjük a hintát, annál magasabbra száll.',
        truth: 'Csak akkor nő hatalmasra az amplitúdó, ha a gerjesztés frekvenciája megegyezik a sajátfrekvenciával (f = f₀).',
        preset: { act: ['presetRes'] }
      },
      predict: {
        q: 'Mikor a legnagyobb a rugó–tömeg rendszer amplitúdója?',
        options: ['Amikor f ≪ f₀', 'Amikor f ≈ f₀ (rezonancia)', 'Amikor f ≫ f₀'],
        answer: 1,
        explain: 'Rezonanciánál minden lökés jó ütemben érkezik, így az energia folyamatosan gyűlik.',
        setup: { act: ['presetRes'] }
      },
      challenges: [
        ch('1. Alap: Kapcsold be a rezonancia presetet!', { active: 'presetRes' }),
        ch('2. Közép: Csökkentsd a csillapítást és nézd a csúcs magasságát!', { sliders: { slB: { max: 0.15 } } }),
        ch('3. Haladó: Kapcsold ki a gerjesztést és figyeld a szabad csillapodást!', { checked: { chkDrive: false } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze a kis és nagy csillapítású rezonanciagörbét.',
        questions: ['Miért kell a katonáknak lépést váltani egy függőhídon? — Hogy ne gerjesszék a híd sajátfrekvenciáját.']
      }
    },
    {
      file: 'demos/10-doppler.html', cat: 'thermo', topic: 'Hangtan', level: 'emelt', grades: [10, 11], gradeLabel: '10–11. oszt.',
      title: 'Doppler-effektus',
      desc: 'Mozgó hangforrás hullámfrontjai, frekvenciaeltolódás és Mach-kúp.',
      realLife: 'Mentőautó szirénájának mélyülése elhaladáskor, radarmérés, csillagok vöröseltolódása.',
      misconception: {
        myth: 'A mentőautó sofőrje is magasabb hangon hallja a szirénát, amikor gyorsít.',
        truth: 'A sofőr a forrással együtt mozog, ezért neki változatlan a hangmagasság; csak a külső megfigyelőnek tolódik el.',
        preset: { act: ['presetAmb'] }
      },
      predict: {
        q: 'Mi történik a hullámfrontokkal, ha a hangforrás eléri a hangsebességet (M = 1)?',
        options: ['Eltűnnek', 'Összetorlódnak előtte (lökéshullám)', 'Visszafelé indulnak'],
        answer: 1,
        explain: 'M = 1-nél minden újonnan kibocsátott hullámfront egy közös kúpfelületen torlódik össze — ez a hangrobbanás.',
        setup: { act: ['presetMach1'] }
      },
      challenges: [
        ch('1. Alap: Próbáld ki a mentőautó módot és figyeld az előtti/mögötti frekvenciát!', { active: 'presetAmb' }),
        ch('2. Közép: Érd el a hangsebességet (Mach = 1)!', { active: 'presetMach1' }),
        ch('3. Haladó: Állíts be szuperszonikus sebességet (Mach ≥ 1,4)!', { readouts: { outMach: { min: 1.4 } } })
      ],
      teacher: {
        plan: 'Állítsd meg a szimulációt egy pillanatra mentőautó módban, és számoltass elöl vs hátul hullámhosszt.',
        questions: ['Mit használ ki a rendőrségi sebességmérő radar? — A visszavert hullám frekvenciaeltolódását.']
      }
    },
    {
      file: 'demos/10-allohullam.html', cat: 'thermo', topic: 'Hullámok', level: 'közép', grades: [10], gradeLabel: '10. oszt.',
      title: 'Állóhullámok',
      desc: 'Felharmonikusok húron, csomópontok, duzzadóhelyek és haladó hullám komponensek.',
      realLife: 'Gitárhúr, hegedű és furulya zenei hangszíne és felharmonikusai.',
      misconception: {
        myth: 'Az állóhullámban a húr egyetlen pontja sem mozog.',
        truth: 'Csak a csomópontok állnak; a duzzadóhelyek hatalmas amplitúdóval rezegnek oda-vissza.',
        preset: { act: ['presetN4'], set: { chkComp: true } }
      },
      predict: {
        q: 'Hány csomópont van a 4. felharmonikusnál (n = 4) a két végpontot is beleszámítva?',
        options: ['3', '4', '5'],
        answer: 2,
        explain: 'Az n-edik felharmonikusnak mindig n + 1 csomópontja van (két rögzített vég + n − 1 belső).',
        setup: { act: ['presetN4'] }
      },
      challenges: [
        ch('1. Alap: Állítsd be az alapharmonikust (n = 1)!', { active: 'presetN1' }),
        ch('2. Közép: Kapcsold be a haladó komponensek megjelenítését!', { checked: { chkComp: true } }),
        ch('3. Haladó: Juss el az n = 5 felharmonikusig (6 csomópont)!', { sliders: { slN: { eq: 5, tol: 0.1 } } })
      ],
      teacher: {
        plan: 'Kapcsold be a haladó hullám komponenseket, hogy látsszon: az állóhullám két ellentétes hullám összege.',
        questions: ['Mit hallasz, ha gitárhúrt pontosan a felénél érinted meg? — A 2. felharmonikust (egy oktávval feljebb).']
      }
    },
    {
      file: 'demos/10-kalorimetria.html', cat: 'thermo', topic: 'Hőtan', level: 'közép', grades: [10], gradeLabel: '10. oszt.',
      title: 'Kalorimetria és halmazállapot',
      desc: 'Melegítési görbe T(Q), olvadás és forrás latens hője (Q = c·m·ΔT), jég → víz → gőz animáció.',
      realLife: 'Miért hűti jobban az italt a jégkocka, mint a hideg víz, és miért éget nagyobbat a gőz?',
      misconception: {
        myth: 'Amíg melegítjük a jeget, a hőmérséklete folyamatosan emelkedik.',
        truth: 'Olvadás közben (0 °C-on) minden hő a kristályszerkezet bontására megy, a hőmérséklet csak utána nő.',
        preset: { act: ['preWater'] }
      },
      predict: {
        q: 'Mi történik a víz hőmérsékletével forrás közben, ha tovább fűtjük a tűzhelyen?',
        options: ['Gyorsan 120 °C-ra nő', '100 °C-on marad, míg el nem forr', 'Csökken'],
        answer: 1,
        explain: 'A vízszintes plató a latens forráshő miatt alakul ki: a hő a gőzzé válást fedezi.',
        setup: { act: ['preWater'] }
      },
      challenges: [
        ch('1. Alap: Figyeld meg a víz olvadási platóját!', { active: 'preWater', readouts: { oPhase: { includes: 'Olvad' } } }),
        ch('2. Közép: Válts etanolra és nézd meg a jóval alacsonyabb forráspontot!', { active: 'preEthanol' }),
        ch('3. Haladó: Válts ólom olvasztására!', { active: 'preLead' })
      ],
      teacher: {
        plan: 'Állítsd nagy időléptékre, és mutasd meg, hogy a vízszintes szakaszok hossza arányos a latens hővel.',
        questions: ['Miért veszélyesebb a 100 °C-os gőz a 100 °C-os víznél? — Lecsapódáskor leadja a nagy forráshőt is.']
      }
    },
    {
      file: 'demos/11-hullamkad.html', cat: 'thermo', topic: 'Hullámok', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: '2D hullámkád',
      desc: 'Két pontforrás, egy rés és kettős rés interferenciája, csomóvonalak és útkülönbség-szonda.',
      realLife: 'Vízfelszíni hullámok találkozása, akusztikus zajszűrés és modern kettős rés kísérletek.',
      misconception: {
        myth: 'A két hullám találkozása után mindkettő tönkremegy és megáll.',
        truth: 'A szuperpozíció pillanatnyi összegzés: a hullámok zavartalanul haladnak tovább egymáson keresztül.',
        preset: { act: ['modeTwo'], set: { chkNodal: true } }
      },
      predict: {
        q: 'Ha a két forrás távolsága d pontosan nő, hogyan változik a csomóvonalak száma?',
        options: ['Csökken', 'Nő (sűrűbb lesz a minta)', 'Nem változik'],
        answer: 1,
        explain: 'A d / λ arány növekedésével több félszámú útkülönbség (k + ½)·λ fér be a térbe.',
        setup: { act: ['modeTwo'], set: { sD: 130, chkNodal: true } }
      },
      challenges: [
        ch('1. Alap: Kapcsold be a csomóvonalakat két pontforrás módban!', { active: 'modeTwo', checked: { chkNodal: true } }),
        ch('2. Közép: Válts egy résre és figyeld a Huygens-elhajlást!', { active: 'modeSingle' }),
        ch('3. Haladó: Válts kettős résre és növeld a d / λ arányt legalább 3,5-re!', { active: 'modeDouble', readouts: { oRatio: { min: 3.5 } } })
      ],
      teacher: {
        plan: 'Húzd a P mérőszondát egy piros csomóvonalra, és mutasd meg, hogy Δs/λ félszám (0,5; 1,5; ...).',
        questions: ['Miért hallani néhol halkabban a zenét két hangszóró előtt? — Destruktív interferencia miatt.']
      }
    },

    // --- Electromagnetism ---
    {
      file: 'demos/8-aramkor.html', cat: 'em', topic: 'Elektromosság', level: 'közép', grades: [8, 9], gradeLabel: '8–9. oszt.',
      title: 'Soros és párhuzamos áramkör',
      desc: 'Ohm-törvény, izzók fényereje, áramerősség-pontok és kiégett izzó teszt.',
      realLife: 'Lakás világítása és konnektorai (párhuzamos), régi karácsonyfaizzó-füzér (soros).',
      misconception: {
        myth: 'Az áram elfogy az első izzóban, így a másodikhoz kevesebb jut.',
        truth: 'Soros kapcsolásban mindenhol ugyanannyi töltés áramlik át (I₁ = I₂); az energia alakul át fénnyé.',
        preset: { act: ['preEqual'] }
      },
      predict: {
        q: 'Mi történik a 2. izzóval, ha az 1. kiég? (Előbb soros kapcsolásban!)',
        options: ['Fényesebben világít', 'Ugyanúgy világít tovább', 'Elalszik (I = 0 A)'],
        answer: 2,
        explain: 'Soros körben egyetlen szakadás az egész hurkot megszakítja, ezért a 2. izzó is elalszik — párhuzamosnál viszont égve marad!',
        setup: { act: ['preBlown'] }
      },
      challenges: [
        ch('1. Alap: Állítsd be úgy a soros kört, hogy az áram pontosan 1,0 A legyen!', { active: 'modeSeries', readouts: { oItot: { eq: 1.0, tol: 0.05 } } }),
        ch('2. Közép: Válts párhuzamos kapcsolásra és érd el, hogy I_össz ≥ 3,0 A legyen!', { active: 'modeParallel', readouts: { oItot: { min: 3.0 } } }),
        ch('3. Haladó: Égesd ki az 1. izzót párhuzamos körben, és bizonyítsd, hogy a 2. tovább ég!', { active: 'modeParallel', checked: { chkBlown1: true }, readouts: { oI2: { min: 0.5 } } })
      ],
      teacher: {
        plan: 'Előbb a K / Enter billentyűvel vagy jelölőnégyzettel mutasd be a kapcsolót, majd a soros vs párhuzamos kiégést.',
        questions: ['Miért párhuzamosan kötik a lakás lámpáit? — Egy kiégése ne sötétítse el az egész házat.']
      }
    },
    {
      file: 'demos/11-elektromos-ter.html', cat: 'em', topic: 'Elektrosztatika', level: 'közép', grades: [11], gradeLabel: '11. oszt.',
      title: 'Elektromos erőtér',
      desc: 'Töltések elhelyezése, erővonalak, térerősség-vektorok és próbatöltés.',
      realLife: 'Fénymásoló, villámlás, elektrosztatikus porleválasztó és érintőképernyők.',
      misconception: {
        myth: 'Az erővonalak valódi láthatatlan drótok, amelyek mentén a töltések csúsznak.',
        truth: 'Az erővonalak csak a térerősség irányát és sűrűségét jelzik minden pontban.',
        preset: { act: ['preDipole'] }
      },
      predict: {
        q: 'Milyen irányú az erővonal két azonos pozitív töltés (+ és +) között?',
        options: ['Áthalad egyenesen közöttük', 'Középen kioltják egymást, kitérnek', 'Körbejárják őket'],
        answer: 1,
        explain: 'A két azonos előjelű térerősség középen ellentétes, ezért nulla térerősségű pont alakul ki.',
        setup: { act: ['preSame'] }
      },
      challenges: [
        ch('1. Alap: Nézd meg a dipólus erővonalait!', { active: 'preDipole' }),
        ch('2. Közép: Válts két azonos töltésre!', { active: 'preSame' }),
        ch('3. Haladó: Kapcsold be a kondenzátor (párhuzamos lemezek) elrendezést!', { active: 'preCap' })
      ],
      teacher: {
        plan: 'Húzd a próbatöltést különböző pontokra és hasonlítsd össze a vektor hosszát.',
        questions: ['Hol a legerősebb a tér? — Ahol a legsűrűbbek az erővonalak.']
      }
    },
    {
      file: 'demos/11-lorentz-ero.html', cat: 'em', topic: 'Mágnesesség', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Lorentz-erő',
      desc: 'Töltött részecske homogén mágneses térben: körpálya, sugár és erővektor.',
      realLife: 'Sarki fény (aurora), tömegspektrométer és a CERN részecskegyorsítói.',
      misconception: {
        myth: 'A mágneses tér felgyorsítja a töltött részecskét.',
        truth: 'A Lorentz-erő mindig merőleges a sebességre, így csak elkanyarítja a pályát — a sebesség nagysága nem változik!',
        preset: { act: ['preElectron'] }
      },
      predict: {
        q: 'Ha megfordítjuk a mágneses tér irányát (⊗ → ⊙), mi történik a körpályával?',
        options: ['Ugyanarra forog', 'Ellentétes irányba kanyarodik', 'Megáll a részecske'],
        answer: 1,
        explain: 'A F = q·(v × B) vektorszorzat előjele megfordul.',
        setup: { act: ['preFlipB'] }
      },
      challenges: [
        ch('1. Alap: Vizsgáld az elektron pályáját!', { active: 'preElectron' }),
        ch('2. Közép: Válts protonra (nagyobb tömeg → nagyobb sugár)!', { active: 'preProton' }),
        ch('3. Haladó: Fordítsd meg B irányát vagy állítsd B = 0 T-re (egyenes pálya)!', { sliders: { sB: { max: -0.2 } } })
      ],
      teacher: {
        plan: 'Hívj figyelmet rá, hogy a zöld v és a narancs F_L vektor végig derékszöget zár be.',
        questions: ['Miért keletkezik sarki fény a sarkok közelében? — A Föld mágneses tere a sarkok felé tereli a napszél részecskéit.']
      }
    },
    {
      file: 'demos/11-rlc-kor.html', cat: 'em', topic: 'Váltakozó áram', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Soros RLC kör és fázisábra',
      desc: 'Forgó fázisvektorok (U_R, U_L, U_C), fázistolás φ, u(t)/i(t) hullámok és rezonanciagörbe.',
      realLife: 'Rádió- és tévéhangolás, induktív töltők és zajszűrő áramkörök.',
      misconception: {
        myth: 'A feszültségek egyszerűen összeadhatók: U = U_R + U_L + U_C.',
        truth: 'A fázistolás miatt csak vektoriálisan (Pitagorasz-tétellel) adhatók össze: U² = U_R² + (U_L − U_C)².',
        preset: { act: ['preSharp'] }
      },
      predict: {
        q: 'Rezonanciánál (f = f₀) mekkora a fázisszög (φ) és az impedancia (Z)?',
        options: ['φ = 90°, Z = ∞', 'φ = 0°, Z = R (minimum)', 'φ = −45°, Z = 0'],
        answer: 1,
        explain: 'Ilyenkor X_L = X_C, tehát a két reaktancia kioltja egymást és a kör tisztán ohmosként viselkedik.',
        setup: { act: ['preRes'] }
      },
      challenges: [
        ch('1. Alap: Állítsd be a rezonanciát!', { active: 'preRes' }),
        ch('2. Közép: Vizsgáld az induktív túlsúlyt (φ > 10°)!', { readouts: { oPhi: { min: 10 } } }),
        ch('3. Haladó: Kapcsold be az éles rezonanciát kis ellenállással (R ≤ 12 Ω)!', { sliders: { sR: { max: 12 } } })
      ],
      teacher: {
        plan: 'Mutasd meg a forgó fázisvektorok és a szinuszhullámok közvetlen kapcsolatát.',
        questions: ['Hogyan hangolja be a rádió a kívánt adót? — A kondenzátor C értékét változtatva f₀-t az adó frekvenciájára állítja.']
      }
    },

    // --- Optics & Modern Physics ---
    {
      file: 'demos/8-optikai-pad.html', cat: 'modern', topic: 'Optika', level: 'közép', grades: [8, 10], gradeLabel: '8–10. oszt.',
      title: 'Optikai pad',
      desc: 'Gyűjtőlencse, szórólencse és homorú tükör sugármenete, valódi és látszólagos kép.',
      realLife: 'Szemüveg, nagyító, fényképezőgép objektív és borotválkozótükör.',
      misconception: {
        myth: 'Ha letakarjuk a lencse felét, a kép fele is eltűnik.',
        truth: 'A kép továbbra is teljes marad, csak fele olyan fényes lesz, mert minden pontból jut fény a másik félre is.',
        preset: { act: ['mConvex', 'preFar'] }
      },
      predict: {
        q: 'Ha a tárgy a gyűjtőlencse fókusztávolságán belülre (t < f) kerül, milyen kép keletkezik?',
        options: ['Fordított, valódi', 'Egyenes állású, nagyított, látszólagos', 'Nem keletkezik kép'],
        answer: 1,
        explain: 'Így működik a nagyító (lupe): a kilépő sugarak szétterülnek, meghosszabbításuk mögötte találkozik.',
        setup: { act: ['mConvex', 'preNear'] }
      },
      challenges: [
        ch('1. Alap: Készíts valódi, kicsinyített képet (t > 2f)!', { active: 'mConvex', readouts: { oType: { includes: 'kicsiny' } } }),
        ch('2. Közép: Készíts látszólagos, nagyított képet (nagyító mód)!', { active: 'preNear' }),
        ch('3. Haladó: Válts szórólencsére vagy homorú tükörre!', { active: 'mMirror' })
      ],
      teacher: {
        plan: 'Húzd a tárgyat a 2f és f pontokon át, hogy élőben lássák a kép átfordulását.',
        questions: ['Milyen lencsét kap a rövidlátó? — Szórólencsét.']
      }
    },
    {
      file: 'demos/11-fenytores-prizma.html', cat: 'modern', topic: 'Optika', level: 'közép', grades: [10, 11], gradeLabel: '10–11. oszt.',
      title: 'Fénytörés, teljes visszaverődés és prizma',
      desc: 'Snellius–Descartes-törvény, határszög, optikai szál és fehér fény prizmás színbontása.',
      realLife: 'Szivárvány, internetes optikai kábelek, délibáb és gyémánt csillogása.',
      misconception: {
        myth: 'Minden fénytörésnél átjut a fény a másik közegbe.',
        truth: 'Optikailag sűrűbből ritkább felé a határszög felett 100%-os teljes visszaverődés lép fel.',
        preset: { act: ['modeGlassAir'], set: { sAlpha: 55 } }
      },
      predict: {
        q: 'Fehér fény prizmán való áthaladásakor melyik szín törik meg jobban?',
        options: ['A vörös', 'Az ibolya', 'Mindkettő egyformán'],
        answer: 1,
        explain: 'A rövidebb hullámhosszú ibolya fényre nagyobb az üveg törésmutatója, így erősebben eltérül.',
        setup: { act: ['modePrism'], set: { sAlpha: 48 } }
      },
      challenges: [
        ch('1. Alap: Érj el teljes visszaverődést üveg → levegő módban!', { active: 'modeGlassAir', readouts: { oBeta: { includes: 'TIR' } } }),
        ch('2. Közép: Válts gyémántra és nézd meg a kis határszöget (~24,4°)!', { active: 'modeDiamond' }),
        ch('3. Haladó: Bontsd színeire a fehér fényt prizmával!', { active: 'modePrism' })
      ],
      teacher: {
        plan: 'Húzd a lézersugarat közvetlenül a vásznon a határszög körül, hogy lássák a hirtelen átmenetet.',
        questions: ['Miért csillog ennyire a gyémánt? — A nagy törésmutató miatt nagyon kicsi a határszöge, így a fény bent reked.']
      }
    },
    {
      file: 'demos/11-kettos-res.html', cat: 'modern', topic: 'Hullámoptika', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Kettős rés és optikai rács',
      desc: 'Hullámhossz-függő interferenciakép, ernyőcsíkok és intenzitásgörbe.',
      realLife: 'CD/DVD felület szivárványszínei, spektroszkópia és csillagászati színképelemzés.',
      misconception: {
        myth: 'Két rés mögött pontosan két világos csík látszik az ernyőn.',
        truth: 'A fény hullámtermészete miatt sok egyenletesen váltakozó világos és sötét interferenciacsík jön létre.',
        preset: { act: ['preGreen'], set: { sN: 2 } }
      },
      predict: {
        q: 'Ha vörös fényről kék fényre váltunk, hogyan változik a csíkok távolsága?',
        options: ['Nagyobb lesz', 'Kisebb (sűrűbb) lesz', 'Nem változik'],
        answer: 1,
        explain: 'A kék fény hullámhossza kisebb, és Δy = λ·L / d miatt a csíkok közelebb kerülnek egymáshoz.',
        setup: { act: ['preBlue'] }
      },
      challenges: [
        ch('1. Alap: Hasonlítsd össze a vörös és kék csíktávolságot!', { active: 'preBlue' }),
        ch('2. Közép: Növeld a résszámot (N ≥ 6) és nézd a főmaximumok élesedését!', { sliders: { sN: { min: 6 } } }),
        ch('3. Haladó: Érj el legalább 10 cm-es csíktávolságot!', { readouts: { outDy: { min: 10 } } })
      ],
      teacher: {
        plan: 'Sötét módban is nézd meg: a hullámhossz szerinti RGB színek immár torzításmentesen látszanak.',
        questions: ['Miért élesebbek az optikai rács csíkjai, mint a kettős résé? — Sok rés sokkal erősebben szűkíti a konstruktív irányokat.']
      }
    },
    {
      file: 'demos/11-fotoeffektus.html', cat: 'modern', topic: 'Atomfizika', level: 'közép', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Fotoeffektus',
      desc: 'Fotonenergia, kilépési munka, küszöbhullámhossz és kilépő elektronok.',
      realLife: 'Napelemek, digitális fényképezőgép-érzékelők (CMOS) és automata fotocellás ajtók.',
      misconception: {
        myth: 'Elég jó erős vörös lámpával világítani a nátriumot, és előbb-utóbb kirepülnek az elektronok.',
        truth: 'Az intenzitás csak a fotonok számát növeli; ha az egyes fotonok energiája kevés, nulla elektron lép ki!',
        preset: { act: ['preRedNa'], set: { sInt: 100 } }
      },
      predict: {
        q: 'Nátriumlemezre fényes vörös fény esik (küszöb feletti λ). Mi történik?',
        options: ['Sok lassú elektron lép ki', 'Egyetlen elektron sem lép ki', 'Egyre melegebb lesz és kirobban'],
        answer: 1,
        explain: 'Einstein értelmezése szerint az energia fotoncsomagokban érkezik; ha E_f ≤ W, nincs fotoeffektus.',
        setup: { act: ['preRedNa'] }
      },
      challenges: [
        ch('1. Alap: Ellenőrizd a sikertelen vörös fényes kísérletet!', { active: 'preRedNa' }),
        ch('2. Közép: Válts kék fényre nátriumon és nézd a kilépő elektronokat!', { active: 'preBlueNa' }),
        ch('3. Haladó: Válts cinkre UV fénnyel!', { active: 'preUvZn' })
      ],
      teacher: {
        plan: 'Először állítsd az intenzitást 100%-ra vörös fényben, majd válts kékre kis intenzitással!',
        questions: ['Mitől függ a kilépő elektronok mozgási energiája? — Kizárólag a fény frekvenciájától és a fém kilépési munkájától.']
      }
    },
    {
      file: 'demos/11-radioaktiv-bomlas.html', cat: 'modern', topic: 'Magfizika', level: 'közép', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Radioaktív bomlás',
      desc: 'Sztochasztikus bomlási rács és az elméleti exponenciális görbe összehasonlítása.',
      realLife: 'Radiokarbonos (C-14) kormeghatározás, orvosi képalkotás és füstérzékelők.',
      misconception: {
        myth: 'Két felezési idő után a radioaktív anyag teljesen (100%-ban) elfogy.',
        truth: '2·T½ után még az eredeti mennyiség 25%-a (½ × ½) megmarad; exponenciálisan csökken.',
        preset: { act: ['preFast'] }
      },
      predict: {
        q: 'Három felezési idő (3·T½) után az atommagok hány százaléka marad még meg?',
        options: ['0%', '12,5%', '33%'],
        answer: 1,
        explain: '(1/2)³ = 1/8 = 12,5%.',
        setup: { act: ['preFast'] }
      },
      challenges: [
        ch('1. Alap: Figyelj meg egy gyors bomlást!', { active: 'preFast' }),
        ch('2. Közép: Várj, míg a maradék arány 50% alá csökken!', { readouts: { outRatio: { max: 50 } } }),
        ch('3. Haladó: Növeld N₀-t legalább 300-ra, hogy jobban simuljon az elméleti görbéhez!', { sliders: { sN0: { min: 300 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze N₀ = 100 és N₀ = 400 zajosságát a nagy számok törvénye kapcsán.',
        questions: ['Megjósolható-e, melyik atom bomlik el legközelebb? — Nem, a folyamat véletlenszerű.']
      }
    },
    {
      file: 'demos/11-relativitas.html', cat: 'modern', topic: 'Relativitás', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Speciális relativitás (fényóra)',
      desc: 'Idődilatáció fényórával, hosszkontrakció és Lorentz-faktor.',
      realLife: 'A GPS műholdak óráinak napi korrekciója nélkül több km-es helymeghatározási hiba lenne!',
      misconception: {
        myth: 'A fénysebesség összeadódik az űrhajó sebességével.',
        truth: 'A fény sebessége vákuumban minden megfigyelőnek pontosan c; ezért az idő és a hossz alkalmazkodik.',
        preset: { act: ['pre0866'] }
      },
      predict: {
        q: 'Mekkora sebességnél feleződik meg az idő múlása kívülről nézve (γ = 2)?',
        options: ['0,50 c', '0,866 c', '0,99 c'],
        answer: 1,
        explain: '1 / √(1 − v²/c²) = 2 megoldása v = √3/2 · c ≈ 0,866 c.',
        setup: { act: ['pre0866'] }
      },
      challenges: [
        ch('1. Alap: Állíts be 0,6 c sebességet (γ = 1,25)!', { active: 'pre06' }),
        ch('2. Közép: Érd el a γ = 2,00 idődilatációt!', { readouts: { outGamma: { eq: 2.0, tol: 0.05 } } }),
        ch('3. Haladó: Próbáld ki a 0,98 c sebességet (γ ≈ 5)!', { active: 'pre098' })
      ],
      teacher: {
        plan: 'Mutasd meg a cikk-cakk fényutat a mozgó űrhajóban: hosszabb út állandó c mellett hosszabb időt ad.',
        questions: ['Mit érez az űrhajós saját óráján? — Neki minden teljesen normális tempóban telik.']
      }
    },

    // --- Astronomy ---
    {
      file: 'demos/8-holdfazisok.html', cat: 'astro', topic: 'Csillagászat', level: 'közép', grades: [7, 8, 9], gradeLabel: '7–9. oszt.',
      title: 'Holdfázisok és fogyatkozások',
      desc: 'Nap–Föld–Hold felülnézet, látható fázisok, nap- és holdfogyatkozás.',
      realLife: 'Éjszakai holdfázisok, árapály és napfogyatkozás-megfigyelés.',
      misconception: {
        myth: 'A Hold fázisait a Föld árnyéka okozza minden hónapban.',
        truth: 'A fázisok azért változnak, mert a Nap által megvilágított félholdat más-más szögből látjuk; a Föld árnyéka csak a ritka holdfogyatkozást okozza.',
        preset: { act: ['preNormal'], set: { sPhi: 90 } }
      },
      predict: {
        q: 'Milyen holdfázisnál következhet be napfogyatkozás?',
        options: ['Teliholdnál', 'Újholdnál', 'Első negyedben'],
        answer: 1,
        explain: 'Napfogyatkozáskor a Hold pontosan a Nap és a Föld közé kerül — ez újholdkor történhet meg.',
        setup: { act: ['preSolar'] }
      },
      challenges: [
        ch('1. Alap: Állíts be teliholdat (180°)!', { active: 'q180' }),
        ch('2. Közép: Hozz létre napfogyatkozást!', { active: 'preSolar' }),
        ch('3. Haladó: Hozz létre holdfogyatkozást!', { active: 'preLunar' })
      ],
      teacher: {
        plan: 'Hívj figyelmet az 5,1°-os pályahajlásra, ami megmagyarázza, miért nincs fogyatkozás minden hónapban.',
        questions: ['Melyik fázisnál láthatjuk a Hold teljes megvilágított oldalát? — Teliholdkor.']
      }
    },
    {
      file: 'demos/9-bolygopalya.html', cat: 'astro', topic: 'Égi mechanika', level: 'közép', grades: [9, 10], gradeLabel: '9–10. oszt.',
      title: 'Bolygópálya (Kepler)',
      desc: 'Kör-, ellipszis- és üstököspályák, Kepler II. egyenlő területek színezve.',
      realLife: 'Bolygók keringése, Halley-üstökös és mesterséges műholdak pályája.',
      misconception: {
        myth: 'Nyáron azért van meleg, mert akkor sokkal közelebb vagyunk a Naphoz.',
        truth: 'A Föld pályája majdnem kör (ε ≈ 0,017); az évszakokat a tengelyferdeség okozza.',
        preset: { set: { sV0: 1.25, chkKepler: true } }
      },
      predict: {
        q: 'Hol kering a leggyorsabban egy üstökös az ellipszispályán?',
        options: ['A Naptól legtávolabb', 'A Naphoz legközelebb (perihélium)', 'Mindenhol azonos sebességgel'],
        answer: 1,
        explain: 'Kepler II. törvénye szerint azonos idő alatt azonos területet súrol, ezért közel gyorsabban halad.',
        setup: { set: { sV0: 1.25, chkKepler: true } }
      },
      challenges: [
        ch('1. Alap: Kapcsold be a Kepler II. területcikkeket!', { checked: { chkKepler: true } }),
        ch('2. Közép: Készíts elnyúlt ellipszispályát (ε ≥ 0,3)!', { readouts: { rEps: { min: 0.3 } } }),
        ch('3. Haladó: Indíts üstököspályát (ε ≥ 0,6)!', { readouts: { rEps: { min: 0.6 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze a keskeny hosszú távoli cikk és a széles közeli cikk területét.',
        questions: ['Mi tartja pályán a bolygókat? — A Nap gravitációs vonzása.']
      }
    },

    // --- Chemistry (5 demos) ---
    {
      file: 'demos/kem-periodusos.html', cat: 'chem', topic: 'Kémia', level: 'közép', grades: [7, 8, 9, 10], gradeLabel: '7–10. oszt.',
      title: 'Periódusos rendszer és trendek',
      desc: 'Interaktív 1–4. periódus (H–Kr): atomsugár, elektronegativitás, ionizációs energia és Bohr-modell.',
      realLife: 'A konyhasótól (NaCl) a telefon akkumulátoráig (Li) a vegyi tulajdonságok a héjszerkezetből következnek.',
      misconception: {
        myth: 'Egy periódusban jobbra haladva több elektron miatt egyre nagyobb lesz az atom.',
        truth: 'Azonos héjszám mellett a nagyobb magtöltés erősebben húzza össze az elektronfelhőt, így az atomsugár csökken!',
        preset: { act: ['trRadius'], set: { sZ: 9 } }
      },
      predict: {
        q: 'Melyik elem vonzza a legerősebben a kötőelektronokat (legnagyobb elektronegativitás)?',
        options: ['Lítium (Li)', 'Szén (C)', 'Fluor (F)'],
        answer: 2,
        explain: 'A fluor a 2. periódus jobb szélén áll: kicsi sugár, nagy magtöltés → EN = 3,98.',
        setup: { act: ['trEn'], set: { sZ: 9 } }
      },
      challenges: [
        ch('1. Alap: Válts Atomsugár nézetre és válaszd ki a káliumot (Z = 19)!', { active: 'trRadius', sliders: { sZ: { eq: 19, tol: 0.1 } } }),
        ch('2. Közép: Válts Elektronegativitásra és keresd meg a fluort (Z = 9)!', { active: 'trEn', sliders: { sZ: { eq: 9, tol: 0.1 } } }),
        ch('3. Haladó: Kapcsold be az Ionizációs energiát és nézz meg egy nemesgázt (Z = 18 Ar)!', { active: 'trIe', sliders: { sZ: { eq: 18, tol: 0.1 } } })
      ],
      teacher: {
        plan: 'Kattints végig a 2. perióduson (Li → F), és figyeld a Bohr-modell külső héján az elektronok számát.',
        questions: ['Miért hasonlít a Na és a K viselkedése? — Mindkettő külső héján 1 vegyértékelektron van.']
      }
    },
    {
      file: 'demos/kem-molekula.html', cat: 'chem', topic: 'Kémia (3D)', level: 'közép', grades: [9, 10, 11], gradeLabel: '9–11. oszt.',
      title: 'VSEPR 3D molekulageometria',
      desc: 'CO₂, BF₃, SO₂, CH₄, NH₃, H₂O, SF₆ 3D-ben, nemkötő elektronpárok, kötésszög és dipóluspolaritás.',
      realLife: 'A víz hajlított alakja és polaritása teszi lehetővé a földi életet, az oldódást és a hópehely szerkezetét.',
      misconception: {
        myth: 'A víz (H₂O) egyenes molekula, mint a szén-dioxid (CO₂).',
        truth: 'Az oxigén két nemkötő elektronpárja lenyomja a két H-atomot, így 104,5°-os V-alak alakul ki.',
        preset: { act: ['preH2o'], set: { chkLone: true } }
      },
      predict: {
        q: 'Melyik molekula apoláris a szimmetriája miatt, még ha a kötései polárisak is?',
        options: ['H₂O (V-alak)', 'NH₃ (piramis)', 'CH₄ (tetraéder)'],
        answer: 2,
        explain: 'A szimmetrikus tetraéderben a 4 kötésdipólus pontosan kioltja egymást (eredő μ = 0).',
        setup: { act: ['preCh4'], set: { chkBondDip: true, chkNetDip: true } }
      },
      challenges: [
        ch('1. Alap: Nézd meg a víz hajlított 104,5°-os alakját és nemkötő párjait!', { active: 'preH2o', checked: { chkLone: true } }),
        ch('2. Közép: Hasonlítsd össze a CH₄ apoláris és az NH₃ poláris szerkezetét!', { active: 'preNh3', readouts: { oPolar: { includes: 'Poláris' } } }),
        ch('3. Haladó: Húzd le a nemkötő pár taszítást 0%-ra H₂O-nál és figyeld a szöget!', { active: 'preH2o', sliders: { sLone: { eq: 0, tol: 5 } } })
      ],
      teacher: {
        plan: 'Forgasd körbe a 3D modellt billentyűkkel vagy érintőképernyővel, és mutasd meg az E–E > E–X > X–X taszítást.',
        questions: ['Miért nem keveredik az olaj a vízzel? — A víz poláris, az olaj apoláris.']
      }
    },
    {
      file: 'demos/kem-titralas.html', cat: 'chem', topic: 'Kémia', level: 'emelt', grades: [10, 11, 12], gradeLabel: '10–12. oszt.',
      title: 'Sav–bázis titrálás és pH-görbe',
      desc: 'Erős (HCl) és gyenge sav (ecetsav) titrálása NaOH-dal, büretta, indikátor-színváltás és pH(V) görbe.',
      realLife: 'Élelmiszer-vizsgálat (ecet, tej savassága), gyógyszeripar és vízminőség-ellenőrzés.',
      misconception: {
        myth: 'Minden sav–bázis titrálás ekvivalenciapontja pontosan pH = 7.',
        truth: 'Csak erős sav + erős bázisnál pH = 7; gyenge sav (ecetsav) + erős bázisnál az ekvivalenciapont lúgos (pH ≈ 8,7)!',
        preset: { act: ['modeWeak', 'indPhen'], set: { sVol: 25 } }
      },
      predict: {
        q: '25 mL 0,1 M ecetsav és 25 mL 0,1 M NaOH összeöntése után milyen a kémhatás?',
        options: ['Savas (pH ≈ 5)', 'Pontosan semleges (pH = 7)', 'Enyhén lúgos (pH > 8,5)'],
        answer: 2,
        explain: 'A keletkező acetátion hidrolizál a vízben és OH⁻-t termel, ezért lúgos lesz.',
        setup: { act: ['modeWeak', 'indPhen'], set: { sVol: 25 } }
      },
      challenges: [
        ch('1. Alap: Érd el az erős sav ekvivalenciapontját (pH ≈ 7,0)!', { active: 'modeStrong', readouts: { oPh: { eq: 7.0, tol: 0.3 } } }),
        ch('2. Közép: Válts gyenge savra és csepegtess 25 mL NaOH-t (V_eq)!', { active: 'modeWeak', sliders: { sVol: { eq: 25, tol: 0.6 } } }),
        ch('3. Haladó: Próbáld ki a metilnarancs vagy univerzál indikátort!', { active: 'indUniv' })
      ],
      teacher: {
        plan: 'Hasonlítsd össze a szaggatott erős-sav görbét a gyenge sav puffer-platójával.',
        questions: ['Miért használunk fenolftaleint ecetsav titrálásához? — Mert átcsapási tartománya (8,2–10) épp a meredek ugrásra esik.']
      }
    },
    {
      file: 'demos/kem-reakciosebesseg.html', cat: 'chem', topic: 'Kémia', level: 'közép', grades: [9, 10, 11], gradeLabel: '9–11. oszt.',
      title: 'Reakciósebesség és katalizátor',
      desc: 'Ütközési modell, Arrhenius-hőmérsékletfüggés, aktiválásienergia-gát és katalizátor.',
      realLife: 'Hűtőszekrény (lassítja a romlást), kukta, autó katalizátora és az emberi enzimek.',
      misconception: {
        myth: 'A katalizátor extra terméket állít elő vagy felmelegíti a reakciót.',
        truth: 'A katalizátor csak alacsonyabb aktiválási energiájú utat nyit meg — gyorsabbá teszi a reakciót, de a végtermék mennyisége ugyanannyi.',
        preset: { act: ['preCat'] }
      },
      predict: {
        q: 'Miért romlik meg sokkal lassabban a tej a hűtőben?',
        options: ['Kevés benne a víz', 'Kisebb T-nél kevesebb ütközés éri el az Eₐ gátat', 'Nincs benne oxigén'],
        answer: 1,
        explain: 'Alacsonyabb hőmérsékleten lassabbak a molekulák, ezért meredeken csökken az eredményes ütközések száma.',
        setup: { act: ['preCold'] }
      },
      challenges: [
        ch('1. Alap: Próbáld ki a hideg, lassú reakciót!', { active: 'preCold' }),
        ch('2. Közép: Melegítsd legalább 370 K-re!', { sliders: { sT: { min: 370 } } }),
        ch('3. Haladó: Adj hozzá katalizátort és nézd a csökkent Eₐ gátat!', { checked: { chkCat: true } })
      ],
      teacher: {
        plan: 'A jobb felső energia-profilon mutasd meg a két gát közötti különbséget.',
        questions: ['Miért szerepelnek enzimek az emésztésben? — Biológiai katalizátorok, testhőn is gyorsítják a reakciókat.']
      }
    },
    {
      file: 'demos/kem-anyagmegmaradas.html', cat: 'chem', topic: 'Kémia', level: 'közép', grades: [7, 8, 9], gradeLabel: '7–9. oszt.',
      title: 'Tömegmegmaradás és egyenletrendezés',
      desc: 'Kétkarú kémiai mérleg, molekulaklaszterek és atomonkénti számlálás 4 klasszikus reakcióban.',
      realLife: 'Faszén égése, vas rozsdásodása (nehezebb lesz a levegő oxigénjétől!) és rakétahajtómű.',
      misconception: {
        myth: 'Égéskor a fa egy része „semmivé válik”, mert kevesebb hamu marad.',
        truth: 'Az atomok csak gáz formájában (CO₂, H₂O) távoztak a levegőbe — zárt térben az össztömeg milligrammra azonos marad!',
        preset: { act: ['rxnMethane'], set: { sC0: 1, sC1: 2, sC2: 1, sC3: 2 } }
      },
      predict: {
        q: 'Milyen együtthatókkal rendezett a víz képződése: ? H₂ + ? O₂ → ? H₂O ?',
        options: ['1, 1, 1', '2, 1, 2', '2, 2, 2'],
        answer: 1,
        explain: 'Mindkét oldalon 4 H és 2 O atom lesz, tömegük 36 = 36 g/mol.',
        setup: { act: ['rxnWater'], set: { sC0: 2, sC1: 1, sC2: 2 } }
      },
      challenges: [
        ch('1. Alap: Rendezd el a víz képződését (2 H₂ + O₂ → 2 H₂O)!', { active: 'rxnWater', readouts: { oBal: { includes: 'Rendezett' } } }),
        ch('2. Közép: Rendezd el a metán égését!', { active: 'rxnMethane', readouts: { oBal: { includes: 'Rendezett' } } }),
        ch('3. Haladó: Rendezd el az ammónia szintézist vagy a vas rozsdásodását!', { active: 'rxnIron', readouts: { oBal: { includes: 'Rendezett' } } })
      ],
      teacher: {
        plan: 'Hívj ki diákokat, hogy addig állítsák az együtthatókat, míg a mérleg vízszintbe kerül.',
        questions: ['Miért nem írhatunk H₂O₂-t H₂O helyett rendezéskor? — Az már másik anyag (hidrogén-peroxid); csak az együtthatót változtathatjuk.']
      }
    },

    // --- Mathematics ---
    {
      file: 'demos/mat-abrazolo.html', cat: 'math', topic: 'Analízis', level: 'közép', grades: [9, 10, 11], gradeLabel: '9–11. oszt.',
      title: 'Szabad függvényábrázoló',
      desc: 'Tetszőleges f(x) és g(x) képlet beírása, paraméteres animáció, zérushelyek és metszéspontok.',
      realLife: 'Gazdasági trendvonalak, népességnövekedés, rezgések és hanghullámok modellezése.',
      misconception: {
        myth: 'A függvények csak egyféle merev formulát jelentenek.',
        truth: 'Egyetlen paraméter (a) változtatásával egy egész görbecsalád mozgását figyelhetjük meg.',
        preset: { act: ['preWave'] }
      },
      predict: {
        q: 'Hol metszik egymást az f(x) = x² és a g(x) = x + 2 grafikonok?',
        options: ['x = −1 és x = 2', 'Csak x = 0', 'Nincs metszéspont'],
        answer: 0,
        explain: 'x² − x − 2 = (x − 2)(x + 1) = 0.',
        setup: { act: ['preInter'] }
      },
      challenges: [
        ch('1. Alap: Próbáld ki a metszéspontok presetet!', { active: 'preInter' }),
        ch('2. Közép: Kapcsold be a zérushelyek jelölését!', { checked: { chkRoots: true } }),
        ch('3. Haladó: Vizsgálj törtfüggvényt vagy hullámot!', { active: 'preRat' })
      ],
      teacher: {
        plan: 'Írj be egy saját képletet a táblán és indítsd el az `a` paraméter animációját.',
        questions: ['Mit jelent grafikusan egy egyenletrendszer megoldása? — A két görbe metszéspontjait.']
      }
    },
    {
      file: 'demos/mat-fuggveny.html', cat: 'math', topic: 'Analízis', level: 'közép', grades: [9, 10], gradeLabel: '9–10. oszt.',
      title: 'Függvénytranszformációk',
      desc: 'Eltolás, nyújtás, tükrözés alapfüggvényeken, zérushelyekkel és Tippelj! móddal.',
      realLife: 'Hangmagasság és hangerő állítása egy szintetizátoron, képszerkesztés.',
      misconception: {
        myth: 'Az f(x − 2) képlet balra tolja el a grafikont.',
        truth: 'Pont fordítva: a „mínusz 2” jobbra tolja el 2 egységgel, mert ott veszi fel a régi 0-beli értéket!',
        preset: { act: ['famQuad'], set: { sB: 2, sC: 0 } }
      },
      predict: {
        q: 'Merre tolódik az y = (x − 3)² parabola csúcspontja az y = x²-hez képest?',
        options: ['Balra 3-mal', 'Jobbra 3-mal', 'Felfelé 3-mal'],
        answer: 1,
        explain: 'A (3; 0) pontban lesz nulla a zárójel belseje.',
        setup: { act: ['famQuad'], set: { sB: 3, sC: 0 } }
      },
      challenges: [
        ch('1. Alap: Told el a parabolát jobbra b ≥ 2-vel!', { active: 'famQuad', sliders: { sB: { min: 2 } } }),
        ch('2. Közép: Fordítsd lefelé a nyílását (a ≤ −1)!', { sliders: { sA: { max: -1 } } }),
        ch('3. Haladó: Válts szinusz- vagy abszolútérték-függvényre!', { active: 'famAbs' })
      ],
      teacher: {
        plan: 'Kapcsold be a Tippelj! módot, hogy a diákok olvassák le a csúcsból a paramétereket.',
        questions: ['Melyik paraméter tükrözi az x tengelyre a görbét? — Az `a` előjele.']
      }
    },
    {
      file: 'demos/mat-egysegkor.html', cat: 'math', topic: 'Trigonometria', level: 'közép', grades: [10, 11], gradeLabel: '10–11. oszt.',
      title: 'Egységkör és trigonometria',
      desc: 'Húzható szög az egységkörön, élő sin, cos és tan görbe kivetítéssel.',
      realLife: 'Váltakozó áram, navigáció, számítógépes játékok forgatása és hullámok.',
      misconception: {
        myth: 'A szinuszérték csak hegyesszögre (0°–90°) értelmezhető.',
        truth: 'Az egységkörön bármekkora szögre — tompára, negatívra és 360° felettire is — értelmezett.',
        preset: { set: { sDeg: 135 } }
      },
      predict: {
        q: 'Mekkora a sin(270°) és cos(270°) értéke?',
        options: ['sin = 1, cos = 0', 'sin = −1, cos = 0', 'sin = 0, cos = −1'],
        answer: 1,
        explain: '270°-nál a kör legalsó (0; −1) pontján vagyunk.',
        setup: { set: { sDeg: 270 } }
      },
      challenges: [
        ch('1. Alap: Állítsd be a 90°-os szöget!', { sliders: { sDeg: { eq: 90, tol: 2 } } }),
        ch('2. Közép: Keresd meg a III. síknegyedet (180° < α < 270°)!', { sliders: { sDeg: { min: 195, max: 255 } } }),
        ch('3. Haladó: Érd el, hogy sin(α) ≈ cos(α) (45° vagy 225°)!', { sliders: { sDeg: { eq: 45, tol: 2 } } })
      ],
      teacher: {
        plan: 'Húzd körbe a pontot és nézd a szinusz/koszinusz vetületet.',
        questions: ['Melyik szögeknél nem értelmezhető a tangens? — 90°-nál és 270°-nál (cos = 0).']
      }
    },
    {
      file: 'demos/mat-derivalt.html', cat: 'math', topic: 'Analízis', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Derivált és érintő',
      desc: 'Szelőből érintő (h → 0 animáció), változási sebesség és f\'(x) grafikon.',
      realLife: 'Autó pillanatnyi sebessége, hegyoldal meredeksége és optimalizálási feladatok.',
      misconception: {
        myth: 'A derivált értéke egyenlő a függvény y-értékével.',
        truth: 'A derivált a görbe meredeksége (érintő iránytangense), nem a magassága.',
        preset: { act: ['fnSq'], set: { sX0: 0, sH: 0.05 } }
      },
      predict: {
        q: 'Hol nulla az f(x) = x² függvény deriváltja?',
        options: ['x = 1', 'x = 0 (a minimumban)', 'Sehol'],
        answer: 1,
        explain: 'A szélsőérték helyén az érintő vízszintes, meredeksége nulla.',
        setup: { act: ['fnSq'], set: { sX0: 0, sH: 0.05 } }
      },
      challenges: [
        ch('1. Alap: Kicsinyítsd a h lépést ≤ 0,1-re!', { sliders: { sH: { max: 0.1 } } }),
        ch('2. Közép: Keresd meg az x² vízszintes érintőjét (x₀ ≈ 0)!', { active: 'fnSq', readouts: { oDer: { eq: 0, tol: 0.15 } } }),
        ch('3. Haladó: Válts sin(x) vagy eˣ függvényre!', { active: 'fnSin' })
      ],
      teacher: {
        plan: 'Indítsd el a h → 0 animációt, hogy lássák a szelő és érintő összeolvadását.',
        questions: ['Miért ad az eˣ saját magát deriválva? — Minden pontban a meredeksége egyenlő a magasságával.']
      }
    },
    {
      file: 'demos/mat-integral.html', cat: 'math', topic: 'Analízis', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Integrál – Riemann-összeg',
      desc: 'Terület közelítése téglalapokkal és trapézokkal, összeghatár és pontos érték.',
      realLife: 'Megtett út számítása sebesség-idő görbe alatti területből, tartályok térfogata.',
      misconception: {
        myth: 'A határozott integrál mindig pozitív szám.',
        truth: 'Az x tengely alatti részek negatív előjellel számítanak bele!',
        preset: { act: ['fnSin'], set: { sA: 0, sB: 6.28 } }
      },
      predict: {
        q: 'Melyik módszer adja általában a legkisebb hibát ugyanazzal az n felosztással?',
        options: ['Bal téglalap', 'Jobb téglalap', 'Trapéz / Középpont szabály'],
        answer: 2,
        explain: 'A trapéz és a középpont módszer jobban követi a görbe meredekségét.',
        setup: { act: ['mTrap'], set: { sN: 10 } }
      },
      challenges: [
        ch('1. Alap: Használj trapéz módszert!', { active: 'mTrap' }),
        ch('2. Közép: Emeld n-et legalább 40-re!', { sliders: { sN: { min: 40 } } }),
        ch('3. Haladó: Érj el 0,5%-nál kisebb relatív hibát!', { readouts: { oRel: { max: 0.5 } } })
      ],
      teacher: {
        plan: 'Ugyanazon n = 6 értéknél kattintsd végig a bal, középpont, jobb és trapéz közelítést.',
        questions: ['Mitől lesz pontos a közelítés? — Ha n → ∞, Δx → 0.']
      }
    },
    {
      file: 'demos/mat-taylor-fourier.html', cat: 'math', topic: 'Analízis', level: 'emelt', grades: [11, 12], gradeLabel: '11–12. oszt.',
      title: 'Taylor-sor és Fourier-szintézis',
      desc: 'Maclaurin-polinomok (sin, eˣ, ln(1+x)) és négyszög-/fűrészfog-hullám harmonikus összege.',
      realLife: 'MP3/JPEG tömörítés, digitális hangfeldolgozás és számológépek belső függvényszámítása.',
      misconception: {
        myth: 'A Taylor-sor minden x értékre bármilyen függvénynél konvergál.',
        truth: 'Például az ln(1+x) sor csak a |x| < 1 tartományban simul a függvényre, azon kívül elszáll!',
        preset: { act: ['preLn'], set: { sN: 10 } }
      },
      predict: {
        q: 'Milyen felharmonikusokból épül fel a négyszöghullám?',
        options: ['Csak párosakból', 'Csak páratlanokból (1, 3, 5, ...)', 'Véletlenszerűekből'],
        answer: 1,
        explain: 'A szimmetria miatt a páros tagok mind kiejtik egymást, marad a 4/π · Σ sin((2k−1)x)/(2k−1).',
        setup: { act: ['preSq'], set: { sN: 7, chkTerms: true } }
      },
      challenges: [
        ch('1. Alap: Közelítsd a sin(x)-et legalább 5 taggal!', { active: 'preSin', sliders: { sN: { min: 5 } } }),
        ch('2. Közép: Válts Fourier négyszögjelre és kapcsold be az egyedi tagokat!', { active: 'preSq', checked: { chkTerms: true } }),
        ch('3. Haladó: Emeld N-et 15 fölé a Gibbs-csúcsok megfigyeléséhez!', { active: 'preSq', sliders: { sN: { min: 15 } } })
      ],
      teacher: {
        plan: 'Indítsd el a Tagok építése animációt, hogy látsszon a fokozatos rátekeredés.',
        questions: ['Hogyan számolja ki a számológép a sin(1,2)-t? — Taylor-polinomhoz hasonló gyors közelítéssel.']
      }
    },
    {
      file: 'demos/mat-valoszinuseg.html', cat: 'math', topic: 'Valószínűség', level: 'közép', grades: [8, 9, 10, 11], gradeLabel: '8–11. oszt.',
      title: 'Valószínűségszámítás',
      desc: 'Kockadobás és Galton-deszka: nagy számok törvénye és binomiális eloszlás.',
      realLife: 'Időjárás-előrejelzés, biztosítási matematika, orvosi tesztek és társasjátékok.',
      misconception: {
        myth: 'Öt hatos után a következő dobás „kisebb eséllyel” lesz hatos.',
        truth: 'A kockának nincs emlékezete: minden dobás továbbra is független, 1/6 esélyű.',
        preset: { act: ['mDice'] }
      },
      predict: {
        q: 'Két kocka összegénél melyik eredmény a leggyakoribb?',
        options: ['2 vagy 12', '7', 'Mindegyik egyformán'],
        answer: 1,
        explain: 'A 7-et 6-féleképpen dobhatjuk ki (1+6, 2+5, 3+4, 4+3, 5+2, 6+1).',
        setup: { act: ['mDice'], set: { sK: 2 } }
      },
      challenges: [
        ch('1. Alap: Dobj legalább 500-szor kockával!', { active: 'mDice', readouts: { oN: { min: 500 } } }),
        ch('2. Közép: Válts Galton-deszkára!', { active: 'mGalton' }),
        ch('3. Haladó: Indíts ≥ 200 golyót a Galton-deszkán!', { active: 'mGalton', readouts: { oN: { min: 200 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze az 10 és az 500 dobás utáni oszlopdiagramot.',
        questions: ['Miért alakul ki haranggörbe a Galton-deszkán? — Sok független 50–50% jobbra/balra döntés összegződik.']
      }
    },
    {
      file: 'demos/mat-masodfoku.html', cat: 'math', topic: 'Algebra', level: 'közép', grades: [9, 10], gradeLabel: '9–10. oszt.',
      title: 'Másodfokú egyenlet és D',
      desc: 'Parabola, diszkrimináns (D), valós gyökök, csúcspont és Viète-formulák.',
      realLife: 'Dobott labda röppályája, autó fényszórójának parabolatükre és hídívek.',
      misconception: {
        myth: 'Ha D < 0, akkor a parabola eltűnik a koordináta-rendszerből.',
        truth: 'A parabola ott van — csak nem metszi az x tengelyt.',
        preset: { act: ['preZero'] }
      },
      predict: {
        q: 'Hány valós gyöke van, ha a parabola csúcspontja pontosan az x tengelyre esik?',
        options: ['0', '1 (D = 0)', '2'],
        answer: 1,
        explain: 'Ilyenkor a diszkrimináns pontosan 0, a két gyök egybeesik.',
        setup: { act: ['preOne'] }
      },
      challenges: [
        ch('1. Alap: Állíts be pontosan 1 valós gyököt (D = 0)!', { readouts: { oD: { eq: 0, tol: 0.05 } } }),
        ch('2. Közép: Hozz létre olyan esetet, ahol nincs valós gyök (D < 0)!', { readouts: { oCount: { eq: 0, tol: 0.1 } } }),
        ch('3. Haladó: Fordítsd lefelé a parabolát 2 valós gyökkel (a < 0)!', { sliders: { sA: { max: -0.5 } }, readouts: { oCount: { eq: 2, tol: 0.1 } } })
      ],
      teacher: {
        plan: 'Húzd a c csúszkát fel-le és számoljátok hangosan a metszéspontok számát.',
        questions: ['Mit ad meg a Viète-formula gyökszorzatként? — c / a.']
      }
    },
    {
      file: 'demos/mat-sikgeometria.html', cat: 'math', topic: 'Síkgeometria', level: 'közép', grades: [8, 9, 10], gradeLabel: '8–10. oszt.',
      title: 'Háromszög és Thalesz-tétel',
      desc: 'Húzható csúcsok, nevezetes pontok (S, M, O, I), Euler-egyenes és Thalesz-kör.',
      realLife: 'Épületszerkezetek merevítése, térképészet és asztalos derékszög-ellenőrzés.',
      misconception: {
        myth: 'A háromszög magasságpontja (M) és köré írt kör középpontja (O) mindig a háromszögön belül van.',
        truth: 'Tompaszögű háromszögnél mindkettő a háromszögön kívülre esik!',
        preset: { act: ['preGen'], checked: { tM: true, tO: true } }
      },
      predict: {
        q: 'Milyen szög látszik a kör átmérőjéből a kör kerületének bármely pontján?',
        options: ['45°', '90° (derékszög)', '120°'],
        answer: 1,
        explain: 'Ez Thalesz tétele: a félkörívhez tartozó kerületi szög mindig derékszög.',
        setup: { act: ['preThales'] }
      },
      challenges: [
        ch('1. Alap: Kapcsold be a Thalesz-kört!', { active: 'preThales' }),
        ch('2. Közép: Kapcsold be az Euler-egyenest (S, M, O)!', { checked: { tE: true, tS: true, tM: true, tO: true } }),
        ch('3. Haladó: Hozz létre szabályos háromszöget (S = M = O = I)!', { active: 'preEqui' })
      ],
      teacher: {
        plan: 'Húzd a csúcsot a Thalesz-körön és nézd a szög 90°-os változatlanságát.',
        questions: ['Mely három pont fekszik mindig az Euler-egyenesen? — S, M és O.']
      }
    },

    // --- 3D Geometry & Curiosities ---
    {
      file: 'demos/geo-kup.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [8, 10, 11], gradeLabel: '8–11. oszt.',
      title: 'Kúp és csonkakúp (3D)',
      desc: 'Érintőképernyős 3D forgatás, robbantott ábra, alkotó és 3D palástkiterítés.',
      realLife: 'Tölcsér, fagylalttölcsér, papírpohár (csonkakúp) és útjelző bója.',
      misconception: {
        myth: 'A kúp kiterített palástja egy háromszög.',
        truth: 'Ívelt alapköre miatt a palást egy körcikk (csonkakúpnál körgyűrűcikk)!',
        preset: { act: ['preCone'], set: { slUnfold: 100 } }
      },
      predict: {
        q: 'Ha a kúp sugarát megduplázzuk változatlan magassággal, hányszorosára nő a térfogata?',
        options: ['Kétszeresére', 'Négyszeresére', 'Nyolcszorosára'],
        answer: 1,
        explain: 'V = π·R²·m / 3, tehát R² miatt négyszeresére nő.',
        setup: { act: ['preCone'], set: { slR: 8 } }
      },
      challenges: [
        ch('1. Alap: Válts teljes kúpra és terítsd ki 100%-ra!', { active: 'preCone', sliders: { slUnfold: { min: 95 } } }),
        ch('2. Közép: Kapcsold be a robbantott ábrát csonkakúpon (≥ 50%)!', { active: 'preFrustum', sliders: { slExplode: { min: 50 } } }),
        ch('3. Haladó: Állítsd az alkotót (a) pontosan 10 cm-re (pl. R=6, r=0, m=8)!', { readouts: { oA: { eq: 10, tol: 0.2 } } })
      ],
      teacher: {
        plan: 'Lassan animáld a 3D kiterítést, hogy látsszon, miért lesz körcikk a palástból.',
        questions: ['Honnan kapjuk az alkotó hosszát? — Pitagorasz-tétellel az (R−r) és m befogókból.']
      }
    },
    {
      file: 'demos/geo-henger.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [8, 10], gradeLabel: '8–10. oszt.',
      title: 'Henger (3D)',
      desc: '3D palástkiterítés téglalappá, robbantott ábra és tengelymetszet-átló.',
      realLife: 'Konzervdoboz, üdítősdoboz, vízcső és úthenger.',
      misconception: {
        myth: 'A kiterített hengerpalást szélessége az alaplap sugara (r) vagy átmérője (2r).',
        truth: 'A palást körbeéri az alapkört, ezért a szélessége a kerület: 2πr!',
        preset: { set: { slUnfold: 100 } }
      },
      predict: {
        q: 'Milyen síkidom lesz a henger kiterített palástja?',
        options: ['Körcikk', 'Téglalap', 'Trapéz'],
        answer: 1,
        explain: 'Egy 2πr szélességű és m magasságú téglalap.',
        setup: { set: { slUnfold: 100 } }
      },
      challenges: [
        ch('1. Alap: Terítsd ki a henger palástját 100%-ra!', { sliders: { slUnfold: { min: 95 } } }),
        ch('2. Közép: Kapcsold be az egyenlő oldalú hengert (m = 2r)!', { active: 'preEqui' }),
        ch('3. Haladó: Robbantsd szét a henger részeit (≥ 60%)!', { sliders: { slExplode: { min: 60 } } })
      ],
      teacher: {
        plan: 'Hasonlítsd össze a kerület (2πr) és a magasság (m) arányát kiterítés után.',
        questions: ['Milyen az egyenlő oldalú henger tengelymetszete? — Négyzet.']
      }
    },
    {
      file: 'demos/geo-gula.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [8, 10, 11], gradeLabel: '8–11. oszt.',
      title: 'Gúla és csonkagúla (3D)',
      desc: '3–6 oldalú szabályos gúla és csonkagúla, 3D hálókiterítés és apotéma.',
      realLife: 'Egyiptomi piramisok, sátor és építészeti tetőszerkezetek.',
      misconception: {
        myth: 'A gúla oldallapjának magassága (apotéma) megegyezik a gúla testmagasságával (m).',
        truth: 'Az apotéma ferde, ezért mindig hosszabb, mint a belső merőleges magasság.',
        preset: { act: ['prePyramid'], set: { chkSection: true } }
      },
      predict: {
        q: 'Milyen alakúak a csonkagúla oldallapjai?',
        options: ['Háromszögek', 'Szimmetrikus trapézok', 'Téglalapok'],
        answer: 1,
        explain: 'A fedőlap és az alaplap párhuzamos, ezért minden oldallap egyenlő szárú trapéz.',
        setup: { act: ['preFrustum'], set: { slUnfold: 85 } }
      },
      challenges: [
        ch('1. Alap: Készíts 6 oldalú gúlát!', { active: 'preHex' }),
        ch('2. Közép: Terítsd ki 100%-ra a hálót!', { sliders: { slUnfold: { min: 95 } } }),
        ch('3. Haladó: Robbantsd szét a csonkagúla elemeit!', { active: 'preFrustum', sliders: { slExplode: { min: 45 } } })
      ],
      teacher: {
        plan: 'Mutasd meg a belső derékszögű háromszöget (m, beírt kör sugara, apotéma).',
        questions: ['Hányszorosa a hasáb térfogata az azonos alapú gúláénak? — Háromszorosa.']
      }
    },
    {
      file: 'demos/geo-hasab.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [6, 7, 8], gradeLabel: '6–8. oszt.',
      title: 'Téglatest és kocka (3D)',
      desc: '3D hálókiterítés, robbantott lapok, lapátló és testátló.',
      realLife: 'Dobozgyártás, szoba festése, akvárium térfogata és csomagolástervezés.',
      misconception: {
        myth: 'A kocka testátlója pontosan a lapátló √2-szerese.',
        truth: 'A testátló a·√3 (az élhez viszonyítva), a lapátló pedig a·√2.',
        preset: { act: ['preCube'], set: { chkSection: true } }
      },
      predict: {
        q: 'Egy 3×4×12-es téglatest testátlója mennyi?',
        options: ['12', '13', '19'],
        answer: 1,
        explain: '√(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13.',
        setup: { act: ['preBox'] }
      },
      challenges: [
        ch('1. Alap: Készíts kockát és terítsd ki a hálóját!', { active: 'preCube', sliders: { slUnfold: { min: 95 } } }),
        ch('2. Közép: Kapcsold be a robbantott nézetet!', { sliders: { slExplode: { min: 50 } } }),
        ch('3. Haladó: Mutasd meg a lap- és testátlót!', { checked: { chkSection: true } })
      ],
      teacher: {
        plan: 'Hasonlítsátok össze kézzel a belső két Pitagorasz-háromszöget.',
        questions: ['Hány lapja, éle és csúcsa van a téglatestnek? — 6 lap, 12 él, 8 csúcs.']
      }
    },
    {
      file: 'demos/geo-gomb.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [8, 10, 11], gradeLabel: '8–11. oszt.',
      title: 'Gömb és gömbszelet (3D)',
      desc: 'Szétnyitható gömbszelet, metszőkör (ρ), gömbsüveg és belső sugár-háromszög.',
      realLife: 'Földgömb, focilabda, bolygók és kupolaépítészet.',
      misconception: {
        myth: 'A gömb pontosan, torzítás nélkül kiteríthető síkba.',
        truth: 'A gömb nem kifejthető felület: a cikkelyes (narancshéj) háló csak közelítés — ezért torzítanak a világtérképek!',
        preset: { act: ['preUnfold'], set: { slGores: 12 } }
      },
      predict: {
        q: 'Milyen alakzatot kapunk, ha egy gömböt bármely síkkal elmetszünk?',
        options: ['Mindig kört', 'Ellipszist', 'Négyzetet'],
        answer: 0,
        explain: 'A gömb szimmetriája miatt minden síkmetszet kör.',
        setup: { act: ['preSection'] }
      },
      challenges: [
        ch('1. Alap: Nézd meg a félgömb metszetet!', { active: 'preHemi' }),
        ch('2. Közép: Terítsd ki a gömböt legalább 16 narancshéj-cikkelyre!', { sliders: { slUnfold: { min: 80 }, slGores: { min: 16 } } }),
        ch('3. Haladó: Nyiss ki egy gömbszeletet (chkCap + chkCut)!', { active: 'preCap' })
      ],
      teacher: {
        plan: 'Mutasd meg, hogyan közelíti egyre jobban a cikkelyes felszín a 4R²π értéket.',
        questions: ['Miért nagyobb Grönland a Mercator-térképen a valóságosnál? — A gömb síkba vetítésének torzítása miatt.']
      }
    },
    {
      file: 'demos/geo-paralelepipedon.html', cat: 'geo', topic: 'Térgeometria', level: 'közép', grades: [10, 11], gradeLabel: '10–11. oszt.',
      title: 'Paralelepipedon (3D)',
      desc: 'Elferdített hasáb, Cavalieri-elv, alap- és dőlésszög, élvektorok és testátló.',
      realLife: 'Kristályrácsok (pl. kalcit), ferde kártyapakli és modern épületek.',
      misconception: {
        myth: 'Ha eldöntünk egy kártyapaklit ferdére, a térfogata is megváltozik.',
        truth: 'A Cavalieri-elv szerint azonos alapterület és magasság mellett a térfogat változatlan marad!',
        preset: { act: ['preSheared'] }
      },
      predict: {
        q: 'Ha a paralelepipedont függőlegesből 30°-kal elferdítjük változatlan magassággal, mi történik a térfogattal?',
        options: ['Csökken', 'Nem változik', 'Nő'],
        answer: 1,
        explain: 'V = Tₐ · m: amíg m nem változik, a térfogat pontosan ugyanannyi.',
        setup: { act: ['preSheared'] }
      },
      challenges: [
        ch('1. Alap: Hasonlítsd össze a téglatestet és a ferde hasábot!', { active: 'preSheared' }),
        ch('2. Közép: Kapcsold be az élvektorokat!', { checked: { chkVectors: true } }),
        ch('3. Haladó: Próbáld ki a romboéderes formát!', { active: 'preRhomb' })
      ],
      teacher: {
        plan: 'Futtasd a dőlés-animációt miközben a diákok a V értékét figyelik.',
        questions: ['Hol látunk paralelepipedont a természetben? — Kalcitkristályok hasadásakor.']
      }
    },
    {
      file: 'demos/geo-gomboc.html', cat: 'geo', topic: 'Érdekesség', level: 'közép', grades: [8, 9, 10, 11], gradeLabel: '8–11. oszt.',
      title: 'Gömböc (3D · Érdekesség)',
      desc: 'Magyar felfedezés: 1 stabil (S) és 1 instabil (U) egyensúlyi pontú test, amely mindig talpra áll.',
      realLife: 'Domokos Gábor és Várkonyi Péter magyar találmánya; a csillagteknős páncélja is erre hasonlít.',
      misconception: {
        myth: 'A Gömböc aljában egy rejtett ólomsúly van, mint a keljfeljancsiban.',
        truth: 'Teljesen homogén anyagból készült — kizárólag a geometriája állítja mindig talpra!',
        preset: { act: ['preGlass'] }
      },
      predict: {
        q: 'Hány stabil és hány instabil egyensúlyi pontja van a Gömböcnek?',
        options: ['2 stabil, 2 instabil', '1 stabil, 1 instabil', 'Végtelen sok'],
        answer: 1,
        explain: 'Ez a legkevesebb lehetséges egyensúlyi pont egy homogén konvex testnél.',
        setup: { act: ['preTip'] }
      },
      challenges: [
        ch('1. Alap: Döntsd az instabil U pontra!', { active: 'preUnstable' }),
        ch('2. Közép: Kapcsold be az üveg nézetet a tömegközéppontért!', { active: 'preGlass' }),
        ch('3. Haladó: Indítsd el a talpra állás animációt!', { active: 'preTip' })
      ],
      teacher: {
        plan: 'Büszkén említsd meg a két magyar kutatót (BME).',
        questions: ['Hogyan segít a teknősnek ez a forma? — Könnyebben visszafordul a hátáról.']
      }
    },
    {
      file: 'demos/geo-mobius.html', cat: 'geo', topic: 'Topológia', level: 'közép', grades: [7, 8, 9, 10], gradeLabel: '7–10. oszt.',
      title: 'Möbius-szalag (3D)',
      desc: 'Egyoldalú felület, hangya-bejárás, félcsavarások és középen elvágott szalag.',
      realLife: 'Végtelenített futószalagok (egyenletesebben kopnak) és az újrahasznosítás jelképe.',
      misconception: {
        myth: 'Ha hosszában kettévágjuk a Möbius-szalagot, két külön karikát kapunk.',
        truth: 'Meglepetés: egyetlen, kétszer hosszabb, kétszeresen csavart karikát kapunk!',
        preset: { act: ['preCut'] }
      },
      predict: {
        q: 'Hány oldala van egy 1 félcsavarásos Möbius-szalagnak?',
        options: ['1', '2', '3'],
        answer: 0,
        explain: 'Ha egy hangya elindul rajta, anélkül bejárja az egészet, hogy átlépné a szélét.',
        setup: { act: ['preMobius'] }
      },
      challenges: [
        ch('1. Alap: Indíts hangya-bejárást a Möbius-szalagon!', { active: 'preMobius', readouts: { oSides: { eq: 1, tol: 0.1 } } }),
        ch('2. Közép: Hasonlítsd össze a sima hengerrel (k = 0)!', { active: 'preCyl' }),
        ch('3. Haladó: Próbáld ki a középen elvágás kísérletet!', { active: 'preCut' })
      ],
      teacher: {
        plan: 'Vágjatok ki egy papírcsíkot órán is — felejthetetlen kísérlet.',
        questions: ['Miért jó a Möbius alakú futószalag? — Mindkét „fele” egyszerre kopik, kétszer tovább bírja.']
      }
    },
    {
      file: 'demos/geo-torusz.html', cat: 'geo', topic: 'Forgástest', level: 'közép', grades: [10, 11], gradeLabel: '10–11. oszt.',
      title: 'Tórusz (3D)',
      desc: 'Nyitható keresztmetszet, Pappus–Guldin-tételek, felszín és térfogat.',
      realLife: 'Fánk, úszógumi, biciklibelső és fúziós reaktorok (tokamak).',
      misconception: {
        myth: 'A tórusznak mindig van lyuka a közepén.',
        truth: 'Ha R = r, a lyuk eltűnik (szarutórusz), és ha R < r, önmagába hatol.',
        preset: { act: ['preHorn'] }
      },
      predict: {
        q: 'Milyen a tórusz térfogata Pappus–Guldin tétele alapján?',
        options: ['πr² · 2πR', '4/3 πR³', '2πr · R'],
        answer: 0,
        explain: 'A keresztmetszet területe (πr²) szorozva a középpontja által megtett kör kerületével (2πR).',
        setup: { act: ['preHalf'] }
      },
      challenges: [
        ch('1. Alap: Nyisd félbe a tóruszt (metszet)!', { active: 'preHalf' }),
        ch('2. Közép: Próbáld ki a szarutóruszt (R = r)!', { active: 'preHorn' }),
        ch('3. Haladó: Nézd meg a tokamak arányú fúziós gyűrűt!', { active: 'preTokamak' })
      ],
      teacher: {
        plan: 'Nyisd szét a metszetet, hogy látsszon a forgó kör keresztmetszet.',
        questions: ['Miért tórusz alakú egy fúziós reaktor (tokamak)? — A zárt mágneses tér gyűrűben tartja a plazmát.']
      }
    }
  ];

  global.FIZIKA_DEMOS = DEMOS;
  global.FIZIKA_GLOSSARY = GLOSSARY;
  if (typeof module !== 'undefined' && module.exports) module.exports = { DEMOS, GLOSSARY };
})(typeof window !== 'undefined' ? window : globalThis);
