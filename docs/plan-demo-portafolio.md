# Plan de implementación: Voce AI para portafolio

## Objetivo

Ofrecer una demo pública que permita entender el producto en segundos, explorar opiniones de un restaurante ficticio y analizar una reseña propia con Gemini, sin registro, archivos ni configuración por parte del visitante.

**Estado general: preparación de producción y documentación en curso.** Las casillas se marcarán únicamente cuando la tarea esté implementada y verificada. El análisis del código identifica capacidades existentes, pero no certifica que el despliegue actual funcione.

## Experiencia final

1. El visitante abre la aplicación y encuentra datos de ejemplo claramente identificados.
2. Explora reseñas, métricas y temas del restaurante ficticio sin depender de una base de datos configurada por él.
3. Escribe o pega una reseña, selecciona una valoración y pulsa «Analizar».
4. Recibe sentimiento, temas y sugerencias generadas por IA, con estados claros de carga y error.
5. Puede probar otra reseña sin que su texto altere los datos compartidos de la demo.

## Punto de partida

- [x] Hay una interfaz de dashboard con vistas de reseñas, temas, insights e importación.
- [x] Existe un conjunto local de reseñas de ejemplo.
- [x] Hay código para importar CSV a PostgreSQL mediante Prisma, con validación y detección de duplicados.
- [x] Existe un servicio de análisis con Gemini y una acción para analizar individualmente reseñas guardadas.
- [ ] Verificar el funcionamiento de estas capacidades en el entorno de despliegue.
- [x] Actualizar el README para reflejar el código y los límites actuales.

**Limitaciones observadas:** las rutas antiguas de datos usan una organización fija (`cosmo`) y están deshabilitadas en producción; el dashboard utiliza datos de ejemplo. Existe un formulario de texto libre con Gemini que funciona localmente; su activación pública sigue pendiente de configuración y verificación.

## Fase 1 — Demo accesible y coherente

**Objetivo:** que el visitante pueda explorar el producto en cuanto entra, incluso sin base de datos.

- [x] Definir el recorrido inicial y una indicación visible de que el negocio y sus datos son de ejemplo.
- [ ] Usar un conjunto de ejemplo coherente en las vistas principales y asegurar que la demo no dependa de credenciales del visitante ni de una base de datos disponible.
- [ ] Identificar claramente las métricas e insights de ejemplo; evitar presentar datos simulados como resultados del texto ingresado por el visitante.
- [ ] Revisar navegación, estados vacíos, idioma y visualización en móvil y escritorio.

**Terminada cuando:** una persona abre la URL y puede explorar datos de ejemplo coherentes sin iniciar sesión, subir archivos ni configurar servicios.

## Fase 2 — Probar una reseña con IA

**Objetivo:** demostrar la capacidad principal con una interacción breve.

- [x] Añadir un punto de entrada visible para «Probar análisis» y un formulario con comentario y valoración de 1 a 5 estrellas.
- [x] Crear un endpoint de análisis de texto libre que reutilice el servicio Gemini existente, mantenga la clave exclusivamente en el servidor y no requiera guardar la reseña.
- [ ] Validar en el servidor los tipos y límites de entrada; definir límites concretos de texto y frecuencia de uso.
- [x] Mostrar sentimiento, temas y sugerencias con estados de carga, error y opción de probar de nuevo.
- [x] Mantener el resultado aislado de los datos compartidos y aclarar que el texto se envía al proveedor de IA para su análisis; pedir que no se incluyan datos sensibles.
- [ ] Comprobar respuestas vacías o malformadas, ausencia de clave y errores del proveedor sin mostrar detalles internos al visitante.

**Terminada cuando:** una reseña válida produce un resultado real de Gemini y una falla o entrada inválida muestra un mensaje comprensible sin modificar la demo compartida.

## Fase 3 — Protección y publicación

**Objetivo:** que la demo sea razonablemente segura y estable para acceso público.

- [ ] Proteger los endpoints públicos que invoquen Gemini, incluido el endpoint existente, con límites de uso aplicados en servidor y adecuados al entorno de despliegue. Un contador en memoria por instancia no es suficiente como límite fiable en un despliegue distribuido.
- [x] Revisar las rutas existentes de importación y análisis para evitar escrituras o consumo público no deseado; restringirlas o desactivarlas en la demo si no son necesarias.
- [ ] Configurar límites de gasto o cuotas disponibles en el proveedor y revisar las variables de entorno sin exponer secretos.
- [ ] Ejecutar lint y build; probar manualmente navegación, análisis exitoso, validación, límite de uso y fallo del proveedor.
- [ ] Configurar el despliegue y verificar los recorridos sobre la URL pública, incluida una prueba real de Gemini si hay credenciales y cuota disponibles.

**Decisión actual:** la demo no utiliza PostgreSQL para controlar el uso. Se apoya en las cuotas del proyecto de Gemini y muestra un mensaje si el proveedor devuelve un error de cuota. No existe un límite propio por visitante ni un máximo diario fijado por la aplicación: un visitante podría agotar la cuota compartida. Verificar el nivel gratuito y las cuotas de Gemini, así como las protecciones disponibles en Vercel, antes de habilitar el acceso público.

Para activar la función en producción se necesitan `GEMINI_API_KEY` y `ENABLE_PUBLIC_DEMO_ANALYSIS=true`. La activación permanece deshabilitada por defecto. Los endpoints antiguos de escritura y análisis siguen deshabilitados en producción.

**Terminada cuando:** la demo pública funciona de extremo a extremo y sus rutas de IA y escritura tienen controles adecuados. Si faltan credenciales o despliegue, registrar explícitamente qué queda sin verificar.

## Fase 4 — Presentación para portafolio

**Objetivo:** explicar el problema y mostrar el trabajo de forma honesta.

- [x] Actualizar el README con propuesta de valor, enlace a la demo, instrucciones locales, variables de entorno y límites conocidos.
- [x] Diferenciar qué es dato de ejemplo y qué se genera en tiempo real; describir las capacidades implementadas sin prometer integraciones inexistentes.
- [ ] Actualizar capturas si la interfaz cambió y documentar las decisiones técnicas relevantes.
- [ ] Realizar una última revisión del recorrido completo desde la perspectiva de una persona que visita el proyecto por primera vez.

**Terminada cuando:** el repositorio y la demo explican el mismo estado del producto y permiten evaluar el proyecto sin ayuda.

## Fuera del alcance de esta entrega

- Conexión con Google Business Profile, Tripadvisor u otras plataformas.
- Registro de usuarios, organizaciones reales y producto multiempresa.
- Sincronización automática, análisis masivo, alertas y publicación de respuestas.
- Convertir el CSV en el recorrido obligatorio o construir una plataforma de producción completa.

Estas opciones quedan abiertas para una etapa posterior si el proyecto recibe interés o surge una necesidad concreta.

## Orden, tiempo y seguimiento

Orden recomendado: **Fase 1 → Fase 2 → Fase 3 → Fase 4**. El diseño de los controles de uso debe considerarse desde la fase 2 y quedar verificado antes de publicar.

Estimación inicial: **2 a 5 días de trabajo**, sujeta a la configuración actual del despliegue, el proveedor y los ajustes que aparezcan durante la implementación. No incluye esperas por credenciales o servicios externos.

Al cerrar cada fase, actualizar las casillas y registrar abajo qué se terminó, cómo se verificó y qué bloqueos siguen abiertos.

### Registro de avances

| Fecha | Avance | Verificación o pendiente |
| --- | --- | --- |
| 2026-12-14 | Plan creado a partir de la revisión del código. | Pendiente implementar y verificar las fases. |
| 2026-12-14 | Fase 1 en curso: resumen y reseñas usan los datos locales de la demo; aviso visible de datos ficticios; importación retirada de la navegación pública. | Build y TypeScript correctos. Pendiente verificar la experiencia en navegador, incluido móvil. La importación existente queda en el código. |
| 2026-12-14 | Ajustados indicadores, textos y controles sin función en el resumen. | Lint y build correctos; la página local responde HTTP 200. Sigue pendiente la revisión visual e interactiva en escritorio y móvil. |
| 2026-12-14 | Revisado el overview: retirados controles sin función y sustituido el bloque repetitivo por el tema más mencionado con acceso a Argomenti. Aclarados gráfico y criterios de reseñas prioritarias. | Lint y build correctos. Pendiente comprobar visualmente e interactuar con la demo en escritorio y móvil. |
| 2026-12-14 | Revisadas reseñas, temas e insights: corregidos estados de ejemplo, evidencias, etiquetas y aclarada la revisión temporal. | Lint y build correctos. Continúa pendiente la comprobación visual e interactiva en escritorio y móvil. |
| 2026-12-14 | El usuario revisó los cambios y confirmó que se ven bien. Se inició la fase 2 con formulario y análisis de texto separado de la demo. | Lint y build correctos; una entrada inválida devuelve 400 y una reseña válida devolvió 200 con Gemini en desarrollo local. La prueba está deshabilitada en producción hasta contar con límites de uso compartidos; falta comprobar visualmente el recorrido y la vista móvil. |
| 2026-12-14 | El usuario confirmó la visualización móvil del formulario. Mejorados el estado de carga y el manejo de errores; desactivadas en producción las rutas antiguas de importación y análisis. | Lint y build correctos; en una ejecución local de producción, el formulario devuelve 503 y las rutas antiguas 403. Pendiente implementar y verificar el límite compartido antes de habilitar la IA pública. |
| 2026-12-14 | Implementado contador compartido en PostgreSQL y migración, con activación explícita en producción. | Lint y build correctos; verificado que un fallo de base de datos devuelve 503. Pendiente probar la migración, los límites y la concurrencia con PostgreSQL antes de activar la demo pública. |
| 2026-12-14 | Se sustituyó la propuesta del contador por las cuotas de Gemini para evitar dependencia de Supabase. | La activación pública sigue deshabilitada hasta comprobar la configuración y las protecciones disponibles. |
| 2026-12-14 | Cerradas en producción las rutas antiguas de lectura; limitado el tamaño real de las solicitudes; actualizado el README. | Lint, build y tres pruebas automatizadas correctas. Las rutas antiguas de lectura devolvieron 403 en una ejecución local de producción. Pendiente comprobar la configuración y el despliegue público. |
