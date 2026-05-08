"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    const config = app.get(config_1.ConfigService);
    const logger = new common_1.Logger('Bootstrap');
    app.enableCors({ origin: config.get('CORS_ORIGIN', '*') });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [config.getOrThrow('RABBITMQ_URL')],
            queue: config.get('RABBITMQ_QUEUE', 'notifications.events'),
            queueOptions: { durable: true },
        },
    });
    await app.startAllMicroservices();
    await app.listen(config.get('PORT', 3000));
    logger.log(`HTTP/WebSocket server running on port ${config.get('PORT', 3000)}`);
    logger.log(`RabbitMQ consumer listening on ${config.get('RABBITMQ_QUEUE')}`);
}
void bootstrap();
//# sourceMappingURL=main.js.map