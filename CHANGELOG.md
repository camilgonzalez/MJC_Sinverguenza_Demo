# Registro de iteraciones

**Proyecto:** [SIN]VERGÜENZAS
**Relato:** «Una corrida de cerco a la moral», por María José Clunes
**Prototipo:** scrollytelling funcional, mobile first (mesa de trabajo de 390 px)

Este documento registra en orden cronológico el proceso de prototipado, testeo y corrección. Las fechas corresponden a la hora de Chile. Las observaciones provienen de los testeos de navegación realizados durante el proceso; no se registró la cantidad de participantes ni los dispositivos utilizados.

| Iteración | Fecha | Foco | Versión en Git |
|---|---|---|---|
| 1 | 12 de diciembre de 2026 | Maquetación editorial y primera animación | `e700b65` |
| 2 | 12 de diciembre de 2026 | Anclaje central y animación de todas las composiciones | Sin commit propio; incluida en la iteración 3 |
| 3 | 13 de diciembre de 2026 | Ritmo, interacción y diagramación | Commit que incorpora este archivo |

---

## Iteración 1. Maquetación editorial y primera animación

**Fecha:** 12 de diciembre de 2026

### Objetivo
Traducir el wireframe de alta fidelidad a una página web funcional, con el relato completo maquetado y la primera composición animada.

### Observaciones de testeo
No aplica: es la versión inicial, anterior al primer testeo.

### Decisiones de diseño e interacción
- Sitio estático en HTML, CSS y JavaScript, sin librerías externas.
- El scroll controla el avance de las animaciones, que se pueden revertir al subir. No se usan temporizadores ni se bloquea el desplazamiento.
- La página se adapta al ancho del teléfono. En escritorio conserva la composición móvil en una columna centrada.
- Se incluye una versión estática para quienes prefieren reducir el movimiento o navegan sin JavaScript.

### Implementación
- Maquetación completa del relato, la cabecera, la barra de progreso y el footer.
- Animación de la composición 01: manzana, cubiertos y multiplicación de cuchillos.
- Las composiciones 02 a 07 quedaron maquetadas, sin animación.

### Verificaciones técnicas (Chrome)
- Comparación con el wireframe a 390 px: diferencias de 1 a 5 px en la ubicación de los bloques.
- Sin desborde horizontal ni recursos faltantes entre 320 y 1440 px.

### Pendiente de validación al cierre
- Prueba en un teléfono real.
- Posible muaré en la trama de la manzana izquierda de la composición 02.

---

## Iteración 2. Anclaje central de las composiciones

**Fecha:** 12 de diciembre de 2026

### Objetivo
Reformular el comportamiento de las animaciones a partir del primer testeo de navegación y del wireframe actualizado.

### Observaciones del testeo
- Algunas animaciones comenzaban mientras la composición todavía se desplazaba por la pantalla, lo que dificultaba la concentración y la observación de las transformaciones.
- Faltaba la frase destacada en morado que antecede al párrafo «La frase, además de su contundencia…».

### Decisiones de diseño e interacción
- El centro de la pantalla funciona como un escenario temporal para cada composición.
- Cada escena tiene tres etapas: entrada hasta el centro, transformación en posición fija y liberación.
- El texto y las transformaciones gráficas no compiten al mismo tiempo por la atención.

### Correcciones implementadas
- **Anclaje central de las composiciones animadas**, calculado sobre el área visible bajo la cabecera.
- Sistema de escenas reutilizable, con duración y momentos ajustables por composición.
- Animación de las composiciones 02 a 07 y del cierre.
- Incorporación de la cita de Bertolt Brecht y de su línea punteada.
- Crédito de la pintura a todo el ancho, según el wireframe actualizado.

### Verificaciones técnicas (Chrome)
- Escenas centradas en anchos de 320 a 1440 px.
- Animaciones reversibles al subir.
- Sin desborde horizontal.

### Pendiente de validación al cierre
- Ritmo de cada escena, en especial la portada y la balanza.
- Estabilidad del centro en el teléfono cuando se oculta la barra del navegador.
- Safari y dispositivos móviles reales.

---

## Iteración 3. Ritmo, interacción y diagramación

**Fecha:** 13 de diciembre de 2026

### Objetivo
Realizar la última ronda de correcciones del relato a partir del último testeo y del wireframe actualizado, conservando la secuencia narrativa y el anclaje central.

### Observaciones del testeo
- En general, las animaciones funcionaban, respetaban la secuencia narrativa y ocurrían en el centro de la pantalla.
- Las animaciones eran demasiado sensibles al scroll: un movimiento pequeño producía muchas transformaciones. La portada avanzaba demasiado rápido.
- La línea que sigue a la cita de Brecht aparecía con un fundido, sin construirse.
- Los primeros bloques de lectura acumulaban demasiado texto en pantalla.
- Aparecía un fondo blanco rectangular mientras se partía la manzana.
- Las parejas de palabras terminaban con distancias distintas, en una composición escalonada.
- El cierre de Adán y Eva se mezclaba con el bloque de lectura siguiente.
- El movimiento de la balanza era rápido, brusco y repetitivo.
- La reflexión final necesitaba mayor protagonismo.

### Decisiones de diseño e interacción
- **Diferenciar el ritmo de lectura del ritmo de las animaciones:** los textos avanzan con el scroll natural y las transformaciones gráficas requieren más recorrido.
- Dar un momento propio a cada bloque de lectura y a cada composición.
- Dar a la balanza un carácter delicado y contemplativo, que sugiera tensión entre ambos elementos. Es la única composición donde texto y movimiento ocurren a la vez, por su relación narrativa.
- Conservar el anclaje central de la iteración 2 y no intervenir el footer.

### Correcciones implementadas

**Generales**
- **Recursos y punteados:** nuevos SVG del cuchillo y el tenedor. Las líneas punteadas hechas en código se ajustaron al grosor del wireframe.
- **Recorrido de scroll:** aumentó la distancia necesaria para completar cada transformación.

| Composición | Antes* | Ahora* |
|---|---|---|
| 01. Manzana y cubiertos | 120 | 210 |
| 02. Manzana partida y mordida | 110 | 170 |
| 03. Primero hay que comer | 65 | 100 |
| 04. Fronteras | 60 | 95 |
| 05. Adán y Eva | 70 | 140 |
| 06. Privado / Público | 90 | 140 |
| 07. Balanza | 150 | 300 |
| Cierre | 60 | 130 |

\* Porcentaje del alto de la pantalla: 100 equivale a desplazarse una pantalla completa.

- **Pies de imagen:** estilo general de 8 px con interlineado de 11 px, sin numeración de figuras, con la fuente en cursiva en una línea independiente.

**Por composición**
- **Portada:** la línea en L que acompaña la cita de Bertolt Brecht se construye punto a punto con el scroll, desde arriba y luego en horizontal.
- **Separación de lectura:** «La moral también es una forma de privilegio» entra cuando el párrafo anterior ya salió de la pantalla.
- **Manzana partida:** se reemplazó el recorte recto, causa probable del rectángulo observado, por uno que sigue el contorno de la manzana. Se comprobó que las imágenes no tienen fondo blanco incorporado.
- **Fronteras:** las cuatro parejas de palabras terminan con el mismo ancho total y los mismos márgenes. Las líneas ocupan el espacio disponible.
- **Adán y Eva:** pintura, fragmento y párrafo forman el estado final de la escena, que permanece quieto para su lectura. El texto siguiente entra cuando la composición ya salió de la pantalla.
- **Balanza:** primero cae el dinero y luego la manzana, con la balanza quieta. Después de una pausa, se inclina suavemente (máximo 3,5°) mientras aparece el texto. Cada caída ocupa el doble de scroll que el balanceo.
- **Cierre:** más espacio negativo antes y después de la reflexión final, y mayor permanencia en el centro. La etiqueta de demo aparece después.

### Verificaciones técnicas (Chrome)
Realizadas en Chrome de escritorio, simulando distintos tamaños de pantalla.

- Sin errores de JavaScript ni recursos faltantes.
- Escenas centradas a 390 px. Revisión adicional de composiciones seleccionadas a 320, 360, 430 y 1440 px.
- Todas las escenas vuelven a su estado inicial al retroceder.
- Sin desborde horizontal en los tamaños revisados.
- Versión estática comparada con el wireframe actualizado a 390 px.

### Pendiente de validación

**En dispositivos móviles reales**
- Ritmo de las animaciones al desplazarse con el dedo.
- Estabilidad del centro cuando se oculta la barra del navegador.
- Desaparición del rectángulo blanco en la composición de las manzanas.
- Muaré en la trama de la manzana izquierda.
- Legibilidad de los pies de imagen a 8 px.

**En Safari (iPhone y Mac)**
- Funcionamiento general: todavía no se ha probado en este navegador.

**Contenido**
- El wireframe actualizado muestra «SÍGUENOS» e «Ig: @proyectosinverguenzas» en el footer. La página conserva la versión anterior, por la indicación de no modificarlo.
