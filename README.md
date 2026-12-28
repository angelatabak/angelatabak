# Siña Papiamentu

Een snelle, op leerwetenschap gebaseerde Papiamentu-leerapp voor Nederlandstaligen — één HTML-bestand, geen installatie, werkt offline, voortgang wordt in je browser bewaard.

**Open gewoon `index.html` in een browser** (of zet het op GitHub Pages) en begin met leren.

## Waarom je hiermee snel leert

- **621 meest gebruikte woorden & zinnen** in 36 themadecks, verdeeld over 4 niveaus (Fundeshi → Konstruí → Amplia → Konversá), geordend op bruikbaarheid — overlevingszinnen eerst. Inclusief verbindingswoorden en gespreksuitdrukkingen voor conversatieniveau.
- **6 praktijkdialogen** (o.a. iemand ontmoeten, de markt, de taxi, een feestje) met tik-om-te-luisteren regels, plus een bijpassend flashcard-deck.
- **Lesa — korte leesteksten** op vier niveaus: lees eerst alleen het Papiamentu, tik dan de vertaling aan om te controleren (begrijpbare input is de snelste weg naar vlotheid).
- **Skucha — luisterstukjes**: gesprekjes, een voicemail, weerberichten, een omroepbericht en radionieuws. Eerst luisteren zonder tekst, dan drie vragen, dan pas meelezen.
- **Oefenen op de fiets**: losse zinnen of hele gesprekken en verhalen als één audiospoor dat doorspeelt met je scherm op slot.
- **Shadow-modus**: hoor een zin en zeg hem meteen hardop na — met de echte Papiamentu-stem traint dit je uitspraak en ritme.
- **Niveautest** aan de start: niet helemaal nieuw? Een korte test plaatst je op het juiste niveau in plaats van bij nul.
- **Spaced repetition (SM-2)**: herhalingen komen precies vóórdat je zou vergeten. Onderzoek laat ~85% retentie zien versus ~22% bij stampen.
- **Actief ophalen in gemengde vormen**: flashcards, meerkeuze in beide richtingen, en typen met accent-tolerante typefoutcorrectie.
- **Een spoedcursus grammatica in 5 hoofdstukken** — Papiamentu kent geen vervoegingen en geen geslacht; tijd bestaat uit 4 partikels (`ta`, `a`, `lo`, `tabata`). Je leest de hele grammatica in 10 minuten. Als Nederlander heb je bovendien honderden leenwoorden cadeau (*danki*, *hel*, *kamber*, *skol*…).
- **Streaks en voortgang** zodat je elke dag terugkomt (hét echte geheim van snel leren).
- **Benaderde audio** via de Spaanse stem van je browser (er bestaat nog geen Papiamentu-stem) — aan/uit met de audioknop rechtsboven.

Gebruikt de spelling van Curaçao/Bonaire (*Papiamentu*); het grammaticadeel legt de Arubaanse (*Papiamento*) verschillen uit. Licht & donker thema, geschikt voor je telefoon.

**Als app installeren (telefoon & iPad).** Open de GitHub Pages-versie in je browser en zet hem op je beginscherm — op iPhone/iPad via de deelknop → **"Zet op beginscherm"**, op Android via het menu → **"App installeren"**. Je krijgt een echt app-icoon, de app opent schermvullend (zonder browserbalk) en werkt daarna **offline**: alle lessen en de echte stem worden op je apparaat bewaard. (Alleen de Claude-chat en synchronisatie hebben internet nodig.)

**Meerdere apparaten?** De app kan automatisch synchroniseren tussen telefoon, iPad en laptop via een eigen gratis database — de installatie (± 10 min, geen programmeerwerk) staat stap voor stap in **[SETUP-SYNC.md](SETUP-SYNC.md)**. Daarnaast is er altijd een handmatige back-upcode, onderaan het Home-scherm.

## Echte Papiamentu-stem toevoegen (eenmalig, ±20 min, geen technische kennis nodig)

De app gebruikt standaard een Spaanse reservestem. Zo vervang je die door een **echte Papiamentu AI-stem** (Meta's gratis `mms-tts-pap`-model):

1. **Open het notebook in Google Colab** (gratis, werkt in je browser, alleen een Google-account nodig): ga naar [colab.research.google.com](https://colab.research.google.com) → tabblad **GitHub** → plak de URL van dit repository → klik op `generate_audio.ipynb`.
2. Klik bovenin op **Runtime → Alles uitvoeren** en wacht ongeveer 5 tot 10 minuten (eerder gemaakte audio wordt hergebruikt). Je hoeft niets aan te passen. Aan het einde hoor je een voorbeeldzin en downloadt je browser automatisch één bestand: **`audio-pap.js`**.
3. **Upload dat bestand hier op GitHub**: open dit repository → klik op **Add file → Upload files** → sleep `audio-pap.js` erin → klik **Commit changes**. (Het vervangt het oude bestand. Heet je download `audio-pap (1).js`, hernoem hem dan eerst naar precies `audio-pap.js`.) De app haalt het nieuwe bestand op de achtergrond op; bij de keer erna dat je hem opent, hoor je de nieuwe audio.
4. Klaar! De app gebruikt vanaf nu automatisch de echte stem — je ziet het aan de tooltip van de audioknop: *"echte Papiamentu-stem ✓"*. Werkt het ergens niet, dan valt de app vanzelf terug op de reservestem.

## Papia ku Claude — AI-gesprekspartner

In het **Mas**-tabblad staat "Papia ku Claude": kies een scenario (markt, taxi, feestje…) en oefen een echt gesprek in het Papiamentu, met vertaling en foutcorrectie.

Na een gesprek (in de in-app chat) kun je op **"Vraag Claude om feedback op je Papiamentu"** klikken: je krijgt een lijstje *wat ging goed* en *verbeterpunten* met correcties, en de woorden waar je over struikelde worden automatisch in je herhalingen (Repasá) klaargezet — zo bouwt de app je volgende oefensessie uit je eigen fouten op.

- **Zonder instellen**: de knoppen openen een voorbereid gesprek op claude.ai (gratis account is genoeg).
- **In de app chatten**: maak een API-sleutel op [console.anthropic.com](https://console.anthropic.com/) en plak hem in de app (klapmenu onder de scenario's). De sleutel blijft alleen op jouw apparaat; een antwoord kost ± 1 cent. Werkt in de GitHub Pages-versie en lokaal.

## Aanbevolen routine (±15 min/dag)

1. Lees één grammaticahoofdstuk (alleen de eerste vijf dagen).
2. Werk je herhalingen weg (Repasá-tab).
3. Leer 8 nieuwe kaarten uit het volgende deck van je niveau.
4. Sluit af met een snelle quiz.

In dat tempo heb je alle 621 kaarten in ongeveer twaalf weken gestart — genoeg voor echte gesprekken. Combineer het met de bronnen met echte stemmen in het **Mas**-tabblad (Lora, uTalk, YouTube-lessen) om je oor te trainen. *Bon suerte — bo por!*
