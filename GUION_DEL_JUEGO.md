# GUIÓN DEL JUEGO — "CARNAVAL BROS: CARNÁVAL DEL SAMBÓDROMO"

**Objetivo:** guion narrativo y de diseño completo para transformar la base actual (`index.html`) en un platformer arcade tipo Mario Bros ambientado en el Sambódromo de Río de Janeiro.
**Base:** motor 2D en un solo HTML — 4 héroes con físicas distintas, 9 tipos de enemigo, 10 biomas, niveles procedurales, bloques `?`, crystals, flag final, HUD, audio sintetizado y controles táctiles.
**Runner:** JavaScript vanilla + Canvas, sin dependencias (excepto Tailwind CDN y fuente pixel).
**Estado:** guion aprobado en lo esencial — camino compartido por los 4 héroes confirmado para la primera versión; pendiente aprobación para iniciar implementación.

> **Decisión de diseño:** en esta primera versión los **10 niveles son compartidos** por los 4 héroes (mismo Sambódromo, distintos rivales/villano particular por héroe). Un camino propio por héroe queda como posible segunda versión.

---

## 1. Premisa (pitch)

El **Sambódromo de Río** va a celebrar el **Gran Campeonato del Carnaval**, pero la noche del desfile alguien roba la **Antorcha del Sambódromo**, la llama que enciende las alegorías y da el ritmo a todas las escolas. Sin ella, el carnaval se cancela.

Cada animal candidato pertenece a una escuela de samba distinta. Al elegir héroe, sus 3 compañeros rivales se convierten en **maestros de escolas contrarias** que también quieren la Antorcha, y detrás de ellos hay una **Alegoría Mayor** (un carro alegórico vivo) que es la verdadera villana de cada historia.

El jugador debe cruzar los **10 tramos del Sambódromo** (10 niveles), superar misiones de ritmo, derrotar a los 3 rivales y al villano particular, y **culminar el nivel 10 conquistando el Campeonato del Carnaval**.

---

## 2. Elenco

### 2.1 Héroes jugables (specs actuales del código)

| Héroe | Rol | Specs (del código) |
|---|---|---|
| **TORTUGA** | Tanque / defensa | 4 vidas, velocidad baja, salto bajo, muy estable |
| **ÁGUILA** | Movilidad aérea | Doble salto + planeo (gravedad baja) |
| **LEÓN** | Potencia | Máxima velocidad y súper salto, inercia alta |
| **COLIBRÍ** | Agilidad técnica | Doble salto, control aéreo preciso, fricción baja |

### 2.2 Matriz de villanos por héroe

Al elegir héroe, los otros **3 animales se convierten en rivales villanos** (mini-jefes) y cada héroe tiene **su villano particular** (jefe final del nivel 10).

| Si eliges | Rivales (mini-jefes) | Villano particular — jefe final N10 |
|---|---|---|
| 🐢 Tortuga | Águila, León, Colibrí | **La Vibora Alegórica** — serpiente de carro que se enrosca y aplasta |
| 🦅 Águila | Tortuga, León, Colibrí | **El Galión Fantasmo** — barco volador que bombardea desde el aire |
| 🦁 León | Tortuga, Águila, Colibrí | **El Dragón de Fuego** — alegoría de fuego que escupe llamas |
| 🐦 Colibrí | Tortuga, Águila, León | **La Araña de Cristal** — teje redes de confeti que atrapan |

**Arco narrativo de los rivales:** al derrotar a un rival (niveles 3, 6 y 9) este reconoce tu ritmo y **se une a tu escola**. En el nivel 10 los tres ex-rivales forman tu batería en el desfile final: los villanos se redimen, tono cálido tipo carnaval (nadie muere, todo es desfile).

### 2.3 Los Mayores (enemigo recurrente estrella)

**Son el mismo personaje que el jugador eligió, pero viejos**: mismas especie y colores, con canas, gafas, sombrero, y **bastón para caminar**. Leen como una versión envejecida del propio héroe.

- **Por qué funcionan:** el jugador reconoce su propio sprite envejecido — es el enemigo con más personalidad y el más barato de producir (se reutiliza el arte del héroe con variantes encima).
- **Historia:** son los **veteranos y ex-campeones** de las escolas, el "Consejo de los Mayores". El villano los convenció de que un novato no merece la Antorcha, así que salen a frenarte. Al final del juego se redimen como el resto (se suman al desfile).

| Variante | Comportamiento | Equivalente Mario |
|---|---|---|
| **Mayor con bastón** | Lento, golpe frontal con el bastón (alcance 1 tile), 2 de vida | Koopa lento, pero con más alcance |
| **Mayor salta-vallas** | Se impulsa con el bastón para saltar hacia el jugador | Para-Paratroopa / Saltigrado |
| **El más viejo (mini-jefe)** | 3 de vida, escupe lata de galletas/“¡aw, mis lumbagos!” en ráfagas, patrón lento y predecible | estilo Hammer Bro veterano |

- **Dónde aparece:** de nivel 2 en adelante, en proporción creciente. Encuentro especial en el **nivel 7 (Fábrica de Confete): “El Consejo de los Mayores”** — oleada de 3 ancianos de tu especie cerrando el tramo.
- **Detalle narrativo opcional:** en el nivel 10, los Mayores de tu escuela son los que te entregan la Antorcha si ganás el campeonato.

### 2.4 Villanos menores (los "extras" del desfile)

Pertenecen a la escuela rival de cada nivel. Diseñados sobre los 9 `ENEMY_TYPES` existentes (ver tabla §4).

---

## 3. Escenario: el Sambódromo

- **Formato:** side-scroller horizontal (ya es el formato del motor).
- **Ambiente fijo:** gradas llenas a los lados, serpentina, confeti cayendo, alegorías iluminadas de fondo, baterías sonando.
- Los **10 biomas genéricos actuales se reemplazan por 10 tramos/escolas del Sambódromo:**

| N | Tramo del Sambódromo | Temática | Progresión |
|---|---|---|---|
| 1 | **Gran Vía del Sambódromo** | entrada, gradas, noche de estreno | tutorial, pocos enemigos |
| 2 | **Beija-Flor** | flores, plumas, verdes y azules | +confeti aéreo |
| 3 | **Marea de Copacabana** | playa, mareas, arena | **mini-jefe: Rival 1** |
| 4 | **Barrio de las Máscaras** | caretas, talleres de monstruos | +caretas blindadas |
| 5 | **Praça da Batería** | ensayo de percusión, tambores | **Misión Especial 2** |
| 6 | **Selva Alegórica** | lianas, frutas, amazónica | **mini-jefe: Rival 2** |
| 7 | **Fábrica de Confete** | cintas, papel picado, maquinaria | +cannon (bateros) |
| 8 | **Muelle de los Fuegos** | fuegos artificiales, chispas | **Misión Especial 3** |
| 9 | **Torre de las Nubes** | grúas alegóricas, altura, vacíos | **mini-jefe: Rival 3**, saltos largos |
| 10 | **Desfile Final: La Corona** | arco de campeonato, luces | **Jefe final + Campeonato** |

Los **carros alegóricos** funcionan como las plataformas móviles del juego (plataformas que se mueven) y como estructuras para subir; las **gradas** son el fondo y el borde de nivel.

---

## 4. Enemigos y obstáculos (mapeo motor → carnaval)

| `ENEMY_TYPES` actual | Villano en el Sambódromo | Comportamiento |
|---|---|---|
| WALKER | **Pasista** | camina en patas de baile (ya ondula con `sin()`) |
| FLYER | **Confeti Vivo** | papel picado planeando |
| SLIME | **Baba de Cerveja** | baba verde de la chopería |
| ARMORED | **Caretta Gigante** | careta blindada, 2 de vida (escudo frontal) |
| JUMPER | **Saltigrado** | bailarín que salta en compás |
| FIRE_GHOST | **Brasa de Fuegos** | chispa errática |
| CANNON | **Batero** | lanza tambores (proyectil) |
| CHASER_BAT | **Ladrón de Serpentinas** | persigue al jugador |
| SHIELD_CRAB | **Baiana con Sombrilla** | escudo = sombrilla (por delante no la pegas) |
| *(nuevo)* `ELDER` | **Mayor con bastón** | versión envejecida del héroe elegido: camina lento, golpe de bastón con alcance frontal extra (ver §2.3) |

**Obstáculos nuevos (diseñar en código):**
- **Carros alegóricos:** plataformas móviles horizontales/verticales (hoy el motor NO tiene plataformas móviles → feature nueva).
- **Bujías/serpentinas:** pellets de daño ambiental en patrones rítmicos.
- **Batería sincopada:** tambores que saltan del suelo al ritmo (patrón fijo, se aprende).

---

## 5. Ingeniería inversa de Mario Bros

| Mario Bros | Carnaval Bros: Carnával del Sambódromo | ¿Existe hoy? |
|---|---|---|
| Moneda / `?` block | **Abalorio** (cuenta de carnaval) / **Caja de Regalo** | ✅ crystals + bloques `?` |
| Hongo (crecer) | **Pluma Mágica** (salto doble temporal / +1 vida) | 🔶 crear potenciador |
| Flor de fuego | **Tambor Mágico** (proyectil) | 🔶 proyectil del jugador a crear (la lógica de proyectiles ya existe) |
| Estrella invencibilidad | **Ritmo Brillante** (invencible + música samba) | 🔶 crear |
| 1-Up | **Passaporte Extra** | 🔶 crear |
| Bandera fin de nivel | **Antorcha de la Escuela** | ✅ flag |
| Castillo / tubo warp | **Carro Alegórico / Túnel del Desfile** | 🔶 opcional |
| Goomba / Koopa | Pasista / Baiana con sombrilla | ✅ (retema de WALKER / SHIELD_CRAB) |
| Bowser (jefe final) | Alegoría Mayor particular + 3 rivales | 🔶 sistema de jefes nuevo |
| Puntaje final por tiempo/vidas | **Puntos de Desfile** en el campeonato | 🔶 crear |

---

## 6. Misiones y premios

**Concepto:** cada cierto tiempo el avance se pausa con una **Misión de Ritmo**. Cumplirla da un premio que habilita/ facilita seguir; fallarla solo cuesta el premio (el nivel se puede reintentar).

- **Dónde ocurren:** niveles **2, 5 y 8** (una cada ~3 niveles), siempre **antes de un mini-jefe**.
- **Formato:** banner corto al entrar ("¡MISIÓN RITMO!"), objetivo visible en HUD, límite de tiempo.

| # | Nivel | Misión | Premio |
|---|---|---|---|
| 1 | 2 | **"¡20 abalorios antes que suene el tambor!"** — colecta con límite de tiempo | **Passaporte Extra** (1 vida) |
| 2 | 5 | **"Sube al carro alegórico en marcha"** — alcanzar la cima de un carro móvil | **Tambor Mágico** (proyectil) |
| 3 | 8 | **"Rescata a la pasista"** — llegar a la prisionera y volver | **Ritmo Brillante** (invencibilidad breve, casi obligatorio para el jefe del 9) |

Las misiones dan "la oportunidad de seguir adelante" tal como pediste: sin el premio el nivel es más duro, pero no imposible.

---

## 7. Progresión de jefes

- **Nivel 3 → Jefe: Rival 1** (el primero de los 3 no elegidos).
- **Nivel 6 → Jefe: Rival 2.**
- **Nivel 9 → Jefe: Rival 3.**
- **Nivel 10 → Jefe final: la Alegoría Mayor particular** del héroe elegido.
- Patrón tipo Bowser: 3 fases (carga → patrón de proyectiles → patrón de saltos), debilidad = stomp sobre la cabeza tras un patrón telegrafiado (misma regla de golpe que ya usa el motor).

---

## 8. Nivel 10: El Campeonato del Carnaval

1. Intro corta: los 3 ex-rivales forman tu batería.
2. Combate final contra la Alegoría Mayor.
3. **Pantalla de campeonato** con puntuación estilo Mario:
   `Abalorios × 100 + vidas restantes × 1000 + tiempo restante × 50 = PUNTOS DE DESFILE`.
4. Ranking de las 10 escolas + confeti final. Rejugar con otro héroe = otra historia (otro villano particular).

---

## 9. Tono, HUD y sonido

- **Tono:** fiesta, colorido, sin violencia real (los villanos "se unen al desfile").
- **Controles:** `A/D` o flechas para moverse · `ESPACIO` salta (doble con águila/colibrí o con Pluma) · `X`/`J` dispara el **Tambor Mágico** · `P`/`ESC` pausa · `R` reinicia desde Game Over/Victoria.
- **HUD:** `ABL.` (abalorios) · vidas (íconos del héroe) · `N3 · Escuela Marea` · tiempo.
- **Sonido (ya hay sintetizador WebAudio):** agregar patrón samba básico (surdo/agogô) para `Ritmo Brillante` y fanfarria de campeonato (extender `playWin`).
- **Textos:** en español, fuente pixel `Press Start 2P` ya cargada.

---

## 10. Alcance pedido (verbatim)

> "quiero hacer un video juego arcado parecido al mario bross ... esos 4 personajes , el aguila - tortuga - leon - colibrí, sean como el mario (heroe), y una vez elejido alguno de ellos, los otros 3 se convierten en sus villanos, ademas de otros villanos particulares de cada personaje, que tenga como escenario principal un sambodromo como el de rio de janeiro, y tenga obstaculos como los carros alegoritos y los pasistas de las escolas de samba, que cada, tanto tiempo tenga que cumplir alguna mision para conseguir algun premio que le de la oportunidad de seguir adelante en el juego, hasta culminar el mismo luego del 10 nivel que seria conseguir el campeonato del carnaval. podemos crear algo asi? bucando y haciendo ingenieria inversa del mismo juego mario bross"

## Specs

- **S1** 4 héroes jugables (águila, tortuga, león, colibrí), rol de héroe tipo Mario, specs de física ya existentes.
- **S2** Al elegir héroe, los otros 3 animales pasan a ser sus villanos (rivales/jefes de nivel 3, 6, 9).
- **S3** Cada héroe tiene además villanos particulares propios (Alegoría Mayor = jefe final).
- **S4** Escenario principal: Sambódromo de Río de Janeiro (10 tramos = 10 niveles).
- **S5** Obstáculos: carros alegóricos y pasistas de las escolas de samba.
- **S6** Cada cierto tiempo hay que cumplir una misión para conseguir un premio que permita seguir adelante.
- **S7** El juego culmina en el nivel 10 con el Campeonato del Carnaval.
- **S8** Mecánicas derivadas de ingeniería inversa de Mario Bros (monedas, power-ups, bloques, jefes, puntuación final).
- **S9** Enemigos recurrentes que son el héroe elegido en versión vieja (canas, gafas, bastón), con 3 variantes y encuentro especial "El Consejo de los Mayores" en el nivel 7.

## Tareas (fases de implementación)

| ID | Fase | Spec | Estado |
|---|---|---|---|
| T1 | Retema: biomas → 10 tramos del Sambódromo, HUD y textos de carnaval | S4 | ✅ commit: pendiente (verificada con `node --check`, sin commits aún) |
| T2 | Enemigos retomados: Pasista, Baiana con Sombrilla, Batero, Caretta | S5 | ✅ verificada con `node --check` (sin commits aún) |
| T3 | Carros alegóricos = plataformas móviles (feature nueva en el motor) | S5 | ✅ `node --check` + test de generador (50 corridas, 157 carros, TEST OK) |
| T4 | Sistema de jefes (3 rivales + Alegoría Mayor particular) | S2, S3 | ✅ `node --check` + test de integración headless (TEST OK) |
| T5 | Misiones de Ritmo (niveles 2, 5, 8) + banner y temporizador | S6 | ✅ `node --check` + integración ×3 corridas (TEST OK) |
| T6 | Potenciadores (Pluma, Tambor, Ritmo Brillante, Passaporte) | S8 | ✅ `node --check` + suite 10/10 |
| T7 | Nivel 10: Campeonato + pantalla de puntuación final | S7 | ✅ `node --check` + suite 10/10 |
| T8 | Sonido samba + fanfarria de campeonato | S1 | ✅ `node --check` + suite 10/10 |
| T9 | Enemigo "Mayor": sprite envejecido del héroe + 3 variantes + Consejo de los Mayores (N7) | S9 | ✅ `node --check` + suite 10/10 |
| T10 | Escudo de la Baiana: el contacto frontal rebota sin daño; atrás o estompe = daño/kill | S5 | ✅ verificada con `node --check` |
| T11 | Escenario: tribunas con público en parallax + torres de iluminación | S4 | ✅ `node --check` + suite 10/10 |
| T12 | Música de fondo: loop de samba (surdo, caixa, agogo, tamborim) | S1 | ✅ `node --check` + suite 10/10 |

## Log

- **L1** (2026-11-27) Petición original verbatim en "Alcance pedido" — guion de juego arcade tipo Mario Bros con 4 héroes animales, rivales villanos, Sambódromo de Río, misiones con premios y campeonato en el nivel 10.
- **L2** (2026-11-27) > "otros enemigos que pueden aparecen son los mismo personaje que se eleji pero mas viejos, con bastones para caminar, con aspecto de viejos. eso me interesaria bastante" — agregado el elenco "Los Mayores" (§2.3), tipo `ELDER` (§4), spec S9 y tarea T9.
- **L3** (2026-11-27) > "si, en esta primera version la hacemos asi con el mismo camino compartido" — decisión: 10 niveles compartidos por los 4 héroes en la v1; villanos y jefe final varían por héroe.
- **L4** (2026-11-27) > "por el momento hagamos eso si" — aprobación de T1. Ejecutada: `BIOMES` → 10 tramos del Sambódromo (Gran Via, Beija-Flor, Marea Dorada, Las Mascaras, Praca Bateria, Selva Alegorica, Confete Central, Muelle Fuegos, Torre Nubes, Gran Desfile); HUD en español (HÉROE / NIV / PUNTOS / ABL / VIDAS / PAUSA); menú pausa, overlays (¡TRAMO COMPLETADO!, SE ACABÓ EL DESFILE, ¡CAMPEÓN DEL CARNAVAL!), pantalla de selección con subtítulo "CARNÁVAL DEL SAMBÓDROMO", botones táctiles PAUSA/SALTO, typo COMEMZAR→COMENZAR. Verificación: `node --check` OK.
- **L5** (2026-11-27) Aprobado T2 ("wsi"). Ejecutado: renombres internos `WALKER→PASISTA`, `ARMORED→CARETTA`, `CANNON→BATERO`, `SHIELD_CRAB→BAIANA` (23 usos) + rediseño de los 4 sprites (pasista de rayas de carnaval con vincha y pluma; careta gigante con cuernos dorados, lengua y grieta cuando pierde vida; batero con tambor y palo que marca el compás; baiana de renda blanca con rodete, flor y sombrilla-roja con borde dorado como escudo) + proyectil redibujado como tambor con origen alineado al tambor del batero. Verificación: `node --check` OK, 0 IDs viejos, 9 tipos coherentes.
  **Hallazgo:** el escudo de la Baiana no protege: el `frontHit` solo cambia el empujón y el contacto sin estompe resta vida de todos modos (queda como T10 pendiente de decisión).- **L10** (2026-11-27) > "si, metele hasta terminar el t9" — aprobación de T6+T7+T8+T9 en bloque. **T6 Potenciadores:** las cajas `?` ahora sueltan un potenciador (`spawnPowerup` con pool pluma/tambor/ritmo/passaporte, +passaporte si tenés ≤2 vidas). Efectos: **Pluma Mágica** = 1 salto aéreo extra por 10s (`plumaFrames`+`plumaUsed`); **Tambor Mágico** = `hasTambor` permanente del run, tecla `X`/`J`/`K` dispara proyectiles con dueño `owner:'player'` (matan enemigos, no al jefe; los proyectiles enemigos siguen dañando); **Ritmo Brillante** = invencibilidad 10s + samba; **Passaporte** = +1 vida. Estado en `this` para que **persista entre tramos** y se reinicie al elegir héroe. HUD con barra de badges (`TAMBOR · PLUMA 7s · RITMO 3s`). **T7 Campeonato:** pantalla propia `drawChampionship()` con Puntos de Desfile (`abalorios×100 + vidas×1000 + puntos de juego`), medalla ORO/PLATA/BRONCE y "PULSA R PARA REVIVIR EL DESFILE". **T8 Sonido:** `playSambaBeat()` (surdo/agogo alternado durante Ritmo Brillante) y `playChampion()` (fanfarria de 8 notas) que reemplaza a `playWin` en la victoria. **T9 Mayores:** tipo `MAYOR` (cell 16, hp 2, velocidad ×0.6, 40×40), `charId` = especie del héroe elegido, `Graphics.drawElder` dibuja el sprite del héroe con canas, gafas y bastón; desde N2 en la pool aleatoria y **"Consejo de los Mayores"** en N7 (3 ancianos en las columnas cols-7/-4/-2 cerrando el tramo). Premio de la misión N5 cambiado de Passaporte a **Tambor Mágico** (ahora existe el objeto, coincide con el guion §6).
- **L11** (2026-11-27) Defectos encontrados y corregidos con el test durante T6–T9: (1) **montaje no adhesivo en carros verticales** — cuando el carro baja más rápido que el jugador en un frame se perdía el montaje y la geometría estática lo enganchaba fuera (jugador clavado en una plataforma flotante de la fila 7); fix: `wasRiding` capturado antes del reset + condición `sticky` (mientras siga solapado dentro de ±60px el montaje no se suelta). (2) El arnés de test contenía una **copia vieja del motor** (anterior al fix), lo que hacía que el juego pasara 25/25 y el test no — reconstruido el test desde el HTML actual. (3) Flakiness del aterrizaje natural: ladrillos/flotantes colgando sobre el hueco interceptan la caída → el test limpia el aire sobre los carros (aislamiento equivalente a limpiar enemigos) y omite la aserción cuando el nivel no tiene carros horizontales. Verificación final: `node --check` OK + **suite de integración 10/10** (T4–T9 completos, con generación aleatoria por corrida).
- **L12** (2026-11-27) > "bueno ahì vamos bien, solo que los esenario son son el sambodromo con una tribuna con gente, y la musica podria ser al ritmo de samba brasileño" — feedback de playtest. Ejecutado **T11 Escenario**: `drawBackground` ahora dibuja **dos tribunas en parallax** (trasera a 0.15 con torres de iluminación que parpadean, delantera a 0.4) con gradas y **público de colores que baila** (8 colores, bob por `sin`, cuerpos de 5-7px con cabeza). **T12 Música**: secuenciador samba de 16 pasos en `SoundFX` (`startSamba`/`stopSamba`/`playSambaStep`/`sambaNote`) con surdo acentuado en 2 y 4, caixa, agogo y tamborim a 150ms/paso; el `loop()` del motor lo arranca solo en `PLAYING` y lo corta en pausa/menú/victoria (así los tests nunca cuelgan con timers). Verificación: `node --check` OK + suite **10/10** con aserciones nuevas de arranque/parada del loop.
- **L13** (2026-11-27) > "cada personaje se identifica con colores, la tortuga con el rojo y blanco, el aguina con el verde y blanco, el leon con el rojo azul y blanco, y el colibri con el turqueza y el rosado" — paletas de escola aplicadas: campo `colors[]` en `CHARACTERS` (tortuga `#dc2626`/blanco, águila `#16a34a`/blanco, león `#dc2626`/`#3b82f6`/blanco, colibrí `#2dd4bf`/`#f472b6`) + `color` de UI actualizado (nombre en HUD, tarjetas, banner del rival-jefe, campeonato); sprites de `drawCharacter` repintados con esas paletas y **swatches de color** dibujados bajo el nombre en la selección de héroe. Verificación: `node --check` OK + suite 5/5.
- **L14** (2026-11-27) > "animal_odyssey.html que es esto no podemos hacerlo solo con el nombre del dominio que pusimos, y tambien cambiame el nombre del juego en vez de animal odyssey por Carnaval Bross" — renombre completo: archivo `animal_odyssey.html` → **`index.html`** (Vercel lo sirve en la raíz del dominio, se eliminó el stub de redirección), título y pantalla de selección ahora **"CARNÁVAL BROSS"** con subtítulo "EL CAMPEONATO DEL SAMBÓDROMO", README y guion actualizados.
- **L15** (2026-11-27) > "el Bros es con una sola s" — corrección del nombre: **"Carnaval Bross" → "Carnaval Bros"** en título, comentario del motor, pantalla de selección, README y guion.
- **L16** (2026-11-27) > "tambien tenemos que hacerlo responsive, y cuando termina el desfile no tenia r para apretar en el celular" — mobile: botón táctil **TAMBOR** nuevo (dispara `keys.shoot/shootPressed` desde touch, mismo edge-trigger que SALTO), canvas con `aspect-ratio: 960/540` explícito para escalar sin deformar en cualquier orientación, y **tap para reiniciar** en Game Over/Victoria (clic en el canvas → `showCharSelect`, alternativa a la tecla R) con textos de overlay actualizados ("PULSA R O TOCA LA PANTALLA"). README actualizado. Verificación: `node --check` + suite con asserts del tap en WIN/GAMEOVER.
- **L6** (2026-11-27) > "arreglalo" — decisión sobre T10: contacto frontal contra la sombrilla = rebote sin perder vida (`audio.playHitBox`, sin `lives--`); por atrás o estompeado sigue con la lógica normal. Reescrito el cálculo con centros de colisión en vez de los umbrales fijos `+20/+10`. Verificación: `node --check` OK + prueba de juego manual pendiente del usuario.
- **L7** (2026-11-27) > "si" — aprobación de T3. Ejecutado: feature nueva **plataformas móviles (carros alegóricos)**. `LevelGenerator` ahora devuelve `platforms`; cada hueco tiene 80% de probabilidad de un carro que lo cruza (70% horizontal oscilando en x, 30% vertical elevador entre filas 11 y su rango). Colisión **unidireccional** por arriba con arrastre del jugador (`p.x += pl.dx`), aterrizar reutiliza `isGrounded` así que salto doble y estompeos funcionan igual. Dibujo nuevo `Graphics.drawPlatform`: franjas roja/amarilla/verde, luces que parpadean, plumas y ruedas. Verificación: `node --check` OK + test funcional del generador en node (50 corridas → 157 carros, todas las geometrías y oscilaciones finitas, carros verticales dentro del canvas) → TEST OK.
- **L8** (2026-11-27) > "si" — aprobación de T4. Ejecutado: **sistema de jefes**. `BOSS_LEVELS = [3,6,9,10]`; `spawnBoss()` crea en la arena plana final (últimos 8 tramos) 3 **rivales** (hp 5, sprite del animal no elegido con `scale: 1.5`, elegido con `CHARACTERS.filter(c => c.id !== charId)`) o la **Alegoría Mayor** del héroe en N10 (hp 8, variante `snake/ship/dragon/spider` según héroe). IA con 3 fases por hp: persecución → salto telegrafiado → proyectiles; banner "¡{NOMBRE} TE DESAFÍA!" al activarse a 360px; barra de vida sobre el jefe; **la antorcha queda bloqueada mientras el jefe esté vivo**; estompe = hp--, derrota = score +1500/3000 y abre la bandera. Sprite nuevo `Graphics.drawAlegory` (4 alegorías sobre carroza con ruedas). **Bugfix:** la antorcha flotaba 160px sobre el suelo (`flag.y = posY - 200` → colisión 0..320) y solo se tocaba en el pico exacto del salto; ahora `flag.y = 12*TILE - 320` apoya el mástil en el suelo. Verificación: `node --check` OK + **test de integración headless** (carga el HTML completo en node con stubs de DOM/canvas, simula frames reales): activación, IA, gate de antorcha en N3 y N10, estompeo, muerte del rival, LEVEL_CLEAR, WIN y las 4 variantes de Alegoría Mayor → TEST OK. El primer run falló por el arnés (estado `LEVEL_CLEAR` colgado), corregido el harness.
- **L9** (2026-11-27) > "si" — aprobación de T5. Ejecutado: **Misiones de Ritmo** vía `buildMission()` — N2 `collect` (recolectar abalorios = 40% de los disponibles, 75s, premio +1 Passaporte/vida), N5 `summit` (viajar 4s en un carro alegórico, 75s, premio provisorio +1 vida hasta T6), N8 `reach` (rescatar a la pasista secuestrada al 60% del tramo, 90s, premio **Ritmo Brillante** = invencibilidad 10s). Ciclo de vida `pending → active → done/failed` con banner de intro/premio/fallo, barra de estado en el HUD (`MISIÓN: ... · TIEMPO Ns`, rojo bajo 10s), +1000 pts al cumplir y **fallo sin costo de vidas**. Sprite `Graphics.drawCaptive` (pasista en jaula) como objetivo visible del N8. **2 defectos encontrados y corregidos con el test:** (1) el jugador montado en un carro chocaba con ladrillos de la fila 9 y era teletransportado/despegado → ahora, mientras `p.ridingPl` esté activo se omiten las colisiones con geometría estática (el carro la atraviesa y el jugador viaja con él); (2) los carros estaban en la fila 10, donde la caja del jugador (362–400) intersecta la fila 9 → **carros bajados a la fila 11** y los verticales ahora tienen el ancho exacto del hueco (quedan 100% dentro del vacío, sin solape con columnas con ladrillo). Desvío registrado: el premio del N5 era "Tambor Mágico" en el guion; hasta T6 se otorga Passaporte. Verificación: `node --check` OK + test de integración con generación aleatoria ×3 corridas consecutivas → TEST OK.
