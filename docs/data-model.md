# Customer Feedback Intelligence — Modelo de datos del MVP

## Objetivo

El modelo separa tres clases de información:

1. **Datos originales:** lo que llega desde Google, Tripadvisor o un CSV.
2. **Resultados de IA:** clasificaciones y recomendaciones que pueden volver a generarse.
3. **Inteligencia agregada:** tendencias e insights respaldados por reseñas concretas.

Esta separación permite conservar el comentario original, comparar versiones del análisis y mostrar evidencias sin mezclar datos importados con conclusiones generadas.

## Entidades

| Entidad | Responsabilidad |
|---|---|
| `Organization` | Negocio que utiliza la plataforma |
| `User` | Propietario o usuario de la aplicación |
| `Membership` | Relación entre usuarios y organizaciones |
| `ImportBatch` | Registro de cada archivo CSV importado |
| `Review` | Reseña original y sus metadatos |
| `ReviewAnalysis` | Resultado versionado del análisis de IA |
| `Topic` | Catálogo controlado de categorías |
| `ReviewTopic` | Tema detectado en una reseña, con sentimiento y evidencia |
| `Insight` | Hallazgo agregado de un periodo |
| `InsightEvidence` | Reseñas que respaldan un insight |

## Flujo de datos

```mermaid
flowchart TD
    CSV["CSV importado"] --> Import["ImportBatch"]
    Import --> Review["Review original"]
    Review --> Analysis["ReviewAnalysis"]
    Analysis --> Topics["ReviewTopic"]
    Review --> Evidence["InsightEvidence"]
    Evidence --> Insight["Insight agregado"]
```

## Decisiones principales

### 1. La reseña original no se sobrescribe

`Review` conserva el texto, puntuación, fuente, idioma y fecha originales. Los resultados de IA viven en `ReviewAnalysis`, de modo que un cambio de prompt o modelo no altera el dato importado.

### 2. El análisis está versionado

Una reseña puede tener más de un análisis. Guardamos:

- proveedor y modelo;
- versión del prompt;
- estado del procesamiento;
- sentimiento y puntuación;
- urgencia;
- resumen, acción sugerida y respuesta sugerida;
- fecha, duración y error, cuando corresponda.

Esto permite demostrar buenas prácticas de IA y comparar resultados posteriormente.

### 3. Los temas usan un catálogo cerrado

Los temas iniciales serán:

| Código | Etiqueta |
|---|---|
| `product_quality` | Calidad del producto |
| `customer_service` | Atención |
| `waiting_time` | Tiempo de espera |
| `order_error` | Error en pedido |
| `price` | Precio |
| `cleanliness` | Limpieza |
| `atmosphere` | Ambiente |
| `availability` | Disponibilidad |
| `delivery_takeaway` | Delivery o recogida |
| `reservation_events` | Reservas y eventos |
| `food_safety` | Seguridad alimentaria |
| `product_information` | Información del producto |
| `other` | Otro |

`ReviewTopic` guarda también el sentimiento específico del tema, confianza y un fragmento de evidencia.

### 4. Cada insight debe tener evidencia

Un `Insight` no se considera publicable si no contiene registros en `InsightEvidence`. Cada evidencia enlaza con una reseña y puede incluir el fragmento que justifica el hallazgo.

Ejemplo:

> Los comentarios negativos sobre tiempos de espera aumentaron en junio y se concentran durante el almuerzo.

Ese insight debe enlazar con las reseñas sobre demoras que lo respaldan.

## Correspondencia con el CSV de demostración

| Campo CSV | Destino |
|---|---|
| `id` | `Review.externalId` |
| `source` | `Review.source` |
| `rating` | `Review.rating` |
| `comment` | `Review.comment` |
| `language` | `Review.language` |
| `published_at` | `Review.publishedAt` |
| `service_type` | `Review.serviceType` |
| `period` | No se almacena; se calcula desde `publishedAt` |

Los campos `expected_*` del archivo `reviews-ground-truth.json` son exclusivamente para pruebas. No forman parte de la base de datos de producción.

## Reglas del MVP

- `rating` debe estar entre 1 y 5.
- Una reseña se considera duplicada dentro de una organización si coincide `source + externalId`.
- Si no existe `externalId`, se podrá usar una huella del texto, fecha y puntuación durante la importación.
- El nombre del autor es opcional y no se necesita en el dataset de demostración.
- Una importación registra filas totales, procesadas, válidas, inválidas y duplicadas.
- El procesamiento de IA puede estar `pending`, `processing`, `completed` o `failed`.
- El dashboard consulta datos analizados, pero siempre permite abrir la reseña original.

## Qué dejamos fuera por ahora

- Integración automática con las APIs de Google y Tripadvisor.
- Publicación automática de respuestas.
- Gestión de inventario, ventas y turnos.
- Permisos complejos por sucursal.
- Facturación y planes de suscripción.

## Próximo paso

Usar este modelo para diseñar los wireframes del MVP: Overview, Reviews, Topics, Insights e Imports. Después se creará el repositorio Next.js y se incorporará el esquema Prisma.
