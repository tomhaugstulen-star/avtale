# Testplan – Avtale Privat

## Før testing

- Hent `feature/privat-planlegger`.
- Kjør `npm ci`, `npm run typecheck`, `npm test` og `npm run release:check`.
- Koble varianten til et nytt EAS-prosjekt og bygg med `eas build --profile development --platform ios`.
- Noter iPhone-modell, iOS-versjon, build og commit.

## 1. Separasjon

- Begge appene kan være installert samtidig.
- Avtale Privat har kun Privat-kortet, og innstillinger har ingen PC-tilkobling.
- Den opprinnelige appen har fortsatt sine opprinnelige kalendere og data.
- Avtale Privat starter med egne, tomme data.
- Ingen ekstra kalender, autentiseringsdialog eller importerte avtaler er tilgjengelige.

## 2. Kalender

- Riktig hilsen, måned og dagens dato vises.
- Forrige og neste måned fungerer over årsskiftet.
- Datoer med avtaler viser prikk.
- Valgt dato åpner korrekt dagsliste; rekkefølge og rulling fungerer.
- Dagens avtaler og Alle avtaler fungerer; årslisten viser riktig år.
- Tilbakeknapper og innstillinger fungerer.

## 3. Avtaler

- Opprett, rediger og slett avtaler.
- Tom tittel kan ikke lagres; dato, tidsvelger og skriveforslag fungerer.
- Raske trykk lager ikke dobbeltregistreringer.
- Endringer vises i dagsliste og årsoversikt.
- Sletting ber om bekreftelse og avbryter varselet.
- Norske bokstaver, lange titler og stor systemtekst testes.

## 4. Varslinger og haptikk

- Alle varslingstidene kan velges.
- Valget Av avbryter eksisterende planlagte varsler.
- Endret varslingstid planlegger egne avtaler på nytt.
- Testvarsel følger lydinnstillingen.
- Varsler testes på låst telefon, i forgrunnen og i bakgrunnen.
- Haptikk kan slås av og på og lagres.

## 5. Lokal lagring

- Avtaler og innstillinger beholdes etter full lukking og omstart.
- Ugyldige lagringsdata håndteres uten å vise feil kalenderdata.
- Avinstallering av den nye appen påvirker ikke den opprinnelige appen.

## Feilrapport

Oppgi iOS, modell, build/commit, steg, forventet resultat, faktisk resultat og eventuelt skjermbilde. Merk særlig datatap, krasj eller feil i avtaler/varslinger.
