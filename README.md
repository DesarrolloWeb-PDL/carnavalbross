# 🎭 Carna-Bros — Carnával del Sambódromo

Platformer arcade 2D estilo Mario Bros ambientado en el **Sambódromo Carlos Adán «Muñeca Da Costa» de Paso de los Libres**.

## Objetivo

La noche del desfile, alguien roba la **Antorcha del Sambódromo** —la llama que enciende las alegorías y da el ritmo a todas las escolas— y sin ella el carnaval se cancela. Elegí un héroe, cruzá los **10 tramos del Sambódromo**, cumplí las misiones de ritmo, derrotá a los **3 rivales** (los otros héroes, ahora maestros de escuelas contrarias) y a la **Alegoría Mayor** de tu historia, y recuperá la Antorcha **conquistando el Campeonato del Carnaval** en el nivel 10. Escenografía inspirada en el Sambódromo Municipal Carlos Adán «Muñeca Da Costa» de Paso de los Libres.

## Cómo jugar

**Opción 1:** abrí **`index.html`** (la landing) — doble clic, sin servidor ni build — y tocá **JUGAR**. **Opción 2:** tocá **DESCARGAR EL JUEGO** y descargás `juego.html`, el juego completo en un solo archivo que funciona con doble clic en cualquier lado. **No necesita internet**: la fuente, el CSS y todo el código van dentro de los archivos. En dispositivos táctiles aparecen los botones solos.

**Páginas:**

| Página | Qué contiene |
|---|---|
| `index.html` | **Landing de una pantalla**: portada animada con la Reina de la Antorcha + JUGAR / DESCARGAR EL JUEGO / DATOS DEL JUEGO |
| `descripcion.html` | **Descripción del juego**: secciones desplegables con objetivo, escenarios (10 tramos), personajes, enemigos, obstáculos, elementos, villanos y controles |
| `juego.html` | **El juego** completo |

**Instalable (PWA):** si lo servís por HTTPS (por ejemplo en Vercel), el navegador ofrece "Instalar aplicación" y queda en la pantalla de inicio del celular funcionando sin conexión (la PWA abre directo el juego). En Vercel, la landing se sirve en la raíz del dominio.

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

| Héroe | Nombre | Paleta | Rol |
|---|---|---|---|
| 🐢 Tortuga | **Carumba** | rojo + blanco | tanque: 4 vidas, marcha lenta y estable |
| 🦅 Águila | **ZUMBA ZUMBA** | verde + blanco | doble salto y planeo |
| 🦁 León | **El Tradi** | rojo + azul + blanco | máxima velocidad y súper salto |
| 🐦 Colibrí | **Pica-flower** | turquesa + rosado | agilidad y control aéreo |

Cada héroe tiene su nombre propio: **Carumba** (tortuga), **ZUMBA ZUMBA** (águila), **El Tradi** (león) y **Pica-flower** (colibrí). Al elegir uno, los otros 3 se convierten en sus villanos —con sus mismos nombres— y cada héroe tiene su **Alegoría Mayor** como jefe final.

## Elenco, obstáculos y villanos

### Enemigos del tramo

| Enemigo | Descripción |
|---|---|
| Pasista | Persona que vive, organiza o disfruta intensamente la época de carnaval. |
| Confeti Vivo | Objetos arrojados por las hinchadas rivales. |
| El Borrachín | Espuma de la chopería que se derramó y cobró vida: se arrastra por el piso del tramo, es resbaladiza y no perdona los pisotones. |
| Caretta Gigante | Las mascaritas del carnaval: entrañables, pícaras y nostálgicas — el espíritu más puro de la diversión callejera y el anonimato. |
| El Despistado | El que llegó tarde y está perdido. |
| Brasa de Fuegos | Un desperfecto eléctrico, imprevisto del carnaval. |
| Batero | Batuquero NERVIOSO: es quien toca en una batucada o comparsa rival. Lanza tambores desde lejos. |
| El Punga del Corso | El punga del corso: te persigue sin parar. |
| Baiana con Sombrilla | Una de las componentes más sagradas, respetadas y obligatorias de los desfiles; su sombrilla es escudo — por delante no la pegás. |
| Mayor con bastón | **LOS VIEJOS MEADOS:** personas con mentalidades obsoletas y conservadoras que no dan lugar a las nuevas generaciones, creen que son más importantes que las instituciones. Su objetivo no es construir sino destruir para enaltecer su ego — y son fanáticos que no quieren que el carnaval crezca: *"El fanatismo aleja a los conocidos e hiere a los afectos."* |
| Vendedor Ambulante | Dos tipos: el de **camisetas y banderas** de las comparsas (rápido, se mete entre la gente) y el de **lanza nieve** (su lanza es como un rociador de nieve). |

### Obstáculos

- **Carros alegóricos (carrozas):** plataformas decoradas de manera espectacular, el elemento central de los desfiles — acá te sirven de plataforma móvil para cruzar los huecos.
- **Bujías / Serpentinas:** serpentinas de colores que bailan en patrones rítmicos y chispean como bujías recién encendidas. Si te cruzás sin ritmo, te queman — si agarrás el compás, pasan de largo.
- **Batería sincopada:** *"La batería es el auténtico corazón palpitante de una comparsa o escuela de samba"* — tambores que saltan del suelo al ritmo, con patrón fijo que se aprende.

### Elementos

- **Abalorios (gemas, contador `ABL`):** los diamantes para la corona de la reina. Cada uno representa una de las composiciones de la escuela de samba en el desfile: comisión de frente, sambistas, destaques, los infantiles, los carros alegóricos, la batería, baianas y la vieja guardia.
- **Pluma Mágica:** una pluma del desfile que te besa el caparazón: 10 segundos de aleteo — un salto extra en el aire, igual que el colibrí.
- **Tambor Mágico:** el tambor de la batería prestado: cada golpe sale disparado y barre a los enemigos de frente. Solo tuyo para el resto del tramo.
- **Ritmo Brillante:** cuando la samba te entra en el cuerpo: 10 segundos de invencibilidad bailando al compás del surdo. Nadie te toca.
- **Passaporte:** el pase oficial de la comparsa: te habilita para seguir — +1 vida.

### Villanos

- **Los 3 rivales** (jefes de los niveles 3, 6 y 9): los otros héroes que no elegiste, ahora maestros de escuelas contrarias — **con aspecto vil** (aura violeta, cejas fruncidas y ojos rojos) para diferenciarlos de los héroes. *"Como los mejores rivales que uno puede tener — somos rivales, no enemigos."*
- **Los Mayores** (desde el nivel 2): veteranos y ex-campeones de las escolas en versión envejecida del propio héroe, con bastón. En el nivel 7 los enfrentás todos juntos en "El Consejo de los Mayores".
- **Alegoría Mayor** (jefe final, nivel 10): el carro alegórico vivo que robó la Antorcha. Una por héroe:

| Si elegís | Jefe final |
|---|---|
| 🐢 Carumba | La Víbora Alegórica |
| 🦅 ZUMBA ZUMBA | El Galión Fantasma |
| 🦁 El Tradi | El Dragón de Fuego |
| 🐦 Pica-flower | La Araña de Cristal |

## El camino

- **10 tramos del Sambódromo** (Gran Vía → Beija-Flor → Marea Dorada → … → Gran Desfile).
- **Misiones de Ritmo** en los niveles 2, 5 y 8 con premio (vida, Tambor Mágico, invencibilidad).
- **Obstáculos:** carros alegóricos (plataformas móviles), pasistas, baianas con sombrilla, bateros, caretas y **Los Mayores** (versiones envejecidas del propio héroe, con bastón).
- **Nivel 7:** el Consejo de los Mayores.
- **Nivel 10:** la Alegoría Mayor + pantalla de campeonato con Puntos de Desfile y medalla.

## Repo

| Archivo | Qué contiene |
|---|---|
| `index.html` | landing (escenarios, héroes, villanos) |
| `descripcion.html` | descripción del juego (objetivo, elenco, elementos, controles) |
| `juego.html` | el juego completo (HTML + CSS + JS + fuente en un solo archivo) |
| `landing.css` | estilos compartidos de landing y descripción (con la fuente en base64) |
| `sprites/` | 29 PNG exportados del propio código del juego (héroes, mayores, alegorías, enemigos, elementos, carro) |
| `manifest.webmanifest` | manifiesto PWA (nombre, ícono, orientación landscape) |
| `sw.js` | service worker: cachea todo el sitio para jugar sin conexión |
| `icon.png` | ícono 512×512 para instalación en el celular |
| `GUION_DEL_JUEGO.md` | guion y diseño: specs, elenco, niveles, tareas y log de cambios |

## Stack

Vanilla JavaScript + Canvas 2D, audio sintetizado con WebAudio (efectos + **batucada chiptune estilo NES a 140 BPM**: intro con redoble de snare en el canal de ruido, groove de 4 barras con surdo en patrón "un golpe y después dos" (1ª + 2ª), agogo y bajo en pulso, caixa en ruido sincopada, cuíca cada tanto y fill loopable), **sin dependencias ni proceso de build**: las páginas usan el **estilo neo-brutalista de plataforma-ensenanza** (Arial Black, bordes negros, sombras duras) y el juego corre con su fuente `Press Start 2P` incrustada en base64 dentro de `juego.html` — todo 100% offline.
