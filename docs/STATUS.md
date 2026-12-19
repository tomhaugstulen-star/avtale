# Prosjektstatus – Avtale Privat

## Fase 1

Separat app basert på versjon 1.0.0 av Avtale, fra `feature/local-calendar-sync`.

- Privatkalenderen, dags- og årslister og avtaleskjema er beholdt.
- Varslingstid, varslingslyd, testvarsel og haptikk er beholdt.
- Den andre kalenderen og dens autentisering, PC-synk, ruter, ressurser og avhengigheter er fjernet fra denne branchen.
- Appidentitet og URL-skjema er egne. Det opprinnelige EAS-prosjektet er ikke koblet til denne varianten.

## Verifisering i utviklingsmiljøet

- TypeScript inkludert kontroll for ubrukte variabler og parametere: bestått.
- Tre tester av private lagringsdata: bestått.
- Expo-konfigurasjon og eksport av iOS JavaScript-bundle: bestått.
- 31 kildekode-/testfiler, ingen over 150 linjer; største fil 141 linjer.
- npm audit: 28 rapporterte sårbarheter (10 moderate, 16 høye, 2 kritiske), identisk med utgangspunktet. Avhengighetsoppgraderinger er utenfor denne fasen og må vurderes separat før distribusjon.

## Før testing på enheten

- Opprett et separat EAS-prosjekt.
- Installer en ny development build av Avtale Privat.
- Gjennomfør [testplanen](TESTING.md) på fysisk iPhone.

Den nye appen har tom, separat lokal lagring ved første installasjon. Migrering av avtaler er ikke inkludert.

## Avgrensning

Ingen widget, Supabase, Handlelista-integrasjon eller DOT-integrasjon i denne fasen.
