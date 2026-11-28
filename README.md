# 🎭 Carnaval Bros — Carnával del Sambódromo

Platformer arcade 2D estilo Mario Bros ambientado en el **Sambódromo de Río de Janeiro**. Un robo rompe el carnaval: elegí un héroe, enfrentá a sus 3 rivales y a la Alegoría Mayor, y conquistá el **Campeonato del Carnaval** en el nivel 10.

## Cómo jugar

Abrí `index.html` en cualquier navegador moderno (doble clic, sin servidor ni build). En dispositivos táctiles aparecen los botones solos. En Vercel, el juego se sirve directo en la raíz del dominio.

## Controles

| Tecla | Acción |
|---|---|
| `A` / `D` o flechas | moverse |
| `ESPACIO` | saltar (doble salto con Águila y Colibrí) |
| `X` / `J` / `K` | disparar el Tambor Mágico |
| `P` / `ESC` | pausa (incluye sonido ON/OFF) |
| `R` | reiniciar desde Game Over o Victoria |

**En celular** aparecen botones táctiles: `◄ ►` para moverse, `SALTO`, `TAMBOR` y `PAUSA`. En Game Over o Victoria, **tocá la pantalla para reiniciar** (no hace falta la tecla R).

## Personajes

Cada héroe tiene su paleta de colores de escola:

| Héroe | Paleta | Rol |
|---|---|---|
| 🐢 Tortuga | rojo + blanco | tanque: 4 vidas, marcha lenta y estable |
| 🦅 Águila | verde + blanco | doble salto y planeo |
| 🦁 León | rojo + azul + blanco | máxima velocidad y súper salto |
| 🐦 Colibrí | turquesa + rosado | agilidad y control aéreo |

Al elegir héroe, **los otros 3 se convierten en sus villanos** (jefes de los niveles 3, 6 y 9) y cada héroe tiene su **Alegoría Mayor** como jefe final.

## El camino

- **10 tramos del Sambódromo** (Gran Vía → Beija-Flor → Marea Dorada → … → Gran Desfile).
- **Misiones de Ritmo** en los niveles 2, 5 y 8 con premio (vida, Tambor Mágico, invencibilidad).
- **Obstáculos:** carros alegóricos (plataformas móviles), pasistas, baianas con sombrilla, bateros, caretas y **Los Mayores** (versiones envejecidas del propio héroe, con bastón).
- **Nivel 7:** el Consejo de los Mayores.
- **Nivel 10:** la Alegoría Mayor + pantalla de campeonato con Puntos de Desfile y medalla.

## Repo

| Archivo | Qué contiene |
|---|---|
| `index.html` | el juego completo (HTML + CSS + JS en un solo archivo) |
| `GUION_DEL_JUEGO.md` | guion y diseño: specs, elenco, niveles, tareas y log de cambios |

## Stack

Vanilla JavaScript + Canvas 2D, audio sintetizado con WebAudio (efectos y loop de samba), sin dependencias ni proceso de build.
