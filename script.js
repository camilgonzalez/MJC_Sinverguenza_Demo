/* ==========================================================================
   [SIN]VERGÜENZAS — Animaciones vinculadas al scroll

   1. AJUSTES       → lo único que necesitas tocar para cambiar los momentos
   2. Utilidades
   3. Composiciones → una función independiente por composición
   4. Barra de progreso de lectura
   5. Motor de scroll
   ========================================================================== */
(() => {
  'use strict';

  /* 1. AJUSTES
     ------------------------------------------------------------------------
     Cada momento es [inicio, fin] dentro del recorrido de su composición:
       0   = la composición comienza
       1   = la composición termina
     La DURACIÓN total (cuánto scroll ocupa) se cambia en styles.css,
     en la variable --c01-duracion. */
  const AJUSTES = {
    progreso: {
      tramoInicial: 0.055          // parte de la barra llena al comenzar
    },

    // COMPOSICIÓN 01: 0 = página arriba del todo · 1 = la gráfica se suelta
    c01: {
      aparecenCubiertos:    [0.08, 0.32],
      desaparecenManzanaYTenedor: [0.70, 0.80],
      replicasCuchillo:     [0.80, 0.99],  // se reparte entre las 5 réplicas
      superposicionReplicas: 0.4           // 0 = una a una · 1 = casi juntas
    }

    // ETAPA 2: c02, c03, c04 · ETAPA 3: c05, c06, c07, cierre
  };


  /* 2. UTILIDADES
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const limitar = (v) => Math.min(1, Math.max(0, v));

  /** Avance (0 a 1) de un momento, con entrada y salida suaves. */
  const tramo = (p, [inicio, fin]) => {
    const t = limitar((p - inicio) / (fin - inicio));
    return t * t * (3 - 2 * t);
  };

  const posicionEnPagina = (el) => el.getBoundingClientRect().top + window.scrollY;


  /* 3. COMPOSICIONES
     Cada una devuelve:
       seccion  → elemento que se observa para saber si está en pantalla
       medir    → calcula posiciones (al cargar y al cambiar el tamaño)
       dibujar  → pinta el estado que corresponde al scroll actual
       limpiar  → vuelve a la versión estática
     ------------------------------------------------------------------------ */

  /* ---- COMPOSICIÓN 01 — Manzana y cubiertos ---- */
  function composicion01() {
    const ajustes = AJUSTES.c01;
    const escena = $('c01-escena');
    const grafica = $('c01-grafica');
    const manzana = $('c01-manzana');
    const tenedor = $('c01-tenedor');
    const cuchillo = $('c01-cuchillo');
    // De derecha a izquierda: la primera réplica nace junto al cuchillo original
    const replicas = [...document.querySelectorAll('.c01-replica')].reverse();
    let final = 1;

    return {
      seccion: $('c01'),

      medir() {
        const topeFijo = parseFloat(getComputedStyle(grafica).top) || 0;
        final = posicionEnPagina(escena) + escena.offsetHeight - grafica.offsetHeight - topeFijo;
      },

      dibujar(scroll) {
        const p = limitar(scroll / final);
        const aparecen = tramo(p, ajustes.aparecenCubiertos);
        const salen = tramo(p, ajustes.desaparecenManzanaYTenedor);

        cuchillo.style.opacity = aparecen;
        tenedor.style.opacity = aparecen * (1 - salen);
        manzana.style.opacity = 1 - salen;

        // Reparte el momento de las réplicas en turnos consecutivos
        const [inicio, fin] = ajustes.replicasCuchillo;
        const s = ajustes.superposicionReplicas;
        const turno = (fin - inicio) / (1 + (replicas.length - 1) * (1 - s));
        replicas.forEach((replica, i) => {
          const desde = inicio + i * turno * (1 - s);
          replica.style.opacity = tramo(p, [desde, desde + turno]);
        });
      },

      limpiar() {
        [manzana, tenedor, cuchillo, ...replicas].forEach((el) => { el.style.opacity = ''; });
      }
    };
  }

  /* ---- COMPOSICIONES 02 a 07 y CIERRE: etapas 2 y 3 ---- */


  /* 4. BARRA DE PROGRESO DE LECTURA
     Se completa al llegar al final del relato, antes del footer.
     ------------------------------------------------------------------------ */
  function barraDeProgreso() {
    const relato = $('relato');
    const relleno = $('progreso-relleno');
    let final = 1;
    return {
      medir() {
        final = Math.max(1, posicionEnPagina(relato) + relato.offsetHeight - window.innerHeight);
      },
      dibujar(scroll) {
        const minimo = AJUSTES.progreso.tramoInicial;
        const avance = minimo + (1 - minimo) * limitar(scroll / final);
        relleno.style.transform = `translateX(${(avance - 1) * 100}%)`;
      }
    };
  }


  /* 5. MOTOR DE SCROLL
     IntersectionObserver indica qué composiciones están en pantalla y
     requestAnimationFrame las dibuja una vez por cuadro.
     ------------------------------------------------------------------------ */
  const raiz = document.documentElement;
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  const barra = barraDeProgreso();
  const composiciones = [composicion01()];
  const visibles = new Set();
  let cuadroPendiente = false;

  const animado = () => raiz.classList.contains('con-animacion');

  function dibujar(todas) {
    const scroll = window.scrollY;
    barra.dibujar(scroll);
    if (!animado()) return;
    composiciones.forEach((c) => { if (todas || visibles.has(c.seccion)) c.dibujar(scroll); });
  }

  function alDesplazar() {
    if (cuadroPendiente) return;
    cuadroPendiente = true;
    requestAnimationFrame(() => { cuadroPendiente = false; dibujar(false); });
  }

  function medirTodo() {
    barra.medir();
    if (animado()) composiciones.forEach((c) => c.medir());
    dibujar(true);
  }

  function cambiarModo() {
    raiz.classList.toggle('con-animacion', !movimientoReducido.matches);
    if (!animado()) composiciones.forEach((c) => c.limpiar());
    medirTodo();
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target); });
    // Al salir de pantalla, cada composición queda en su estado final exacto
    dibujar(true);
  });
  composiciones.forEach((c) => observador.observe(c.seccion));

  window.addEventListener('scroll', alDesplazar, { passive: true });
  window.addEventListener('resize', medirTodo);
  new ResizeObserver(medirTodo).observe($('relato'));
  movimientoReducido.addEventListener('change', cambiarModo);
  medirTodo();
})();
