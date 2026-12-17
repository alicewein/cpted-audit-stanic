# CPTED audit železničních stanic

Webová aplikace pro terénní audit železničních stanic podle principů **CPTED** (Crime Prevention Through Environmental Design). Vznikla pro empirickou část diplomové práce *Implementace environmentální kriminologie v prevenci kriminality: Vliv urbanismu na kriminogenní lokality*. Hodnotí stanice Beroun, Hořovice a Zdice na trati 170, další stanice lze doplnit.

**Spuštění:** otevřete `index.html` v prohlížeči, nebo zapněte GitHub Pages (Settings → Pages → Branch `main`, složka `/root`). Aplikace funguje i offline, například na mobilu přímo na nástupišti.

## Co umí

- **Audit:** 41 kritérií v šesti principech CPTED a doplňkový modul *Design produktů a mobiliáře* (8 kritérií: lavičky, úchyty na tašky, stojany na kola, automaty, koše, přístřešky, ochrana zařízení, vyváženost designu), škála 0–3 + N/A, poznámka a číslo fotografie u každého kritéria. Tři kritéria osvětlení se hodnotí jen za tmy.
- **Výsledky:** procentní skóre každého principu, vážený celkový CPTED index, radarový graf stanic, porovnání dne a noci a seznam slabých míst s doporučenými opatřeními a odkazy na literaturu.
- **Více auditorů:** hodnocení se slučuje mediánem (volitelně průměrem).
- **Kriminalita:** tabulka počtů přestupků, výtržnictví a ostatních trestných činů za roky 2018–2025 pro porovnání s auditem.
- **Export:** CSV (Excel, SPSS, oddělovač `;`, UTF-8), záloha a import JSON, tisk / PDF výsledků.

Data se ukládají jen v prohlížeči (localStorage), nikam se neodesílají. Před vymazáním prohlížeče nebo změnou zařízení udělejte zálohu do JSON.

## Metodika

| Princip | Váha | Kritéria |
|---|---|---|
| Přirozený dohled | 20 % | S1–S11 |
| Kontrola přístupu a ochrana cílů | 11,4 % | A1–A7 |
| Údržba a image | 20 % | M1–M6 |
| Teritorialita | 11,4 % | T1–T5 |
| Podpora aktivit | 18,1 % | P1–P6 |
| Celkové (holistické) hodnocení | 19 % | H1–H6 |
| Design produktů a mobiliáře (DAC) | samostatně | D1–D8 |

- Struktura principů, váhy, škála 0–3, obchůzka zhruba 20 minut a audit ve dne i v noci vycházejí z Darmawan et al. (2025), kteří navazují na Cozens et al. (2023).
- Slučování více auditorů mediánem a ověření výsledků daty o kriminalitě a průzkumem vnímání vychází z Cozens et al. (2023).
- Kritéria na úrovni stanice (personál, údržba, osvětlení, bezbariérovost) vycházejí z Ceccato et al. (2024) a ze systematického přehledu Sundling a Ceccato (2022). Kritéria pro stanice jako měkké cíle vycházejí z Kubalová a Loveček (2023).
- Modul designu produktů vychází z přístupu Design Against Crime (Ekblom, 2008), z konceptu horkých produktů CRAVED (Clarke, 1999) a z podkapitoly 7.4 monografie *Environmentální kriminologie* (s. 144–145).
- Prvky 2. a 3. generace CPTED (komunita, spolupráce aktérů, inkluzivita) vycházejí z Mihinjac a Saville (2019).

Výpočet: skóre principu = součet bodů ÷ (3 × počet hodnocených kritérií) × 100. Kritéria označená N/A se do výpočtu nezapočítávají. Celkový index je vážený průměr principů.

## Zdroje (APA 7)

Zkrácené odkazy jsou v aplikaci u jednotlivých kritérií. Před citací v práci ověřte údaje (zejména rozsah stran) v originálech. U některých položek nebylo možné všechny údaje dohledat.

## Dotazník pro cestující

Soubor `dotaznik.html` je krátký anonymní dotazník (nejvýš 12 otázek, asi 3 minuty) k pocitu bezpečí na stanicích. Odpovídá metodice diplomové práce: pokrývá výzkumné předpoklady VP1–VP6 a otázky VO3 a VO4 a místa stanice i důvody strachu používá ve stejných kategoriích jako audit.

**Odkazy (po zapnutí GitHub Pages):**

| Použití | Adresa |
|---|---|
| Online, sdílení přes zpravodaje a sociální sítě | `…/dotaznik.html` |
| QR kód na konkrétní stanici (první otázka odpadá) | `…/dotaznik.html?stanice=beroun`, `?stanice=horovice`, `?stanice=zdice` |
| Tablet nebo telefon, který podáváte cestujícím ve stanici | `…/dotaznik.html?tablet` (odpovědi se ukládají v zařízení, po poděkování se dotazník sám vrátí na začátek) |
| Export odpovědí z daného zařízení do CSV | `…/dotaznik.html?export` |

Každý záznam obsahuje datum, hodinu vyplnění (pro rozlišení dne a tmy), kanál (`online`, `qr`, `tablet`) a délku vyplňování v sekundách. Odpovědi na otázky, které respondent kvůli větvení neviděl, zůstávají prázdné.

### Zapnutí sběru odpovědí

Bez nastavení se odpovědi ukládají jen v prohlížeči, ve kterém byl dotazník vyplněn. To stačí pro tablet ve stanici, ne pro online šíření. Pro online sběr:

1. Vytvořte novou Google Tabulku, například „Dotazník stanice“.
2. V tabulce otevřete **Rozšíření → Apps Script**, smažte ukázkový kód a vložte obsah souboru `apps-script/Code.gs`. Uložte.
3. Klikněte na **Nasadit → Nová implementace**, typ **Webová aplikace**. *Spustit jako:* Já. *Kdo má přístup:* Kdokoli. Potvrďte oprávnění.
4. Zkopírujte adresu webové aplikace (končí `/exec`) a vložte ji v `dotaznik.html` do `CONFIG.endpoint`.
5. Vyplňte dotazník jednou na zkoušku a zkontrolujte, že se v tabulce objevil list „Odpovedi“ s novým řádkem.

Pokud se odeslání nepovede (třeba bez signálu na nástupišti), záznam se uloží do fronty v zařízení a odešle se při dalším otevření dotazníku.

### Proč je dotazník postavený takto

| Zásada | Jak je uplatněna |
|---|---|
| Uvést předem délku a účel | Úvodní obrazovka říká, kdo dotazník dělá, k čemu je, že trvá asi 3 minuty a je anonymní. Uvedená délka ovlivňuje, kolik lidí vůbec začne (Galesic & Bosnjak, 2009). |
| Nízká „cena“ odpovědi, zřetelný přínos | Jedna otázka na obrazovku, velká tlačítka, po výběru jedné odpovědi se automaticky pokračuje. Respondent ví, že jeho zkušenost policejní statistiky nezachytí (Dillman et al., 2014). |
| Od snadného k citlivému | Začíná se stanicí a frekvencí, citlivé otázky na zkušenost s trestnou činností jsou až v druhé polovině a výslovně nepovinné, demografie na konci (Dillman et al., 2014). |
| Nic není povinné | Kromě volby stanice lze cokoli přeskočit. Nucené odpovědi zvyšují předčasné ukončení. |
| Větvení | Kdo se nikde nebojí nebo nic nezažil, nevidí doplňující otázky, které by pro něj nedávaly smysl. |
| Osobní oslovení | Název stanice se propisuje do dalších otázek („nádraží v Hořovicích“). |
| Žádné tabulky (matice) na mobilu | Hodnocení za dne a po setmění jsou dvě samostatné obrazovky se škálou 1–5. |
| Ukazatel postupu a povzbuzení | Lišta postupu a krátké „Polovina je za vámi“, „Už jen 3 otázky“. Lišta postupuje rovnoměrně a odpovídá skutečnosti; metaanalýza ukázala, že sama o sobě předčasné ukončení výrazně nesnižuje, proto ji doplňují krátká povzbuzení a hlavně nízký počet otázek (Villar et al., 2013). |
| Poděkování a smysl | Závěr říká, komu výsledky poslouží, nabízí sdílení dalším cestujícím a kontakt na Linku pomoci obětem kriminality 116 006. |

Dillman, D. A., Smyth, J. D., & Christian, L. M. (2014). *Internet, phone, mail, and mixed-mode surveys: The tailored design method* (4. vyd.). Wiley.

Galesic, M., & Bosnjak, M. (2009). Effects of questionnaire length on participation and indicators of response quality in a web survey. *Public Opinion Quarterly, 73*(2), 349–360. https://doi.org/10.1093/poq/nfp031

Villar, A., Callegaro, M., & Yang, Y. (2013). Where am I? A meta-analysis of experiments on the effects of progress indicators for web surveys. *Social Science Computer Review, 31*(6), 744–762. https://doi.org/10.1177/0894439313497468

## Licence

MIT
