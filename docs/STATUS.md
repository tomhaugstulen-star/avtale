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
- Expo Doctor: 20/20 kontroller bestått.
- Expo SDK 58.1.4, React Native 0.88.2 og React 19.3.0 etter Expo sin stabile SDK-matrise.
- Generering av iOS-native prosjekt (prebuild uten CocoaPods) og JavaScript-eksport: bestått.
- npm audit: 0 rapporterte sårbarheter i både produksjons- og utviklingsavhengigheter (før: 28 i produksjonskontrollen).

### Midlertidig sikkerhetsrettelse
`@expo/fingerprint` bruker en eldre `minimatch`-versjon. En avgrenset npm-override velger `minimatch@11.0.19` kun for dette byggeverktøyet, i stedet for å nedgradere Expo. iOS-fingerprint (hash og kilder) er identisk før og etter overstyringen. Expo Doctor og native prebuild består. Fjern overstyringen når Expo sin egen avhengighet er oppdatert, og kontroller audit og fingerprint på nytt.

## Før testing på enheten

- Opprett et separat EAS-prosjekt.
- Installer en ny development build av Avtale Privat.
- Gjennomfør [testplanen](TESTING.md) på fysisk iPhone.

Den nye appen har tom, separat lokal lagring ved første installasjon. Migrering av avtaler er ikke inkludert.

## Avgrensning

Ingen widget, Supabase, Handlelista-integrasjon eller DOT-integrasjon i denne fasen.
