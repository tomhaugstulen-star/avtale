# Teknisk plan – Avtale Privat

- Expo SDK 58, React Native 0.88, TypeScript og Expo Router.
- `app/`: ruter for start, kalender, dags- og årsliste, ny og redigert avtale samt innstillinger.
- `src/components/`: delte UI-komponenter, inkludert native og web tidsvelgere.
- `src/services/`: lokale avtaler, validering, varsler, innstillinger og haptikk.
- `src/models/Appointment.ts`: eksisterende private avtaleformat med markør `calendarType: 'private'`.
- `src/utils/`: kalender- og datooperasjoner.
- Separat iOS/Android-identitet, URL-skjema og nytt EAS-prosjekt før bygg.

Filgrense: maks 150 linjer etter prosjektets bidragsregel. Genererte låsefiler er unntatt.
