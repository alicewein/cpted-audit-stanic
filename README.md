# CPTED audit železničních stanic

Webová aplikace pro terénní audit železničních stanic podle principů **CPTED** (Crime Prevention Through Environmental Design). Vznikla pro empirickou část diplomové práce *Implementace environmentální kriminologie v prevenci kriminality: Vliv urbanismu na kriminogenní lokality*. Hodnotí stanice Beroun, Hořovice a Zdice na trati 170, další stanice lze doplnit.

**Spuštění:** otevřete `index.html` v prohlížeči, nebo zapněte GitHub Pages (Settings → Pages → Branch `main`, složka `/root`). Aplikace funguje i offline, například na mobilu přímo na nástupišti.

## Co umí

- **Audit:** 41 kritérií v šesti principech CPTED a doplňkový modul *Design produktů a mobiliáře* (8 kritérií: lavičky, úchyty na tašky, stojany na kola, automaty, koše, přístřešky, ochrana zařízení, vyváženost designu), škála 0–3 + N/A, poznámka a číslo fotografie u každého kritéria. Tři kritéria osvětlení se hodnotí jen za tmy.
- **Výsledky:** procentní skóre každého principu, celkový CPTED index (prostý průměr šesti principů), radarový graf stanic, porovnání dne a noci a seznam slabých míst s doporučenými opatřeními a odkazy na literaturu.
- **Více auditorů:** hodnocení se slučuje mediánem (volitelně průměrem).
- **Kriminalita:** tabulka počtů přestupků, výtržnictví a ostatních trestných činů za roky 2018–2025 pro porovnání s auditem.
- **Export:** CSV (Excel, SPSS, oddělovač `;`, UTF-8), záloha a import JSON, tisk / PDF výsledků.

Data se ukládají jen v prohlížeči (localStorage), nikam se neodesílají. Před vymazáním prohlížeče nebo změnou zařízení udělejte zálohu do JSON.

## Metodika

| Princip | Index | Kritéria |
|---|---|---|
| Přirozený dohled | ano | S1–S11 |
| Kontrola přístupu a ochrana cílů | ano | A1–A7 |
| Údržba a image | ano | M1–M6 |
| Teritorialita | ano | T1–T5 |
| Podpora aktivit | ano | P1–P6 |
| Celkové (holistické) hodnocení | ano | H1–H6 |
| Design produktů a mobiliáře (DAC) | mimo index | D1–D8 |

- Struktura principů, škála 0–3, obchůzka zhruba 20 minut a audit ve dne i v noci vycházejí z Darmawan et al. (2025), kteří navazují na Cozens et al. (2023).
- Slučování více auditorů mediánem a ověření výsledků daty o kriminalitě a průzkumem vnímání vychází z Cozens et al. (2023).
- Kritéria na úrovni stanice (personál, údržba, osvětlení, bezbariérovost) vycházejí z Ceccato et al. (2024) a ze systematického přehledu Sundling a Ceccato (2022). Kritéria pro stanice jako měkké cíle vycházejí z Kubalová a Loveček (2023).
- Modul designu produktů vychází z přístupu Design Against Crime (Ekblom, 2008), z konceptu horkých produktů CRAVED (Clarke, 1999) a z podkapitoly 7.4 monografie *Environmentální kriminologie* (s. 144–145).
- Prvky 2. a 3. generace CPTED (komunita, spolupráce aktérů, inkluzivita) vycházejí z Mihinjac a Saville (2019).

Výpočet: skóre principu = součet bodů ÷ (3 × počet hodnocených kritérií) × 100. Kritéria označená N/A se do výpočtu nezapočítávají. Celkový index je prostý průměr šesti principů. Design produktů a mobiliáře se vykazuje samostatně.

## Zdroje (APA 7)

Zkrácené odkazy jsou v aplikaci u jednotlivých kritérií. Před citací v práci ověřte údaje (zejména rozsah stran) v originálech. U některých položek nebylo možné všechny údaje dohledat.

## Licence

MIT
