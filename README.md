# Avtale Privat

En lokal iPhone-app for raske private avtaler. Denne varianten inneholder kun Privat og har separat appidentitet.

## Funksjoner

- Månedsvisning med avtaleprikker og rullbar dagsvisning.
- Årsoversikt over avtaler, med ny avtale-knapp.
- Opprette, redigere og slette avtaler.
- Skriveforslag fra standardvalg og tidligere avtaler.
- Valgbar varslingstid og lyd, testvarsel og haptikk.
- Validerte lokale data i AsyncStorage; ingen konto eller server.

## Teknologi

Expo SDK 57, React Native 0.86, TypeScript, Expo Router og Expo Notifications.

## Utvikling

```powershell
git checkout feature/privat-planlegger
git pull origin feature/privat-planlegger
npm ci
npm run typecheck
npm test
```

Denne varianten har iOS bundle ID `no.haugstulen.avtale.privat`, URL-skjema og Expo slug `avtale-privat`.
Opprett og koble til et **nytt** EAS-prosjekt med `eas init` før første development build. Ikke gjenbruk det opprinnelige prosjektet.

```powershell
eas build --profile development --platform ios
npx expo start --dev-client --clear
```

Den nye appen har sin egen lokale datalagring. Eksisterende avtaler i den opprinnelige appen blir ikke flyttet automatisk eller slettet.

## Dokumentasjon

- [Status](docs/STATUS.md)
- [Testplan](docs/TESTING.md)
- [Utgivelsessjekkliste](docs/RELEASE.md)
- [Personvern](docs/PRIVACY_POLICY.md)

Fase 1 omfatter kun skillet mellom appene. Widget, Handlelista og DOT kommer i senere faser.
