# Customer Feedback Intelligence — UX y wireframes del MVP

## Objetivo de experiencia

La aplicación está pensada para el propietario de una pastelería o cafetería, no para un analista de datos. Al entrar debe poder responder rápidamente:

1. ¿Cómo nos valoran los clientes?
2. ¿Qué está mejorando o empeorando?
3. ¿Qué problema requiere atención ahora?
4. ¿Qué reseñas respaldan esa conclusión?
5. ¿Qué acción concreta conviene tomar?

## Navegación principal

| Sección | Pregunta que responde |
|---|---|
| Overview | ¿Qué está pasando en general? |
| Reviews | ¿Qué dijeron exactamente los clientes? |
| Topics | ¿Cómo se comporta cada aspecto del negocio? |
| Insights | ¿Qué patrones detectó la plataforma y qué conviene hacer? |
| Imports | ¿Qué datos se cargaron y se analizaron correctamente? |

La navegación lateral permanece visible en escritorio y se convierte en menú desplegable en móvil.

## Elementos globales

- Selector de periodo: últimos 30 días, mes actual, mes anterior o rango personalizado.
- Comparación automática con el periodo anterior equivalente.
- Indicador de última actualización.
- Botón principal `Import reviews`.
- Selector de idioma de la interfaz, inicialmente italiano e inglés.
- Acceso al perfil y configuración del negocio.

Los filtros de periodo afectan Overview, Topics e Insights. Reviews conserva además filtros propios.

---

## 1. Overview

### Propósito

Ofrecer un resumen ejecutivo de la experiencia del cliente y dirigir al propietario hacia los problemas que requieren revisión.

### Contenido

#### Encabezado

- Saludo y nombre del negocio.
- Periodo seleccionado.
- Texto breve: `Ecco cosa dicono i clienti questo mese`.

#### Indicadores principales

| Indicador | Valor de demo | Comparación |
|---|---:|---|
| Valoración media | 3,89 / 5 | vs. periodo anterior |
| Total de reseñas | 100 | variación porcentual |
| Opiniones positivas | 70 % | variación en puntos |
| Requieren atención | 17 | variación absoluta |

`Requieren atención` incluye reseñas negativas o con urgencia media/alta.

#### Insight prioritario

Una tarjeta destacada contiene:

- tipo: problema emergente, alerta, oportunidad o elogio;
- título breve;
- explicación en lenguaje natural;
- recomendación;
- cantidad de reseñas que lo respaldan;
- acción `Ver evidencias`.

Ejemplo:

> **Aumentan las demoras durante el almuerzo**  
> Las menciones negativas sobre tiempos de espera crecieron en junio y se concentran en el servicio de almuerzo. Revisa la distribución del personal entre las 12:00 y las 14:00.  
> Basado en 7 reseñas.

#### Gráficos

- Evolución semanal de valoración media y volumen de reseñas.
- Distribución de sentimiento: positivo, neutral, negativo.
- Temas más mencionados, ordenados por volumen.
- Problemas en aumento, con variación frente al periodo anterior.

#### Lista de atención

Máximo cinco reseñas recientes con:

- puntuación;
- fragmento del comentario;
- fuente y fecha;
- urgencia;
- temas;
- acción `Revisar`.

### Acciones

- Cambiar periodo.
- Abrir el detalle de una métrica.
- Ver las evidencias de un insight.
- Abrir una reseña urgente.
- Ir a la lista completa de reseñas.

### Wireframe

```text
┌─────────────────────────────────────────────────────────────┐
│ Overview                         [Periodo ▾] [Import reviews]│
│ Ecco cosa dicono i clienti questo mese                      │
├────────────┬────────────┬────────────┬───────────────────────┤
│ Rating     │ Reviews    │ Positive   │ Needs attention       │
│ 3.89       │ 100        │ 70%        │ 17                    │
├──────────────────────────────────┬──────────────────────────┤
│ Insight prioritario              │ Sentiment                │
│ Aumentano i tempi di attesa      │ Positive  ███████        │
│ Raccomandazione + evidenze       │ Neutral   ██             │
│ [Ver evidencias]                 │ Negative  ███            │
├──────────────────────────────────┼──────────────────────────┤
│ Rating y volumen por semana      │ Temas más mencionados    │
│                                  │                          │
├──────────────────────────────────┴──────────────────────────┤
│ Reseñas que requieren atención                 [Ver todas]  │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Reviews

### Propósito

Permitir buscar, filtrar y revisar el feedback original sin perder el contexto del análisis de IA.

### Contenido

#### Filtros

- búsqueda por texto;
- periodo;
- fuente: Google o Tripadvisor;
- puntuación;
- sentimiento;
- urgencia;
- tema;
- tipo de servicio;
- estado del análisis.

Los filtros activos aparecen como etiquetas removibles. Debe existir `Limpiar filtros`.

#### Tabla

| Columna | Contenido |
|---|---|
| Review | puntuación y fragmento |
| Source | Google o Tripadvisor |
| Date | fecha publicada |
| Sentiment | positivo, neutral, negativo o mixto |
| Topics | máximo dos etiquetas y contador adicional |
| Urgency | baja, media o alta |
| Status | analizada, pendiente o fallida |

La tabla permite ordenar por fecha, puntuación y urgencia.

#### Panel de detalle

Al seleccionar una fila se abre un panel lateral con:

- comentario original completo;
- metadatos de la reseña;
- resumen generado;
- sentimiento y confianza;
- temas con fragmentos de evidencia;
- productos mencionados;
- acción recomendada;
- borrador de respuesta;
- modelo, versión del prompt y fecha de análisis;
- acción futura `Volver a analizar`.

El borrador nunca se publica automáticamente.

### Estados importantes

- Sin resultados para los filtros actuales.
- Análisis pendiente.
- Análisis fallido con opción de reintento.
- Reseña sin texto, pero con puntuación.

### Wireframe

```text
┌─────────────────────────────────────────────────────────────┐
│ Reviews                                      [Import reviews]│
├─────────────────────────────────────────────────────────────┤
│ [Buscar...] [Periodo ▾] [Rating ▾] [Topics ▾] [Más filtros] │
│ Filtros: Negative ×  Lunch ×                [Limpiar]        │
├─────────────────────────────────────────────────────────────┤
│ Review              Source   Date    Topics       Urgency    │
│ ★★ Esperamos 40...  Google   14 Jun  Wait, order  Medium     │
│ ★★★★★ Ottimi...     TA       12 Jun  Product      Low        │
│ ...                                                         │
└─────────────────────────────────────────────────────────────┘
                                      ┌────────────────────────┐
                                      │ Detalle de reseña      │
                                      │ Texto original         │
                                      │ Análisis + evidencia   │
                                      │ Acción sugerida        │
                                      │ Borrador de respuesta  │
                                      └────────────────────────┘
```

---

## 3. Topics

### Propósito

Mostrar el rendimiento de cada aspecto del negocio y ayudar a diferenciar un problema aislado de una tendencia.

### Contenido

#### Resumen

- total de temas detectados;
- tema más elogiado;
- tema con más críticas;
- tema con mayor deterioro.

#### Matriz de temas

Cada tema muestra:

- número de menciones;
- porcentaje positivo, neutral y negativo;
- cambio frente al periodo anterior;
- valoración media de las reseñas relacionadas;
- pequeño gráfico de tendencia.

#### Detalle de tema

Al abrir un tema:

- evolución por semana;
- distribución por tipo de servicio;
- productos relacionados;
- frases o evidencias frecuentes;
- reseñas representativas;
- insight y acción sugerida.

Ejemplo: `Tiempo de espera` puede mostrar mayor negatividad en `lunch` que en `breakfast`.

### Acciones

- Ordenar por menciones, negatividad o deterioro.
- Filtrar por servicio y fuente.
- Abrir reseñas relacionadas.
- Navegar al insight asociado.

### Wireframe

```text
┌─────────────────────────────────────────────────────────────┐
│ Topics                              [Periodo ▾] [Servicio ▾] │
├───────────────┬───────────────┬─────────────────────────────┤
│ Más elogiado  │ Más criticado │ Mayor deterioro             │
│ Product       │ Waiting time  │ Order error                 │
├─────────────────────────────────────────────────────────────┤
│ Topic             Mentions  Sentiment       Change   Trend  │
│ Product quality   48        +82% positive   +4%      ╱╲╱    │
│ Waiting time      21        57% negative    +40%     ╱╱╱    │
│ Customer service  19        mixed           -5%      ╲╱─    │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Insights

### Propósito

Transformar patrones de datos en explicaciones, evidencias y acciones operativas.

### Tipos de insight

- Alerta.
- Problema emergente.
- Tendencia.
- Oportunidad.
- Elogio recurrente.

### Contenido de cada tarjeta

- estado y severidad;
- título;
- explicación;
- comparación numérica;
- servicio, tema o producto afectado;
- recomendación concreta;
- nivel de confianza;
- cantidad de evidencias;
- periodo analizado.

### Vista de detalle

- explicación completa;
- gráfico que demuestra el cambio;
- listado de reseñas de evidencia;
- fragmentos resaltados;
- límites de la conclusión;
- acción para marcar como revisado o descartado.

La interfaz debe distinguir siempre:

- **Dato calculado:** por ejemplo, `7 de 12 menciones fueron negativas`.
- **Interpretación de IA:** por ejemplo, `esto podría indicar un problema de organización`.
- **Recomendación:** por ejemplo, `revisar cobertura de personal al mediodía`.

### Estados

- Nuevo.
- Revisado.
- Descartado.

### Wireframe

```text
┌─────────────────────────────────────────────────────────────┐
│ Insights                [Todos ▾] [Severidad ▾] [Periodo ▾] │
├─────────────────────────────────────────────────────────────┤
│ ALERTA · Alta                                                │
│ Aumentan las demoras durante el almuerzo                    │
│ +40% vs. periodo anterior · 7 evidencias                    │
│ Recomendación: revisar organización entre 12:00 y 14:00.    │
│ [Ver análisis] [Marcar revisado]                            │
├─────────────────────────────────────────────────────────────┤
│ OPORTUNIDAD · Media                                         │
│ Las brioche al pistacchio reciben elogios recurrentes       │
│ [Ver análisis]                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Imports

### Propósito

Hacer transparente la carga de datos y permitir corregir problemas del CSV.

### Flujo de importación

1. Seleccionar o arrastrar el archivo CSV.
2. Validar columnas y mostrar una vista previa.
3. Confirmar correspondencia de campos.
4. Importar y detectar duplicados.
5. Analizar las reseñas.
6. Mostrar el resumen del resultado.

### Validaciones

- archivo CSV;
- columnas obligatorias;
- puntuación entre 1 y 5;
- fecha válida;
- fuente permitida;
- idioma y tipo de servicio permitidos;
- duplicados;
- filas sin comentario.

### Historial

| Columna | Contenido |
|---|---|
| Archivo | nombre del CSV |
| Fecha | momento de carga |
| Estado | pendiente, procesando, completado, con errores o fallido |
| Filas | válidas sobre totales |
| Duplicados | cantidad |
| Analizadas | progreso |

### Resultado

El usuario puede descargar un informe con las filas rechazadas y su motivo.

### Wireframe

```text
┌─────────────────────────────────────────────────────────────┐
│ Imports                                      [New import]    │
├─────────────────────────────────────────────────────────────┤
│ Arrastra tu CSV aquí o [Seleccionar archivo]                │
│ Columnas esperadas: source, rating, comment, published_at…   │
├─────────────────────────────────────────────────────────────┤
│ Archivo          Estado       Filas     Duplicados  Análisis│
│ reviews-demo.csv Completed    100/100   0           100/100 │
│ june-reviews.csv With errors  47/50     2           47/47   │
└─────────────────────────────────────────────────────────────┘
```

---

## Flujos principales

### Del problema a la evidencia

```mermaid
flowchart LR
    A["Overview"] --> B["Insight"]
    B --> C["Evidencias"]
    C --> D["Detalle de reseña"]
```

### De la importación al dashboard

```mermaid
flowchart LR
    A["Importar CSV"] --> B["Validar"]
    B --> C["Analizar"]
    C --> D["Actualizar métricas"]
```

## Reglas visuales iniciales

- El verde representa resultados positivos, no acciones principales.
- El rojo se reserva para alertas y urgencia alta.
- El amarillo indica atención o urgencia media.
- No depender solo del color: usar texto e iconos.
- Mostrar máximo cuatro KPIs principales en Overview.
- Evitar gráficos circulares cuando una barra o tendencia sea más clara.
- Cada gráfico debe permitir acceder a las reseñas que representa.
- Los textos generados por IA deben identificarse como tales.
- La interfaz debe funcionar primero en escritorio y mantenerse usable en tablet y móvil.

## Prioridad de construcción

### MVP obligatorio

1. Layout y navegación.
2. Overview con datos de demostración.
3. Reviews con filtros y panel de detalle.
4. Topics con tabla y detalle.
5. Insights con evidencias.
6. Imports con carga y validación del CSV.

### Después del MVP

- Configuración de temas.
- Respuestas a reseñas.
- Informes semanales por correo.
- Chat con los datos.
- Integraciones automáticas.

## Criterios de aceptación UX

- Un usuario nuevo identifica el principal problema del periodo en menos de un minuto.
- Puede llegar desde un insight hasta las reseñas que lo respaldan en dos acciones.
- Puede encontrar una reseña por tema, puntuación, fecha o urgencia.
- Comprende qué filas fallaron durante una importación y por qué.
- Puede diferenciar datos originales, cálculos e interpretaciones de IA.
- Ninguna recomendación se presenta sin evidencia asociada.

## Próximo paso

Crear wireframes visuales de mayor fidelidad para Overview y Reviews. Después de validarlos, definir identidad visual y componentes antes de iniciar el repositorio.
