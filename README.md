# Golfchampán

App del torneo Golfchampán en León Golf (scramble por parejas): marcaje cruzado, ranking hoyo a hoyo en directo y firma de tarjetas.

- `index.html`: la app completa, sin dependencias externas.
- `sw.js`: permite recargarla sin cobertura.
- `firestore.rules`: reglas para la base de datos del directo.

El directo usa la base de datos Firestore del proyecto indicado en `FIRE_PROJECT`, dentro de `index.html`.
