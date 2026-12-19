# Bygg og test – Avtale Privat

1. Hent kun `feature/privat-planlegger`.
2. Kjør `npm ci`, `npm test` og `npm run release:check`.
3. Kontroller at iOS bundle ID er `no.haugstulen.avtale.privat` og Expo slug er `avtale-privat`.
4. Opprett et separat EAS-prosjekt med `eas init`. Ikke gjenbruk eksisterende Avtale-prosjekt eller legitimasjon som er bundet til den opprinnelige appidentiteten.
5. Bygg med `eas build --profile development --platform ios`.
6. Installer ved siden av den eksisterende appen. Gjennomfør hele [testplanen](TESTING.md).

Ingen App Store-innsending inngår i fase 1. Før eventuell distribusjon: kontroller produksjonsprofil, personvern, metadata og gjennomfør full TestFlight-test.
