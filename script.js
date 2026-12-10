"use strict";
/* [titulo, texto, demo]; demo = ['pregunta',[etiqueta,resultado],...] o nombre de demo especial */
const MODULOS = [
{ id:"m1", cls:"m1", nombre:"Arquitectura de videojuegos I",
  intro:"Seis módulos que llevan del diseño del código hasta un proyecto final completo. La tendencia hacia 2027 y más allá apunta a arquitecturas orientadas a datos, ejecución en múltiples núcleos y GPU, contenido bajo demanda y herramientas con IA, y todo ello descansa en las bases que verás aquí.",
  unidades:[
  {u:"Módulo 1: Introducción a la Arquitectura para Videojuegos",t:[
   ["Conceptos fundamentales de arquitectura de software","Arquitectura es decidir cómo se dividen las responsabilidades del juego: entrada, lógica, física, render, audio e interfaz. Una buena división permite cambiar una parte sin romper las demás, y en un videojuego eso significa iterar rápido y sostener el proyecto durante años de actualizaciones.",["Capa del juego:",["Entrada","Traduce teclado, mando y toque en acciones."],["Lógica","Aplica reglas y estado del juego."],["Render","Dibuja el estado, sin decidir reglas."],["Audio","Reacciona a eventos, no controla la lógica."]]],
   ["Diseño y organización del código","Separar datos, comportamiento y presentación evita archivos gigantes. El enfoque por componentes, donde un objeto se arma sumando piezas pequeñas, y el diseño orientado a datos, que agrupa información similar en memoria, son la base de los motores modernos.",["Enfoque:",["Herencia","Simple al inicio, rígida cuando el juego crece."],["Componentes","Combinas piezas reutilizables."],["Orientado a datos","Procesa miles de entidades muy rápido."]]],
   ["Patrones de diseño aplicados a videojuegos","Los patrones son soluciones probadas a problemas repetidos. Game Loop mantiene el ciclo, Observer comunica eventos, State controla comportamientos, Object Pool reutiliza objetos y Command permite deshacer o repetir acciones.",["Patrón:",["Game Loop","Entrada, actualización y dibujo en cada cuadro."],["Observer","Al morir el enemigo, el puntaje y el audio se enteran solos."],["State","El personaje cambia de estado sin condicionales enredados."],["Object Pool","Las balas se reciclan en vez de crearse y destruirse."],["Command","Permite repeticiones y mapeo de controles."]]]]},
  {u:"Módulo 2: Gestión de Recursos en Videojuegos",t:[
   ["Carga y descarga eficiente de recursos","Gráficos, sonidos y modelos 3D ocupan mucha memoria. Se cargan de forma asíncrona, por escena o bajo demanda, y se liberan cuando ya no se necesitan. Los juegos actuales descargan contenido por paquetes mientras el jugador avanza.",["Estrategia:",["Carga al inicio","Rápida en juego, pero pantalla de espera larga."],["Carga por escena","Equilibrio común en juegos por niveles."],["Streaming","Mundos abiertos sin pantallas de carga."]]],
   ["Sistemas de caché y manejo de memoria","Una caché guarda recursos ya cargados para reutilizarlos. Una buena política de memoria evita fugas y picos que causan tirones. Prueba el ejemplo para ver la diferencia entre la primera y la segunda carga.","cache"]]},
  {u:"Módulo 3: Implementación de Física y Colisiones",t:[
   ["Modelado de física de objetos","Velocidad, aceleración, gravedad y fricción se integran en pasos de tiempo fijos para que el comportamiento sea estable. Un paso fijo evita que el juego se comporte distinto según los cuadros por segundo. La simulación de arriba aplica gravedad y rebotes.",["Fuerza:",["Gravedad","Aceleración constante hacia abajo."],["Fricción","Reduce la velocidad con el tiempo."],["Impulso","Cambio instantáneo de velocidad, como un salto."]]],
   ["Detección y resolución de colisiones","Primero se detecta el contacto, con cajas (AABB), círculos o formas más complejas, y luego se resuelve separando los objetos y ajustando velocidades. Mueve la caja y observa el resultado.","aabb"]]},
  {u:"Módulo 4: Optimización de Rendimiento",t:[
   ["Cuellos de botella","Antes de optimizar hay que medir. El cuello de botella puede estar en CPU, GPU, memoria o disco, y optimizar donde no corresponde no mejora nada. Los perfiladores muestran el costo real de cada sistema.",["Síntoma:",["CPU al máximo","Revisa lógica, física e IA."],["GPU al máximo","Reduce resolución, sombras o efectos."],["Tirones aleatorios","Sospecha de memoria y recolección de basura."],["Cargas lentas","Mejora formatos y compresión."]]],
   ["Multithreading y nivel de detalle (LOD)","Repartir trabajo entre núcleos acelera tareas independientes, y el LOD dibuja modelos más simples a mayor distancia. Juntas permiten escenas enormes con cuadros por segundo estables.","lod"],
   ["Hilos en acción","Ajusta el número de hilos y mira el tiempo por cuadro. Una parte del trabajo no se puede paralelizar, por eso añadir hilos da beneficios cada vez menores.","threads"]]},
  {u:"Módulo 5: Arquitecturas Específicas para Géneros",t:[
   ["Arquitecturas especializadas por género","Cada género exige prioridades distintas. Un plataformas necesita controles precisos y física predecible, un shooter exige baja latencia y detección de impactos, y un RPG necesita sistemas de datos para misiones, estadísticas y diálogos.",["Género:",["Plataformas","Física propia y entrada sin retraso."],["Shooter","Detección de impactos y red rápida."],["RPG","Datos, inventario, misiones y guardado."],["Estrategia","Muchas unidades e IA eficiente."]]],
   ["Mejores prácticas y patrones por tipo de juego","Se elige el patrón según el problema: máquina de estados para el personaje de un plataformas, pools para proyectiles de un shooter y arquitectura basada en datos para los objetos de un RPG.",["Juego:",["Plataformas","State para movimientos."],["Shooter","Object Pool y Command."],["RPG","Datos externos y eventos."]]]]},
  {u:"Módulo 6: Proyecto Final de Desarrollo de Videojuego",t:[
   ["Aplicación de los conocimientos en un proyecto","El proyecto integra todo: defines un alcance realista, eliges el motor, dibujas la arquitectura y construyes un prototipo jugable antes de pulir.",["Etapa:",["Alcance","Pocas mecánicas, bien terminadas."],["Prototipo","Versión jugable temprana."],["Pulido","Efectos, sonido y balance."]]],
   ["Arquitectura completa, de recursos a rendimiento","Documenta capas, patrones y flujo de datos. Valida la gestión de recursos, perfila el rendimiento y deja la arquitectura lista para crecer.",["Revisión final:",["Recursos","Carga y liberación controladas."],["Rendimiento","Medido en dispositivos reales."],["Código","Modular y documentado."]]]]}
]},
{ id:"m2", cls:"m2", nombre:"Arquitectura de videojuegos II",
  intro:"Orden, plataformas, sistemas de juego e IA sencilla: lo que convierte un prototipo en un proyecto profesional listo para PC y móvil. Se trabaja con Unity o Unreal, Visual Studio o VS Code y GitHub.",
  unidades:[
  {u:"1. Organización de proyectos de videojuegos",t:[
   ["Estructura de carpetas, escenas, scripts y recursos","Un proyecto ordenado separa arte, audio, scripts, escenas y prefabricados. Quien abre el proyecto debe encontrar cada cosa en segundos. Herramientas: Unity o Unreal.",["Carpeta:",["Scripts","Código separado por sistemas."],["Scenes","Una escena por nivel o menú."],["Art y Audio","Recursos organizados por tipo."]]],
   ["Nombres y convenciones","Una convención como PascalCase para clases y prefijos para recursos evita confusiones y hace el código predecible. Herramienta: Visual Studio o VS Code.",["Elige el nombre:",["jugador_final2","Ambiguo: evítalo."],["PlayerController","Claro y consistente."]]],
   ["Separación de funciones en scripts","Un script, una responsabilidad. Si un archivo mueve, ataca y gestiona la interfaz, será difícil de leer y mantener. Divide la lógica en piezas pequeñas.",["Script:",["PlayerMovement","Solo movimiento."],["PlayerHealth","Solo vida y daño."],["HudView","Solo mostrar datos."]]],
   ["Manejo básico de versiones","Con Git y GitHub guardas cada avance, trabajas en ramas y recuperas versiones anteriores. Es el seguro contra la pérdida de trabajo.",["Acción:",["Commit","Guarda un punto de avance."],["Branch","Prueba ideas sin romper lo estable."],["Push","Sube tus cambios a GitHub."]]]]},
  {u:"2. Preparación del videojuego para PC y móvil",t:[
   ["Diferencias entre PC y móvil","El PC ofrece más potencia y periféricos, y el móvil exige ahorrar batería, memoria y calor, con sesiones cortas. Esas diferencias influyen en gráficos, controles y tamaño de la compilación.",["Plataforma:",["PC","Más calidad gráfica y controles variados."],["Móvil","Eficiencia, toque y pantallas pequeñas."]]],
   ["Ajustes de controles","Un mismo juego puede aceptar teclado, mouse y toque abstraendo las acciones: el código pide mover o saltar y cada dispositivo lo traduce a su manera.","controls"],
   ["Elementos para distintos tamaños de pantalla","Se usan anclas, escalado de interfaz y relaciones de aspecto para que botones y textos se vean bien en cualquier pantalla. Considera zonas seguras y notches.",["Pantalla:",["Pequeña","Botones grandes y poco texto."],["Ancha","Aprovecha los lados para indicadores."],["Tableta","Escala la interfaz sin deformarla."]]],
   ["Configuración para exportar a varias plataformas","En Build Settings eliges la plataforma, el nivel de calidad, la orientación y los permisos. Cada destino pide ajustes específicos.",["Exporta a:",["Windows","Ejecutable de escritorio."],["Android","Paquete APK o AAB."],["WebGL","Se juega en el navegador."]]],
   ["Pruebas en PC y móvil","Prueba siempre en el dispositivo real o en un emulador como Android Emulator. Revisa cuadros por segundo, controles, batería y calentamiento.",["Prueba:",["Rendimiento","Cuadros por segundo estables."],["Controles","Respuesta táctil precisa."],["Memoria","Sin cierres inesperados."]]]]},
  {u:"3. Implementación de sistemas de juego",t:[
   ["Efectos visuales con partículas","Humo, fuego y explosiones se crean con muchas partículas pequeñas con vida, velocidad y color propios. Herramienta: Particle System. Prueba los tres efectos.","particles"],
   ["Sistema de inventario","Un inventario guarda objetos con cantidad y límite de espacios. Separa los datos (qué tengo) de la interfaz (cómo se muestra).","inventory"],
   ["Eventos y activadores (triggers)","Un trigger es una zona que avisa cuando el jugador entra, como un checkpoint o una trampa. Los eventos desacoplan: quien lo dispara no conoce a quien reacciona.",["Trigger:",["Entrar en zona","Se abre una puerta o inicia un diálogo."],["Recoger objeto","Se actualiza el inventario."],["Meta","Se guarda el progreso."]]],
   ["Integración ordenada de mecánicas","Cada mecánica se integra como módulo con interfaces claras, y se organiza el trabajo con tableros como Trello.",["Tablero:",["Por hacer","Ideas y tareas pendientes."],["En curso","Lo que se desarrolla ahora."],["Hecho","Probado e integrado."]]]]},
  {u:"4. Comportamientos básicos de personajes (IA sencilla)",t:[
   ["Introducción a NPC","Los NPC aportan vida al mundo. Con reglas simples se logra un comportamiento creíble, y en la actualidad se complementan con técnicas más avanzadas.",["NPC:",["Enemigo","Reta al jugador."],["Aliado","Acompaña y ayuda."],["Civil","Ambienta el mundo."]]],
   ["Acciones simples: patrullar, seguir y escapar","Con Unity se usa NavMesh para moverse por el escenario, y en Unreal los Blueprints básicos. Cambia el comportamiento y mira el cuadrado rojo.","npc"],
   ["Uso básico de estados","Una máquina de estados define en qué comportamiento está el NPC y bajo qué condición cambia. Es clara, fácil de depurar y de ampliar.",["Transición:",["Patrulla, jugador cerca","Pasa a seguir."],["Seguir, vida baja","Pasa a escapar."],["Escapar, a salvo","Vuelve a patrullar."]]],
   ["Pruebas y ajustes del NPC","Ajusta velocidad, distancia de visión y tiempos de reacción hasta que el NPC sea justo: ni ciego ni imposible. Usa VS Code para modificar valores.",["Problema:",["NPC muy rápido","Reduce velocidad o suma retardo."],["NPC ciego","Aumenta el rango de visión."],["Se atasca","Revisa el NavMesh y los obstáculos."]]]]}
]}];

const app = document.getElementById("app");
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
const box = q => { const b = el("div", "demo"); b.appendChild(el("p", "q", q)); return b; };
const btn = (l, f) => { const b = el("button", "", l); b.type = "button"; b.onclick = f; return b; };
const bar = () => { const b = el("div", "bar"), i = document.createElement("i"); b.appendChild(i); return [b, i]; };

function demoChoices(d) {
  const b = box(d[0]), o = el("div", "opts"), out = el("p", "out", "Selecciona una opción."); out.setAttribute("aria-live", "polite");
  d.slice(1).forEach(([l, r]) => o.appendChild(btn(l, () => out.textContent = r)));
  b.append(o, out); return b;
}
function demoCache() {
  const b = box("Carga el recurso textura_roca:"), out = el("p", "out", "Aún no está en caché."); const c = new Set(); let n = 0;
  const bt = btn("Cargar recurso", () => { n++; if (c.has("r")) out.textContent = "Intento " + n + ": caché acierto, 2 ms."; else { c.add("r"); out.textContent = "Intento " + n + ": desde disco, 120 ms. Queda en caché."; } });
  b.append(bt, btn("Vaciar caché", () => { c.clear(); out.textContent = "Caché vacía. La próxima carga irá al disco."; }), out); b.querySelectorAll("button").forEach(x => x.style.marginRight = ".4rem"); return b;
}
function demoLod() {
  const b = box("Distancia de la cámara:"), r = document.createElement("input"); r.type = "range"; r.min = 1; r.max = 100; r.value = 20; r.setAttribute("aria-label", "Distancia");
  const out = el("p", "out"), [br, fi] = bar();
  const u = () => { const d = +r.value, l = d < 25 ? 0 : d < 50 ? 1 : d < 75 ? 2 : 3, tri = [50000, 12000, 3000, 500][l]; fi.style.width = tri / 500 + "%";
    out.textContent = "Distancia " + d + " m: LOD " + l + ", " + tri.toLocaleString("es") + " triángulos."; };
  r.oninput = u; u(); b.append(r, br, out); return b;
}
function demoThreads() {
  const b = box("Hilos de trabajo:"), r = document.createElement("input"); r.type = "range"; r.min = 1; r.max = 16; r.value = 1; r.setAttribute("aria-label", "Hilos");
  const out = el("p", "out"), [br, fi] = bar();
  const u = () => { const h = +r.value, ms = 4 + 28 * (.2 + .8 / h); fi.style.width = Math.min(100, 100 * ms / 32) + "%";
    out.textContent = h + (h > 1 ? " hilos" : " hilo") + ": " + ms.toFixed(1) + " ms por cuadro, unos " + Math.round(1000 / ms) + " FPS."; };
  r.oninput = u; u(); b.append(r, br, out); return b;
}
function demoAabb() {
  const b = box("Mueve la caja azul:"), r = document.createElement("input"); r.type = "range"; r.min = 0; r.max = 100; r.value = 10; r.setAttribute("aria-label", "Posición");
  const t = el("div", "track"), a = el("span", "dot pl"), w = el("span", "dot np"); a.style.background = "#4aa8ff"; a.style.width = "50px"; w.style.width = "50px"; w.style.left = "60%"; t.append(a, w);
  const out = el("p", "out");
  const u = () => { a.style.left = r.value + "%"; const ra = a.getBoundingClientRect(), rb = w.getBoundingClientRect(), hit = ra.left < rb.right && ra.right > rb.left;
    out.textContent = hit ? "Colisión detectada: se separan los objetos y se ajustan velocidades." : "Sin contacto."; };
  r.oninput = u; b.append(t, r, out); requestAnimationFrame(u); return b;
}
function demoControls() {
  const b = box("Dispositivo:"), out = el("p", "out", "Todos activan la misma acción: Saltar."), o = el("div", "opts");
  [["Teclado","Tecla espacio: acción Saltar."],["Mouse","Clic izquierdo: acción Saltar."],["Toque","Botón en pantalla: acción Saltar."]].forEach(([l, r]) => o.appendChild(btn(l, () => out.textContent = r)));
  b.append(o, out); return b;
}
function demoParticles() {
  const b = box("Elige un efecto:"), cv = el("canvas", "mini"); cv.width = 300; cv.height = 90; const x = cv.getContext("2d"); let tipo = "fuego", ps = [];
  const o = el("div", "opts"); ["fuego", "humo", "explosión"].forEach(n => o.appendChild(btn(n, () => { tipo = n; if (n === "explosión") for (let i = 0; i < 60; i++) ps.push(nuevo(n)); })));
  function nuevo(n) { const a = Math.random() * 6.28, s = Math.random() * 3; return n === "explosión" ? { x: 150, y: 60, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 40, c: "#ffc83d" } : n === "fuego" ? { x: 150 + Math.random() * 20 - 10, y: 85, vx: Math.random() - .5, vy: -1.5 - Math.random(), l: 40, c: Math.random() < .5 ? "#ff7a3d" : "#ffc83d" } : { x: 150 + Math.random() * 10 - 5, y: 85, vx: (Math.random() - .5) * .8, vy: -.8, l: 60, c: "#9aa7bd" }; }
  setInterval(() => { if (tipo !== "explosión") for (let i = 0; i < 2; i++) ps.push(nuevo(tipo)); x.fillStyle = "#08142f"; x.fillRect(0, 0, 300, 90);
    ps = ps.filter(p => p.l > 0); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.l--; x.globalAlpha = Math.max(0, p.l / 50); x.fillStyle = p.c; x.fillRect(p.x, p.y, 5, 5); }); x.globalAlpha = 1; }, 33);
  b.append(o, cv); return b;
}
function demoInventory() {
  const b = box("Inventario de 4 espacios:"), out = el("p", "out"), list = el("div"); const inv = {}; const MAX = 4;
  const draw = () => { list.textContent = ""; const k = Object.keys(inv); k.forEach(n => list.appendChild(el("span", "slot", n + " x" + inv[n]))); out.textContent = "Espacios usados: " + k.length + " de " + MAX + "."; };
  const o = el("div", "opts");
  ["Poción", "Llave", "Espada", "Escudo", "Mapa"].forEach(n => o.appendChild(btn("Recoger " + n, () => { if (!inv[n] && Object.keys(inv).length >= MAX) { out.textContent = "Inventario lleno: no cabe " + n + "."; return; } inv[n] = (inv[n] || 0) + 1; draw(); })));
  o.appendChild(btn("Vaciar", () => { Object.keys(inv).forEach(k => delete inv[k]); draw(); })); b.append(o, list, out); draw(); return b;
}
function demoNpc() {
  const b = box("Estado del NPC:"), t = el("div", "track"), pl = el("span", "dot pl"), np = el("span", "dot np"); t.append(pl, np);
  let m = "patrulla", x = 20, d = 1; const o = el("div", "opts"), out = el("p", "out", "Patrullando.");
  [["Patrullar", "patrulla", "Patrullando entre dos puntos."], ["Seguir", "sigue", "Siguiendo al jugador."], ["Escapar", "huye", "Escapando del jugador."]].forEach(([l, k, s]) => o.appendChild(btn(l, () => { m = k; out.textContent = s; })));
  setInterval(() => { if (m === "patrulla") { x += d * .6; if (x > 40 || x < 8) d *= -1; } else if (m === "sigue") x += x < 46 ? 1 : x > 54 ? -1 : 0; else x = Math.min(96, Math.max(4, x + (x >= 50 ? 1.2 : -1.2))); np.style.left = x + "%"; }, 40);
  b.append(t, o, out); return b;
}
const DEMOS = { cache: demoCache, lod: demoLod, threads: demoThreads, aabb: demoAabb, controls: demoControls, particles: demoParticles, inventory: demoInventory, npc: demoNpc };

MODULOS.forEach(m => {
  const sec = el("section", "mod " + m.cls); sec.id = m.id;
  const inner = el("div", "inner"), bt = el("button", "mod-btn"); bt.type = "button"; bt.setAttribute("aria-expanded", "false"); bt.setAttribute("aria-controls", m.id + "-p");
  bt.append(el("span", "", m.nombre), el("span", "ic", "\u25BC"));
  const panel = el("div", "panel"); panel.id = m.id + "-p"; const wrap = el("div"), pin = el("div", "panel-in");
  pin.appendChild(el("p", "intro", m.intro));
  m.unidades.forEach(u => {
    const un = el("div", "unit"); un.appendChild(el("h2", "", u.u)); const g = el("div", "grid");
    u.t.forEach(([h, txt, d]) => { const c = el("article", "card"); c.append(el("h3", "", h), el("p", "", txt)); c.appendChild(typeof d === "string" ? DEMOS[d]() : demoChoices(d)); g.appendChild(c); });
    un.appendChild(g); pin.appendChild(un);
  });
  wrap.appendChild(pin); panel.appendChild(wrap); inner.append(bt, panel); sec.appendChild(inner); app.appendChild(sec);
  const toggle = v => { v = v ?? !panel.classList.contains("open"); panel.classList.toggle("open", v); bt.setAttribute("aria-expanded", v); };
  bt.onclick = () => toggle();
  document.querySelectorAll('.jump a[href="#' + m.id + '"]').forEach(a => a.addEventListener("click", () => toggle(true)));
});

/* ---------- Simulación de física del hero ---------- */
(function () {
  const cv = document.getElementById("game"), ctx = cv.getContext("2d"), W = cv.width, H = cv.height, R = 11, CEL = 30;
  const nEl = document.getElementById("n"), cEl = document.getElementById("chk"), gb = document.getElementById("gridBtn");
  let bolas = [], usarGrid = false;
  const col = ["#4aa8ff", "#e0b53a", "#35d6a5", "#ff5d73", "#cfe3ff"];
  const crear = (x, y) => { if (bolas.length < 160) bolas.push({ x, y, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 3, c: col[bolas.length % 5] }); };
  cv.addEventListener("pointerdown", e => { const r = cv.getBoundingClientRect(); crear((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height); });
  cv.addEventListener("pointermove", e => { if (e.buttons) { const r = cv.getBoundingClientRect(); crear((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height); } });
  gb.onclick = () => { usarGrid = !usarGrid; gb.textContent = "Cuadrícula espacial: " + (usarGrid ? "encendida" : "apagada"); };
  document.getElementById("fill").onclick = () => { for (let i = 0; i < 40; i++) crear(20 + Math.random() * (W - 40), 20 + Math.random() * 100); };
  document.getElementById("clear").onclick = () => { bolas = []; };
  let chk;
  function par(a, b) {
    chk++; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d > 0 && d < 2 * R) { const nx = dx / d, ny = dy / d, pen = (2 * R - d) / 2; a.x -= nx * pen; a.y -= ny * pen; b.x += nx * pen; b.y += ny * pen;
      const dv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (dv < 0) { a.vx += dv * nx; a.vy += dv * ny; b.vx -= dv * nx; b.vy -= dv * ny; } }
  }
  function paso() {
    chk = 0;
    bolas.forEach(b => { b.vy += .15; b.x += b.vx; b.y += b.vy; if (b.x < R || b.x > W - R) { b.x = Math.min(W - R, Math.max(R, b.x)); b.vx *= -.95; } if (b.y > H - R) { b.y = H - R; b.vy *= -.85; b.vx *= .995; } if (b.y < R) { b.y = R; b.vy *= -1; } });
    if (usarGrid) {
      const g = new Map(); bolas.forEach((b, i) => { b.i = i; const k = Math.floor(b.x / CEL) * 1000 + Math.floor(b.y / CEL); (g.get(k) || g.set(k, []).get(k)).push(b); });
      bolas.forEach(a => { const cx = Math.floor(a.x / CEL), cy = Math.floor(a.y / CEL);
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const l = g.get((cx + i) * 1000 + cy + j); if (l) l.forEach(b => { if (b.i > a.i) par(a, b); }); } });
    } else for (let i = 0; i < bolas.length; i++) for (let j = i + 1; j < bolas.length; j++) par(bolas[i], bolas[j]);
  }
  function loop() {
    paso(); ctx.fillStyle = "#08142f"; ctx.fillRect(0, 0, W, H);
    if (usarGrid) { ctx.strokeStyle = "rgba(120,170,255,.12)"; for (let i = 0; i < W; i += CEL) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, H); ctx.stroke(); } for (let j = 0; j < H; j += CEL) { ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(W, j); ctx.stroke(); } }
    bolas.forEach(b => { ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, b.y, R, 0, 7); ctx.fill(); });
    nEl.textContent = bolas.length; cEl.textContent = chk; requestAnimationFrame(loop);
  }
  for (let i = 0; i < 25; i++) crear(20 + Math.random() * (W - 40), 20 + Math.random() * 100);
  loop();
})();
