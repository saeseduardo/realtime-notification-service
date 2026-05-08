# Microservicio de Notificaciones en Tiempo Real

Microservicio construido con NestJS para recibir eventos desde otros sistemas mediante Webhooks HTTP o RabbitMQ y distribuirlos por WebSockets, correo electrónico o notificaciones push.

## Por qué estas tecnologías

- **NestJS**: elegido por su arquitectura modular, inyección de dependencias nativa y soporte oficial para microservicios. Esto facilita testing unitario, separación de responsabilidades y evolución hacia una arquitectura distribuida.
- **RabbitMQ**: usado como transporte asíncrono para desacoplar productores de eventos del servicio de notificaciones.
- **Socket.io**: permite comunicación bidireccional en tiempo real con clientes web/mobile y manejo simple de rooms por usuario.
- **Redis Pub/Sub**: usado mediante el adapter oficial de Socket.io para escalar WebSockets horizontalmente entre múltiples instancias.
- **Class-validator**: garantiza contratos estrictos de entrada en Webhooks y mensajes RabbitMQ.
- **Winston**: logging estructurado en JSON, apto para agregadores como ELK, Datadog, Grafana Loki o CloudWatch.
- **Docker Compose**: reduce fricción de ejecución local incluyendo app, Redis, RabbitMQ y MailHog.

## Arquitectura

```text
External Systems
   | HTTP Webhook / RabbitMQ event
   v
NestJS Notification Service
   | validates DTOs
   | dispatches by channel
   +--> Socket.io Gateway --> Redis Adapter --> Connected clients
   +--> Email Provider -----> SMTP/MailHog
   +--> Push Provider ------> FCM/APNs adapter placeholder
```

## Ejecutar con Docker

```bash
docker compose up --build
```

Servicios disponibles:

- **API HTTP**: `http://localhost:3000`
- **Healthcheck**: `GET http://localhost:3000/health`
- **RabbitMQ Management**: `http://localhost:15672` (`guest` / `guest`)
- **MailHog UI**: `http://localhost:8025`
- **Redis**: `localhost:6379`

## Enviar una notificación por Webhook

```bash
curl -X POST http://localhost:3000/webhooks/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "eventId": "4b06b3bb-2d9a-4959-938e-2466e85654f2",
    "type": "invoice.paid",
    "title": "Pago confirmado",
    "message": "Tu factura fue pagada correctamente.",
    "channels": ["websocket", "email", "push"],
    "recipient": {
      "userId": "2b9341bd-77a7-48c9-bd9a-83f9e61da1f0",
      "email": "user@example.com",
      "pushToken": "demo-push-token"
    },
    "metadata": {
      "invoiceId": "INV-001"
    }
  }'
```

## Cliente WebSocket de ejemplo

Conectarse al namespace `/notifications` y suscribirse al room del usuario:

```js
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000/notifications');

socket.emit('subscribe', {
  userId: '2b9341bd-77a7-48c9-bd9a-83f9e61da1f0',
});

socket.on('notification', (payload) => {
  console.log('Notification received:', payload);
});
```

## RabbitMQ

El microservicio escucha eventos con pattern `notification.created` en la cola configurada por `RABBITMQ_QUEUE`.

Variables relevantes:

- **`RABBITMQ_URL`**: URL de conexión AMQP.
- **`RABBITMQ_QUEUE`**: cola durable para consumir eventos.
- **`REDIS_URL`**: conexión Redis para Socket.io adapter.
- **`SMTP_HOST` / `SMTP_PORT`**: servidor SMTP para correo.

## Validación estricta

El DTO `NotificationEventDto` aplica:

- **UUIDs válidos** para `eventId` y `recipient.userId`.
- **Canales permitidos** mediante enum `websocket`, `email`, `push`.
- **Decorador personalizado** `@HasAtLeastOneChannel()`.
- **Whitelist y forbidNonWhitelisted** global para rechazar propiedades no esperadas.

## Logging, monitoreo y errores en producción

La estrategia recomendada es:

- **Logs JSON** con Winston para facilitar indexación en ELK, Loki, Datadog o CloudWatch.
- **Correlation IDs** en una evolución productiva para rastrear eventos end-to-end entre productores, RabbitMQ y consumidores WebSocket/email/push.
- **Dead Letter Queue** para mensajes RabbitMQ fallidos en vez de descartarlos definitivamente.
- **Métricas** como tasa de entrega, latencia por canal, errores SMTP, reconexiones Redis y cantidad de clientes WebSocket.
- **Alertas** ante aumento de `nack`, errores Redis, caída de RabbitMQ o degradación SMTP.

## CI/CD

El workflow de GitHub Actions ejecuta en cada push o pull request:

- **Instalación reproducible** con `npm ci`.
- **Lint** con ESLint.
- **Tests con coverage** usando Jest.
- **SonarCloud** para análisis de calidad y cobertura.

Para SonarCloud debes configurar:

- **`SONAR_TOKEN`** en GitHub Secrets.
- **`sonar.projectKey` y `sonar.organization`** en `sonar-project.properties`.

## Scripts locales

```bash
npm install
npm run start:dev
npm run test
npm run test:cov
npm run lint
npm run build
```

## Próximas mejoras productivas

- **Proveedor real push**: integrar Firebase Cloud Messaging o APNs.
- **Plantillas email**: agregar Handlebars/MJML para emails transaccionales.
- **Persistencia**: guardar estado de entrega por canal en PostgreSQL o MongoDB.
- **DLQ y reintentos**: políticas de retry exponencial para canales externos.
- **Autenticación WebSocket**: validar JWT antes de permitir suscripciones a rooms.
