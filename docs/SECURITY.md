# Sikkerhet – Avtale Privat

- Separat bundle ID og URL-skjema isolerer denne varianten fra den opprinnelige appen.
- Lokale avtaler valideres før bruk. Bare poster merket `private` godtas.
- Kalenderdata ligger i AsyncStorage i appens iOS-sandbox; de har ikke separat applikasjonskryptering.
- Appen bruker ikke egen autentisering. Tilgang til og varsler på telefonen styres av iOS.
- Den opprinnelige appens data, identitet og EAS-prosjekt skal ikke berøres.

Ved senere integrasjon må autentisering, datatilgang, samtykke og synkronisering vurderes på nytt.
