# Factuur-sjabloon

> Tip: de app in `../app/` maakt facturen automatisch uit je uren. Dit sjabloon is voor als je los een factuur wilt maken.

**[Bedrijfsnaam]**
[Je naam] · [adres] · [e-mail] · [telefoon]

**Factuur aan:** [naam klant] · [adres] · [btw-nummer klant, verplicht bij btw verlegd]

| | |
|---|---|
| Factuurnummer | [2026-001] *(doorlopend, zonder gaten)* |
| Factuurdatum | [..] |
| Leverdatum / periode | [..] |
| Vervaldatum | [factuurdatum + 30 dagen] |

| Omschrijving | Aantal | Prijs | Bedrag |
|---|---|---|---|
| [Werkzaamheden] | [uren] | € [..] | € [..] |
| | | **Subtotaal** | € [..] |
| | | **Btw [21]%** | € [..] |
| | | **Totaal** | **€ [..]** |

Graag betalen vóór [vervaldatum] op [IBAN] t.n.v. [naam], o.v.v. het factuurnummer.

KvK [..] · Btw-id [..]

## Wat moet er verplicht op een factuur?
- Je naam en adres, en die van de klant
- Je btw-id en KvK-nummer
- Factuurdatum en een uniek, doorlopend factuurnummer
- Datum of periode van levering
- Duidelijke omschrijving en hoeveelheid
- Bedrag excl. btw, btw-tarief en btw-bedrag
- Bij btw verlegd: de vermelding "btw verlegd" en het btw-nummer van de klant
- Bij KOR: de vermelding dat je vrijgesteld bent van btw
