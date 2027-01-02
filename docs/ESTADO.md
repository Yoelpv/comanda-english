# OBJETIVO (manda sobre todo lo demás)
Inglés NATIVO GLOBAL para toda la vida: viajar, trabajar, ser profesional, bromear, charlar, vivir. No es inglés "para camarero" ni para un solo oficio. Los mazos de Sala/Cliente son un tema más, no el objetivo.

# Comanda English · estado del proyecto

Actualizado: 24-dic-2026. Este documento resume todo lo decidido en el chat de construcción, para poder retomarlo en cualquier otro chat sin perder contexto.

## Qué es
Curso de inglés americano para hispanohablantes, de cero a C1, en una sola página web instalable (PWA). Vive en GitHub Pages: https://yoelpv.github.io/comanda-english/ . No consume límites de Claude: el audio y el micrófono son del móvil, y el tutor usa Gemini con la clave del propio usuario (guardada solo en su dispositivo, nunca en este repo).

## Requisitos del dueño (en sus palabras, resumidos)
- Como una universidad: primero te dan la materia, luego ejercicios, luego la usas. Nada de «dedúcelo tú».
- Serio, no un juego: sin XP (CAMBIADO el 2-ene-2027: Yoel pide que enganche como un videojuego; ver esa sección); si fallas un nivel anterior, vuelves a reforzarlo.
- Nada de «márcalo tú»: la app escucha y corrige.
- Traducción directa («¿Estás listo? / ¿Estás lista?»), con la nota de género cuando el inglés no lo marca.
- Pronunciación escrita a la española bajo cada frase (me = mi).
- Poder repetir cualquier clase entera y volver a la frase anterior.
- Poca cosa en pantalla: tres pestañas y un solo paso siguiente.
- Varias personas con el mismo enlace: perfil con nombre, género y «empiezo de cero».
- Verbos y tiempos fiables (lista cerrada revisada a mano, sin depender de la IA).

## Cómo está organizada
- Pestañas: **Hoy** (el siguiente paso), **Curso** (Clases · Serie · Verbos y tiempos · Lo que ya sé) y **Tutor**.
- Niveles: 0, A1, A2, B1, B1+, B2, C1. 79 clases de 7 frases, 553 frases. Test cada 5 clases; examen de nivel con 80 %.
- Cada clase: 1) explicación, 2) oír y decir con micrófono (marca la palabra que no se entendió), 3) ejercicios, 4) escena, 5) tutor.
- Repaso espaciado FSRS (como Anki). Tras cada ejercicio se indica cuándo vuelve la frase.

## Hecho y comprobado en el móvil del dueño
Instalación, audio, micrófono, tutor Gemini, Clase 4 con los 5 pasos y el micrófono.

## Hecho pero solo probado en laboratorio (micrófono simulado)
Tres pestañas, ensayo de la serie con micrófono, etiqueta «Vuelve…», avisos de «hoy no has venido».

## Gimnasio de palabras (15-dic)
Curso → Palabras. 157 palabras concretas repartidas por nivel, cada una con foto real traída de Wikipedia en el momento (no se guardan imágenes en el repo). Palabra nueva: imagen + oír + decir al micrófono. Repaso: solo la imagen y cuatro opciones en inglés. Repetición espaciada FSRS, misma que las frases. Sin probar con la red real: en laboratorio la imagen se simuló. Si una foto no corresponde, se corrige el título de Wikipedia de esa palabra en la lista `WGL` de `index.html`.

## Pendiente, por orden
(Actualizado 17-dic noche: lo de traducción directa, escenas, mapa y las ideas de la app de referencia ya está hecho; ver la última sección.)
1. Probar en el móvil el mapa, el ejercicio de escribir con pista y la estrella de favoritas del tutor.
2. (Hecho 17-dic) Frases con datos personales ahora salen del perfil de cada alumno.
3. Audio nativo real por frase (hoy, voz del dispositivo).
4. Puntuar el acento de verdad requiere un servicio de pago; hoy solo se comprueba que se entiende.

## Técnica
Un solo archivo `index.html` (HTML+CSS+JS), `sw.js` (copia sin conexión y aviso diario), `manifest.webmanifest`. Datos del alumno en `localStorage` (`comanda.v1`). Para publicar: commit a `main`.


## 17-dic · Ejercicio nuevo «¿Cuál está bien escrita?»
Inspirado en la dinámica de Wall Street English (dos respuestas casi iguales, una con errores). Se genera solo desde cada frase (`breakEn` cambia is/are, a/an, I/me, orden de palabras). Sale en la práctica de frases de 3+ palabras. Pendiente adaptar: resultado de clase con puntuación y «Continuar/Repetir», autoevaluación 1-4 por objetivo, preguntas «What about you?» con tus datos, y modelos Encounter cuando los pase.

## 17-dic · Encuentros (a partir de los cue cards de Wall Street English)
Estructura aprendida de 20 PDFs de cue cards (Encounters 18 a 59): hablar en pareja con tarjetas A/B, preguntas abiertas, role-plays de situación (teléfono, tienda, farmacia, cómo llegar, entrevista, ordenador) y ejercicios de gramática oral (unir frases con who/which, «qué pasó y qué pasa ahora»). No se copian sus textos: los 12 escenarios del tutor «Encuentros» son originales. Los PDFs NO están en el repo (material de terceros). Pendiente: ejercicios de unir frases con who/which y tarjetas A/B con tus datos.

## 17-dic · Encuentro de nivel (puerta para pasar de nivel)
Como en Wall Street English, el Encounter es parte de aprobar el nivel. Ahora, para pasar de nivel hacen falta DOS cosas: examen de nivel ≥80 % y Encuentro aprobado (`M.enc[fase]`, `encOk`). El Encuentro es una conversación del tutor (Gemini) con un escenario de la lista `ENC_POOL` según el nivel; tras 6 turnos tuyos el examinador (Gemini) puntúa 0-100 con una rúbrica y aprueba con ≥70. Pendiente de probar con Gemini real y su voz: la nota depende de lo que escribas/dictes en el tutor (no puntúa el acento).

## 17-dic · Estructura tipo Wall Street English (lo que cuenta Yoel)
En WSE: clases diarias (gramática, situaciones, narrar con first/then/next, opinar), clases sociales de tema libre, una clase de PREPARACIÓN antes del Encounter con su tutor, y el Encounter con un compañero de tu nivel o, si no hay, con el profesor haciendo de compañero. Aquí: Preparación (frases útiles por situación, `ENC_PREP`) → Encuentro con el tutor como compañero (`ENC_POOL`, 15 escenarios incl. narrar tu día, opinar de la IA y tema libre) → nota ≥70. Pantalla Hoy simplificada (sin burbuja, sin avisos de ritmo salvo >1 clase de retraso, mascota pequeña). Yoel pide una app menos cargada y más clara: criterio para futuras pantallas.

## 17-dic · Mazo «Vida diaria» (deck L) — corrección de un hueco real
Yoel señaló (con razón) que faltaba lo que se usa cada día: dar direcciones (turn left/right, go straight) y secuenciar (first, then, next, after that, finally). Verificado: «turn left/right» aparecía 0 veces en las 553 frases. Añadido deck L con 42 frases en 6 clases temáticas seguidas, al inicio de A2 (fase 2, `f:["L"]`): 1 Cómo llegar, 2 Dar pasos (first/then/next), 3 Contar tu día, 4 Pedir ayuda y aclarar, 5 Transporte y compras, 6 Planes y opiniones. Total ahora 85 clases / 595 frases. Las 12 primeras clases no cambian (no rompe el progreso). Pendiente: escena propia (paso 4) y práctica de dar direcciones con mapa.

## 17-dic · Auditoría de huecos del curso y 2 mazos nuevos (94 clases / 658 frases)
Auditoría por funciones (regex sobre las frases): abecedario/deletrear 0, hora 6, colores 2, present perfect 2, «how long» 1, ropa 4, salud 5. Añadido: deck K «Letras, números y hora» (35 frases, 5 clases al FINAL del Nivel 0: abecedario, deletrear, números, hora y días, colores/familia/edad) y deck X «Vida diaria 2» (28 frases, 4 clases al inicio de B1: have+participio, futuro, salud, ropa). Con K el Nivel 0 pasa a 8 clases: quien iba en A1 vuelve a esas 5 clases (decisión de Yoel: cada cosa en su nivel). Pendiente: auditar B1+ en adelante, escenas propias para L/K/X, ejercicio de dar direcciones con mapa, escucha de audio nativo real (shadowing).

## 17-dic · Bloque «curso de verdad» (102 clases / 714 frases)
Pedido de Yoel: curso desde cero (su pareja va de cero), con gramática coloreada, técnicas para pensar en inglés, shadowing y vida real. Hecho: (1) Colores de gramática en la pantalla de explicación de cada clase: verbo azul, sustantivo verde, adjetivo naranja. Solo se colorea lo que el diccionario propio (`POSV/POSN/POSA`, `posTag`) conoce, con desambiguación por la palabra anterior; lo desconocido queda sin color (no adivina). No hay etiquetador externo (instalar paquetes fue denegado). (2) Deck Y «Piensa en inglés» (2 clases al final del Nivel 0): etiquetar tu mundo, rodear la palabra que no sabes, frases de relleno, narrar lo que haces, 10 min al día, shadowing, pensar en imágenes. (3) Ejercicio `shadow` (oír, lento, a la vez, tú solo con micro) en la práctica de frases con 3+ palabras. (4) Deck W «Vida real» (6 clases tras Vida diaria en A2): pareja, amigos, padres e hijos/pataletas, bromear, ligar con educación, mentiras/trampas. Pendiente: audio nativo real (ahora solo voz del dispositivo), mapa para dar direcciones, escenas propias de las clases nuevas, auditar B1+ en adelante.

## 17-dic · auditoría B1+→C1 + diccionario
- Auditoría por función (regex sobre las 777 frases): huecos en question tags (0), teléfono (0), email formal (0), quejas/devoluciones (3), emociones (1), describir gente (3), negociar (2), condicional 1 (0), for/since (3), so/such (1), pasiva (5), estilo indirecto (6).
- Nuevo mazo E "Gramática en uso" (28 frases, 4 clases, inicio de B1) y U "Comunicación real" (35 frases, 5 clases: teléfono, email formal, quejas, emociones/describir gente, contar historia y negociar; inicio de B1+). Total 111 clases / 777 frases.
- Diccionario: tocar una palabra en la pantalla de explicación abre hoja con definición, ejemplo y audio real (dictionaryapi.dev, datos Wiktionary CC BY-SA; consulta en vivo desde el móvil, no se guarda). Enlace a WordReference para traducción. Probado con mock (red del sandbox bloquea la API).
- Pendiente: escenas de clases nuevas (L,K,Y,W,X,E,U) y A2+; audio nativo en frases (solo hay audio real por palabra, no por frase).

## 17-dic tarde · vocabulario + diccionario real
- Mazo F "El tiempo y las estaciones" (21 frases, 3 clases) al final de Nivel 0 (antes de Piensa en inglés): sol/nublado/lluvia/nieve/viento/niebla/calor/frío/previsión/estaciones/meses/fechas. Total 114 clases / 798 frases.
- Gimnasio de palabras ampliado a 265 palabras (animales, cuerpo, familia, ropa, comida, casa, oficios, objetos, tiempo y estaciones).
- Diccionario: botón 🔎 en la cabecera (y al tocar una palabra en la explicación). Busca inglés→definición + audio real + sinónimos + traducción, y español→inglés. Guarda en "Mis frases". Fuentes: dictionaryapi.dev (Wiktionary CC BY-SA) y MyMemory. Historial local. Probado con APIs simuladas (red del sandbox bloqueada).
- Escenas: 35 clases nuevas (K,F,Y,L,W,X,E,U) con escena propia. Datos en `SC2` (título, descripción, nombre del compañero, 7 réplicas del compañero); `autoScene(k)` monta la escena con las frases de la clase como líneas "T". `sceneFor` usa CSC y si no, SC2. Quedan sin escena las clases de A2 en adelante de los mazos S,C,R,N,H,J,B,G,D,I,Q,T,P,V,Z.

## 17-dic tarde · reorganización por situaciones + escenas en todas las clases
- Problema detectado: de A2 en adelante las clases mezclaban frases de decks distintos (round-robin), sin tema. Ahora `buildCourse` soporta `th:1` (A2: las frases de Sala/Cliente/Respuestas/Nativo/Humor/Viajes se agrupan por tema con `THEMES`: Recibir y sentar, Alergias y dietas, Bebidas, Carta/recomendar/pedir, Problemas y quejas, La cuenta y el pago, Aeropuerto y viajes, Durante la comida, Información y platos, Charla y cortesía) y `blk:1` (B1 a C1: un mazo entero por bloque de clases, título del mazo + nº).
- Las clases con `cl.tt` usan ese título. Total: 115 clases.
- Escenas: las 115 clases tienen escena. Las 12 primeras son las hechas a mano (`CSC`); el resto en `SC2` (clave = id de la primera frase de la clase → [título, descripción, nombre del compañero, [[réplica EN, ES] por frase]]). `autoScene` pone las frases de la clase como líneas del alumno.
- Honestidad: las escenas de A2 temático (Sala/Cliente) y de B1+ en adelante son más flojas que las 35 primeras (el compañero a veces da instrucciones en vez de diálogo natural); reescribir con calidad si se quiere. Si cambia el orden o la composición de una clase, la clave (id de la 1ª frase) cambia y la escena deja de aplicarse.
- Progreso del usuario: las clases de A2 en adelante cambian de posición. El progreso por tarjeta (FSRS) no se pierde.

## 17-dic noche · Bloque «terminar la app» (139 clases / 980 frases)
- **Traducción directa en todo el curso.** Las ≈310 frases que aún decían «Di que…», «Pregunta…», «Pide…» (decks J, D, V, Z, S, I, H, G, T y 8 de K) tienen ya su traducción directa, con la nota de género cuando el inglés no lo marca y, si hacía falta, la situación en la nota (`TRX` ampliado; `null` = se deja como estaba). Solo quedan como instrucción k01–k05 (decir el abecedario), a propósito.
- **Sala y Cliente dejan de ser el centro.** A2 ya no lleva Sala: queda Vida diaria, Vida real, Casa y recados (nuevo), Comer fuera (Cliente, de cliente), Viajes, Respuestas rápidas y Nativo real, agrupado por mazo (`blk:1`). Sala (48 frases) pasa a ser un bloque más de B1+ «Trabajo» («Sala: …», hostelería). B1+ se llama ahora «Trabajo» (antes «Ingeniería»).
- **6 mazos nuevos de vida general (186 frases, todas originales):** Hg «Casa y recados» (A2), Of «Trabajo en cualquier empresa» (B1+), Ch «Charlar de verdad» y Vj «Viajar a fondo» (B2), Br «Bromear y vacilar» y Vd «Vida adulta» (C1). Claves de 2 letras (ids hg01, of01…). Títulos de clase por mazo en `DTT`.
- **Escenas reescritas:** las 92 clases de A2 en adelante tienen escena nueva coherente (el compañero dice algo que provoca justo tu frase). Se conservan las 35 buenas (K, F, Y, L, W, X, E, U) y las 12 a mano (`CSC`). Las 139 clases tienen escena.
- **Mapa de direcciones:** Curso → Palabras → «Mapa: cómo llegar», y botón «Practicar en el mapa» en las clases de cómo llegar / guiar. Dos modos: oír indicaciones y tocar adónde llegas; o guiar tú a un turista con botones (go straight, turn left/right, it's on your left/right) y luego decirlo de corrido con el micro. Mapas aleatorios, 6 por ronda.
- **Ideas de la app de referencia:** (1) ejercicio nuevo «Escribe la palabra que falta» (`write`) con pista inteligente: al fallar te dice si vas cerca, y muestra la primera letra y luego la mitad; al tercer fallo, la solución. (2) «Otros ejemplos en tu curso» en el diccionario y al tocar una palabra (funciona sin internet). (3) «⭐ Mis correcciones» en Lo que ya sé: todo lo que el tutor te corrige, con estrella para favoritas y botón «Repasar mis favoritas».
- **Progreso guardado:** no se pierde nada (va por id de frase). Quien estaba en A2 o más allá verá que le salen las 4 clases nuevas de Casa y recados en A2 (misma regla que con el Nivel 0: cada cosa en su nivel).
- **Probado solo en laboratorio (Chrome sin cabeza):** carga sin errores, 139 clases con escena, traducciones, mapa en los dos modos (rondas completas simuladas), ejercicio de escribir con pistas, favoritas, otros ejemplos. **No probado:** voz y micrófono reales en el móvil para el mapa y el nuevo ejercicio, y el tutor real con la estrella de favoritas (Gemini no se puede llamar desde aquí).
- **Pendiente / a decidir:** los mazos I («Tu perfil profesional») y R (r08–r10) contienen datos del perfil de Yoel (estudios, país, trabajo); el repo es público y además no le sirven a su pareja: decidir si se generalizan. Audio nativo real por frase sigue sin hacer (solo voz del dispositivo).

## 17-dic noche · Frases personales desde el perfil de cada alumno
Decisión de Yoel: quitar sus datos del código (repo público) pero que sigan saliendo frases sobre uno mismo. Ahora en Lo que ya sé → Mi perfil hay «Tus datos para las frases»: a qué te dedicas (22 profesiones, en masculino o femenino según el perfil), de dónde eres (29 países), ciudad y años que llevas allí. Se guarda solo en el dispositivo (`M.pf`). Las frases usan marcadores `{job}`, `{job_es}`, `{country}`, `{country_es}`, `{city}`, `{years}`, `{years_es}` que rellena `pfFill` en `buildCards` (mazos I, R r08–r10, B b05 y b25, la escena «Entrevista junior», el tutor de entrevista y el traductor de frases propias). Sin datos usa valores genéricos (profesor/a, México, Madrid, cinco años). Ya no queda SAP/ABAP ni el perfil de Yoel en el código; Leo, el de la Serie, sigue siendo de Venezuela porque es un personaje. Probado en laboratorio; Yoel tiene que rellenar sus datos una vez en su móvil.

## 24-dic · Tutor nuevo (instrucciones de Gemini reescritas)
**En qué cojeaba:** no sabía el nivel del alumno (a un A0 le hablaba como a un B2); no recordaba las correcciones anteriores; no sabía que se dicta, así que podía corregir comas o fallos del micro; en «Nativo» dos reglas se contradecían; sin ayuda si te quedabas en blanco; elegía primero el modelo más flojo (Flash-Lite); el examinador del Encuentro solo leía tus frases, no las preguntas.
**Ahora** (`tutorPrompt`, `TLV`, `TANG`, `encPrompt`, `gem` en `index.html`):
- Nivel sacado del curso, con longitud, vocabulario y tipo de pregunta por nivel (`TLV`, mismo orden que `PHASES`). «Exigencia» suma sobre ese nivel: A mi nivel / Un punto más difícil / Nativo.
- Recibe: frases de la clase aún no dichas, frases que más se olvidan, las 6 últimas correcciones, tus notas y tu perfil (género, y trabajo, país y ciudad solo si los has rellenado). Van a Gemini con tu clave.
- Corrige como mucho un fallo por turno, priorizando los típicos del español; ante la duda, no corrige. La app descarta además las correcciones que solo cambian puntuación o mayúsculas (`realFix`) y no duplica tarjetas (`fixCard`).
- Botones: «Dila bien ahora» (micro), «En español» (en A0 la traducción sale siempre), «¿Qué digo?» (pista), «Un nativo diría» (desde A2) y «Reintentar». En el Encuentro con nota no hay traducción ni pista.
- Encuentro: el examinador ve la conversación entera y puntúa cuatro apartados de 0 a 25; la app hace la suma. Se aprueba con 70, como antes.
- Modelos: primero Flash completos, del más nuevo al más antiguo; Flash-Lite de reserva si se agota el cupo. Un modelo agotado descansa 10 minutos.
- Los escenarios usan la ciudad del perfil en vez de Madrid fijo; «Charla libre» es con un amigo.
**Probado en laboratorio** con Gemini y micrófono simulados (29 comprobaciones). **No probado:** Gemini real (calidad de las respuestas, velocidad y cupo gratis con los modelos Flash completos) ni la voz en el móvil.

## 24-dic · Hablar mucho y sin botones (llamada, fluidez, pantalla limpia)
Pedido de Yoel: lo más rápido para ser fluido y la app más intuitiva. Lo que faltaba era tiempo hablando.
- **Llamada** (`startCall`, `callReply`, `callHear`, `listenLong`): el tutor habla, el micro se abre solo, aguanta pausas para pensar (2,2 s en A0/A1, 1,6 s después) y envía solo. Tocar el círculo envía o interrumpe. Tres silencios seguidos: pausa sin gastar peticiones. Al colgar, resumen y «Practicar mis correcciones». Las clases y los Encuentros abren también la llamada. Escribir sigue en Situación → «Escribir en vez de hablar».
- **Fluidez** (`openFlu`, `FTOP`, `FSEC`): el mismo tema tres veces en menos tiempo (40/30/20, 75/55/40 o 120/90/60 s según nivel). Tras la primera, Gemini devuelve tu historia mejorada, un consejo y 2-3 frases para guardar. Mide palabras por minuto y guarda la marca (`M.flu`). Sin clave funciona, pero sin corrección. 15 temas originales.
- **Base:** técnica 4/3/2 (de Jong y Perfetti 2011: la mejora se mantuvo en temas nuevos, muestra pequeña) con corrección entre rondas (Tran y Saito 2021).
- **Pantalla Tutor:** dos botones; situaciones y exigencia plegadas. **Hoy:** al acabar la clase propone hablar 5 minutos y luego fluidez. Contador de palabras dichas (`M.spk`).
- **Probado en laboratorio** (voz, micro y Gemini simulados): 25 comprobaciones nuevas y las 29 del tutor. **No probado:** micro y voz reales del móvil. Vigilar: si corta antes de tiempo (subir `grace`), el pitido de Android al reabrir el micro y si el micro oye la voz del propio tutor.

## 24-dic · Primera prueba real en el móvil de Yoel + «Piensa en inglés»
La llamada, la voz, el micro y Gemini funcionan en su Android (capturas: 7 turnos). Con lo que se vio mal:
- **Correcciones falsas por el micro** («how much the seat»): Gemini recibe ahora las alternativas del micro y la pista que había en pantalla, con la regla de suponer que lo dijiste bien. Al colgar, «No dije eso» borra la corrección y su tarjeta (`dropFix`).
- **Tutor:** siempre contracciones (I'm, it's), español de España, sin órdenes de profesor («Ask me the price!»).
- **«Suena»** salía a ratos porque faltaban palabras básicas: unas 130 añadidas a `PRON`; los nombres propios se dejan como están.
- **Al colgar** la conversación queda plegada. **Modo oscuro:** se declara `color-scheme` para que el navegador use la paleta oscura propia en vez de oscurecer la clara (sin confirmar en su móvil).
- **«Piensa en inglés»** (`openRea`, `reaPool`): 10 frases de compañero sacadas de las escenas de clases hechas; oyes, respondes en voz alta sin español, a los 3,5 s sale el principio como pista, mide cuánto tardas en arrancar (`M.rea`) y repite al final las que no salieron. No usa Gemini. Una respuesta distinta no se da por mala: se enseña la de la clase.
- **Método diario en Hoy:** Clase → Pensar → Hablar → Fluidez. El español del tutor se ve abierto solo hasta la clase 8; luego, al tocar.
- Probado en laboratorio: 33 comprobaciones de voz y 30 del tutor. Falta probar «Piensa en inglés» y «Fluidez» con micro real.
- **Fallo antiguo arreglado:** el Encuentro de nivel se quedaba en blanco a veces (el escenario se sorteaba dentro de la búsqueda y podía no encontrar ninguno).

## 24-dic · Gramática completa (Curso → Gramática)
Yoel preguntó si estaba toda la gramática. Había verbos (156 irregulares, 279 regulares), tiempos, conjugador y gimnasio de tiempos, pero artículos, plurales, contables, in/on/at, modales, comparativos, -ing/to, condicionales, pasiva, etc. solo salían sueltos dentro de las frases.
- `GRAM`: 25 temas ordenados por nivel (0 a B2), textos originales. Cada uno: regla corta, fallo típico del español, 3 ejemplos con audio, 5 preguntas (4 aprueban, `M.gr`), las falladas entran en el repaso y «Practicarlo hablando» abre una llamada centrada en ese tema (`grTalk`).
- La pestaña «Verbos y tiempos» se llama ahora «Gramática»; debajo siguen los verbos y tiempos. Los temas no bloquean ninguna clase.
- `M.gr` va por posición: si se añaden temas, ponerlos al final o migrar.
- Probado en laboratorio (navegación, notas, repaso, tutor simulado). Sin probar con Gemini real.

## 24-dic · Curso completo hasta nativo, series de verdad y profe con memoria
Yoel pidió algo completo y nativo, por etapas, con series y «como un profesor real comprometido».
- **Gramática:** `GRAM` pasa de 25 a 58 temas en 7 etapas (`GST`, de La base a Nativo). Nuevos: infinitivos, -ing, objetos, preguntas, too/enough, adverbios, conectores, deducciones, énfasis, subjuntivo, registro, reacciones, suavizar, muletillas, reducciones (gonna…), modismos, jerga y 10 bloques de phrasal verbs. 17 bloques llevan 10 expresiones (`verbo = significado`) y se pueden meter enteros en el repaso. Se aprueba con el 80 % (`grMin`).
- **Orden y ritmo:** `GRAM` no se reordena (la nota va por posición): los nuevos van al final y `GORD` ordena para mostrar. `grDue` reparte los temas de cada etapa entre las clases de su nivel (uno cada 2-3 clases). Si toca, Hoy añade el paso «Regla» tras la clase. No bloquea nada.
- **Series y pelis** (`TV`, `openTv`, Curso → Serie): 17 recomendaciones por nivel, con capítulo, cinco expresiones típicas (originales, no citas del guion), cómo verla y «contárselo al tutor» (`tvTalk`). Enlaces a buscadores (JustWatch España y YouTube) para que no caduquen. «Let's Learn English» (VOA, gobierno de EE. UU.) se ve dentro de la app: 10 lecciones (`VOA`); si el vídeo falla, sale el enlace a su página.
- **Profe:** al colgar una charla de 4 turnos o más, una petición extra a Gemini (`profe`, `profePrompt`) da qué hiciste bien, qué arreglar y un deber. Guarda hasta 12 datos y 5 focos en `M.pm`, los usa en la siguiente charla (`profeCtx`, nunca en los Encuentros) y se ven y se borran en Tutor → «Lo que tu profe sabe de ti». Ding recuerda el deber, los días sin venir y qué ver esta noche (`profeSay`).
- **Pregunta a tu profe** (`openAsk`): dudas en español, con ejemplos, audio y mini reto.
- **Probado en laboratorio** con Gemini, voz y micro simulados. **No probado:** Gemini real en las notas y las dudas, la reproducción de los vídeos de VOA en un móvil (la red de aquí no los deja cargar; el archivo de la lección 1 sí responde) ni los buscadores abiertos desde el móvil.

## 29-dic · Auditoría «¿me lleva a la fluidez?» (solo lectura, sin cambios en la app)
Revisado: código, las 139 clases y la Clase 1 entera en laboratorio (voz y micro simulados). Sin probar: micro real, Gemini real ni el progreso real de Yoel.
- **Bien:** pantalla limpia con un solo paso; repaso FSRS; inglés de las frases natural (muestra de ~170, sin errores); Llamada, Fluidez 4/3/2 y Piensa en inglés son lo que de verdad da fluidez.
- **Falla 1, no hay prueba de nivel:** «Ya sé algo» solo salta 3 clases (21 frases); quien ya sabe algo hace abecedario, números y el tiempo, y el tutor le habla como a A0 porque el nivel sale de la clase actual.
- **Falla 2, la práctica es tocar, no hablar:** en la Clase 1 de cero, los 14 ejercicios del paso 3 son de elegir/ordenar. Decir la frase de memoria desde el español (`speak`) solo llega con estabilidad ≥21 días (`pickType`). Tests y exámenes de nivel son solo de reconocer.
- **Falla 3, oído:** todo el audio de frases es la voz sintética del móvil; entender a gente real, rápida y con acentos no se entrena (solo VOA y las series recomendadas).
- **Falla 4, etiquetas:** 980 frases = 1.175 palabras distintas en todo el curso. Eso no es C1; es un buen repertorio de frases hasta A2/B1.
- **Falla 5, urgencia del trabajo:** atender a extranjeros está en las clases 64-69 y 97-103 (meses al ritmo de 6 por semana).
- Menores: queda «Así da gusto atender mesas» al acabar una clase; llamas de racha y XP siguen (pedía «sin juego»); huecos de una palabra triviales («____!»).
- **Orden propuesto:** 1) prueba de nivel al entrar, 2) hablar de memoria desde el primer día, 3) oído con audio real y acentos, 4) atajo opcional «lo necesito ya» para el trabajo, 5) renombrar niveles con honestidad.

## 31-dic · Primeros cambios de la auditoría (142 clases / 1001 frases)
Yoel dio el sí: necesita soltarse ya en el trabajo (hablar, venderse, entender propuestas y notar si le faltan al respeto).
- **Prueba de nivel** (`placeIntro`, `placeItems`, `placeEnd`, `placeApply`): 6 preguntas por nivel (ordenar la frase y oír-significado), sube de nivel con 5 de 6 y para al segundo fallo. Al aceptar, las frases de los niveles anteriores quedan como sabidas con repaso repartido entre 20 y 90 días (`pl:1`), y se dan por pasados sus tests, exámenes y Encuentros (`skip:1`). Si luego fallas mucho en el repaso, salta el refuerzo de nivel de siempre. Sale al darse de alta con «Ya sé algo», en una tarjeta de Hoy (si no eres de cero, no la has hecho y vas por debajo de A2) y siempre en Curso → Lo que ya sé → «Hacer la prueba de nivel». Mientras dura no toca el repaso (`L.place`).
- **Hablar de memoria desde el primer día:** cada frase nueva tiene ahora tres pasos (reconocer, ordenar, decirla en inglés viendo solo el español; `lrn` 1→2→3 en `nextState`). Uno de cada dos repasos es decirla de memoria (`pickType`), y los tests y exámenes llevan un tercio de preguntas habladas (`testType`). Las frases de oído (mazos C, Q, N) siguen con dos pasos. El micro da un segundo intento antes de dar la frase por fallada (`micCheck`).
- **Atajo «Inglés para el trabajo, ya»** (botón en Hoy, `openAtajo`, `ATJ`): clases sueltas fuera de orden que cuentan para el curso. Incluye el mazo nuevo At «Atender a extranjeros» (21 frases originales, 3 clases en B1 con escena): Caer bien y venderte, Cuando te proponen algo, Si te hablan mal. Más las de pedir aclaración, respuestas con clientes, guiar, poner límites y Sala.
- Quitado «Así da gusto atender mesas».
- **Probado en laboratorio** (voz y micro simulados, 22 comprobaciones): carga, Clase 1 de cero entera con las 7 frases dichas de memoria, reintento del micro, prueba de nivel (sube a B1, aplica, sobrevive a recargar, rechazo y fallo en nivel 0), atajo y clase hecha fuera de orden. **No probado:** micro real con frases largas dichas de memoria (si el reconocedor falla mucho, queda «Ya la dije: ver cómo era»), ni si la prueba coloca bien a una persona real.
- **Pendiente de la auditoría:** oído con audio real y acentos; nombres de nivel honestos; las clases son ahora unos minutos más largas (7 ejercicios hablados más).

## 31-dic · Oído real: gente de verdad con acentos (`openEar`, `EAR`, `earPlay`, `M.ear`)
- 46 grabaciones cortas (2 a 4 s, unos 2 minutos en total) de conversaciones espontáneas, no leídas: 25 personas de 15 países (China, Kenia, Bulgaria, EE. UU., India, Italia, Inglaterra, Polonia, Islandia, Cataluña, Vietnam, Indonesia, Malta, Japón, Países Bajos). Están en `audio/oido/oNN.mp3` (900 KB). Fuente: corpus EdAcc de la Universidad de Edimburgo, licencia CC BY-SA 4.0; la atribución va en `audio/oido/LICENCIA.txt` y en la pantalla de resultado.
- Ejercicio: suena la grabación, ordenas las palabras de lo que dice (con dos de sobra), y luego ves texto, «suena», traducción y la vuelves a oír. Botón «Más lento» (0,7×). Rondas de 8; primero las no oídas, luego las falladas. No usa Gemini ni micro.
- Entradas: Tutor → «Oído real: acentos de verdad» y paso «Oído» del método diario de Hoy, justo después de la clase.
- Cómo se eligieron: de 299 frases candidatas de 5 a 9 palabras, se quedaron las que un reconocedor de voz (Whisper small) transcribía idénticas al texto del corpus; de esas 97 escogí a mano 46 con sentido completo. Los mp3 finales se volvieron a pasar por el reconocedor: 43 de 46 idénticos y 3 con diferencias menores (yeah/yes, una muletilla, «5th»).
- **Probado en laboratorio** con los audios reales servidos por HTTP (8 comprobaciones): cargan los 46, suena, ronda completa, guardado, prioridad de las nuevas y paso en Hoy. **No probado:** oírlo yo (no tengo oídos: la claridad la garantiza solo el reconocedor) ni el volumen en el altavoz del móvil.
- **Para ampliar:** el mismo método sirve para sacar cientos más del corpus (partes `validation-*` y `test-*` en Hugging Face, `edinburghcstr/edacc`). Ideas: nivel difícil sin palabras a la vista, y frases más largas.
- **Sigue pendiente de la auditoría:** nombres de nivel honestos.

## 31-dic (tarde) · Oído real ampliado, modo difícil y 944 palabras nuevas
Yoel: «Pon todo lo que necesites, esto tiene que ser infalible».
- **Oído real: 181 grabaciones de 33 países** (antes 46 de 15), unos 9 minutos de habla real, 3,7 MB en `audio/oido/`. Se revisó el corpus EdAcc entero: 1.508 frases candidatas de 5 a 12 palabras, 355 que el reconocedor transcribe idénticas, 147 elegidas a mano por tener sentido completo y estar bien dichas; tras volver a pasar los mp3 finales por el reconocedor se quitaron 12 dudosas. Más peso de Inglaterra (25), India (14), China (12), Egipto (10), Italia e Irlanda (9).
- **Modo difícil automático:** cada grabación tiene dos fases (`M.ear[id].ok`): 1 = ordenada bien; a partir de 12 horas después vuelve para **escribirla sin palabras a la vista** (2 = dominada; se acepta hasta un 12 % de letras distintas). Cada ronda de 8 mezcla hasta 3 de escribir con 5 de ordenar. Sin botones nuevos.
- **Vocabulario: 944 palabras y expresiones nuevas** (`WGA`, niveles A1 a C1, 135/188/138/140/158/185), todas ausentes hasta ahora del curso: lo más frecuente del inglés hablado (lista de frecuencia de subtítulos, MIT) más trabajo, dinero, carácter, negociación, phrasal verbs, y lo que hace falta para notar una falta de respeto (insultos y sarcasmo, marcados como vulgares cuando lo son). Van en el Gimnasio de palabras sin imagen (`np:1`): nueva = oír y decir; repaso = ves el español y eliges entre 4 en inglés. Cada sesión mete 8 nuevas (3 con imagen y 5 sin). El tutor recibe las 8 últimas aprendidas para usarlas en la conversación (`tutorPrompt`).
- Con esto el curso pasa de 1.175 palabras distintas a algo más de 2.300 contando el gimnasio. Sigue sin ser C1 (hacen falta 8.000 o más): los nombres de nivel indican la dificultad de las frases, no un certificado. Lo que cubre el resto es leer y oír mucho fuera (series, VOA) y el tutor.
- **Probado en laboratorio** (14 comprobaciones): las 181 grabaciones cargan y suenan, rondas con las dos fases, sesión y repaso de palabras sin imagen, tutor con palabras nuevas. **No probado:** nada con oído humano ni en el móvil real.
- **Ideas siguientes:** ejemplos de uso para cada palabra nueva, más grabaciones aflojando el filtro (frases de 4 palabras o más de 9 por hablante), y grabaciones más largas para niveles altos.

## 31-dic (noche): frase de ejemplo para cada palabra nueva

- Cada una de las 944 palabras sin imagen del gimnasio (WGA) lleva ahora una frase de ejemplo corta (WGX, mismo orden que WGA, separadas por `|`). En A1 y A2 (323 palabras) la frase va con traducción (`inglés~español`); de B1 en adelante, solo en inglés.
- Se ve al presentar la palabra nueva (wgShow): bloque «Ejemplo», palabras tocables y botón «Oír el ejemplo». No añade pantallas ni pasos.
- Probado en móvil simulado: las 944 tienen ejemplo y cada ejemplo contiene su palabra; se muestra y suena; pruebas anteriores del gimnasio y de Oído siguen bien.
- NO comprobado: que un nativo revise las 944 frases una a una (las escribió Claude), ni el móvil real.
- Si se añaden palabras a WGA hay que añadir su ejemplo en la misma posición de WGX.

## 2-ene-2027 · Voz natural, interlocutores, palabras e interfaz nueva
Yoel: la voz suena robótica, quiere elegir interlocutor (mujer, hombre…), todas las palabras necesarias con repaso espaciado, y una interfaz mejor porque la de antes le parecía enredada.
- **Voz en tres capas** (`say(texto, velocidad, papel)`): 1) grabaciones neuronales en `audio/v/e` (Emma) y `audio/v/j` (Jake), hechas con Kokoro-82M (Apache 2.0), para frases, escenas, palabras, ejemplos, gramática y palabras sueltas; 2) lo que improvisa el tutor lo lee Gemini Live (`lvSay`, modelos en `LVM`) con la clave del alumno, comprobando que lee justo esa frase; 3) la mejor voz del móvil. Si Live falla, avisa una vez por llamada y el motivo queda en Ajustes (`LVWHY`).
- El TTS normal de Gemini se descartó: su cupo gratis es de unas 10 peticiones al día.
- **Interlocutor:** `M.vz` = `e`, `j` o `mix` (se turnan). Se cambia tocando la cara de arriba o en Ajustes. El tutor adopta nombre y voz. En las escenas cada personaje lleva voz según su nombre (`NF`, `NM`).
- **Nombres de los audios:** `vhash` (cyrb53 en base 36) del texto exacto; `audio/v/lista.txt` dice cuáles hay. Cómo grabar más: `herramientas/voz/LEEME.md`. El service worker guarda en el móvil cada audio que suena, así funciona sin conexión.
- **Palabras:** 797 más (A1 88, A2 172, B1 163, B1+ 130, B2 154, C1 90) con español y ejemplo. El gimnasio pasa de 1.209 a 2.006. A quien entra por la prueba de nivel le salen primero las de su nivel, y hay botón «Ya la sé» (vuelve en 12 a 30 días para comprobarlo). Sobre una lista de frecuencia de subtítulos, la cobertura sube del 89,5 % al 91,3 %; lo que falta son sobre todo nombres propios, tacos e interjecciones.
- **Interfaz:** cuatro pestañas (Hoy, Curso, Hablar, Más). Hoy es un plan de pasos con uno solo destacado. Curso va por niveles plegables. Todo lo de consulta está en Más, plegado. Fuera llamas y puntos. Modo claro y oscuro.
- Gramática y tutor empiezan en el nivel de la prueba (`M.place.lv`), no desde cero.
- El progreso guardado no cambia de formato.
- **Probado en laboratorio:** clase con voz grabada, palabras, prueba de nivel, llamada con Gemini simulado (bien, sin modelo, sin cupo y leyendo otra cosa), perfil antiguo conservado, alta nueva, pantalla de 320 px y sin conexión. **No probado:** la voz de Gemini Live con una clave real, iPhone, ni lo natural que suena a un oído humano. Las palabras nuevas no las ha revisado un nativo.

## 2-ene-2027 (tarde) · Que enganche como un videojuego, trucos y familias de palabras
Yoel: «que sea fácil, intuitivo, amigable y que me haga adicto como a un videojuego» y «tienes que dar todos los trucos». Sustituye a la decisión anterior de «serio, sin XP». Sigue en pie: limpia y poco cargada.
- **Puntos y niveles:** todo suma por `gana(n)` (`M.xp`, el mismo contador de antes, así que los puntos viejos cuentan). Nivel con `lvOf`, rangos en `RANGO` (de Turista a Leyenda). Puntos de la semana en `M.wk`. Al completar el plan del día, +50.
- **Racha con escudo:** cada 7 días seguidos se gana uno (máximo 2, `M.esc`) y salva un día perdido.
- **Sonidos, vibración y confeti:** `sfx`, `fiesta`, `premio`. Se apagan en Ajustes (`M.sfx`).
- **Reto de 60 segundos** (`openReto`): oyes la palabra y tocas el significado; ×2 a las 5 seguidas, ×3 a las 10, un fallo quita 3 s. Dos de cada tres palabras son ya vistas. Lo fallado entra en el repaso. Récord en `M.rt`.
- **Trucos:** 64 en `TRU` (Más → Trucos), uno al día en Hoy, y el que corresponda al fallar una frase (`TRR`).
- **Familias:** 632 palabras derivadas con su base (`WGA`/`WGX` y `WGF`); el gimnasio pasa a 2.638. Una derivada espera a que hayas visto su base si es del mismo nivel o superior.
- **Recuento de palabras:** unas 3.700 distintas (lemas) contando frases, palabras y ejemplos, antes de añadir estas 632. Las cifras anteriores mezclaban recuentos.
- **Fallo corregido:** los saludos de Emma y Jake se publicaron sin grabar y sonaban con la voz del móvil, igual para los dos.
- **Los textos nuevos hay que grabarlos siempre antes de anunciar que la voz está lista.**
