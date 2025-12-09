"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const config_1 = require("@nestjs/config");
const user_seeder_1 = require("./users/user.seeder");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const userSeeder = app.get(user_seeder_1.UserSeeder);
    await userSeeder.seed();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Backend ITDC')
        .setDescription('Documentation des API ITDC')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const port = configService.get('APP_PORT') || 3000;
    await app.listen(port);
    console.debug(`Application is running on: http://localhost:${port}`);
    console.debug(`Documentation is running on: http://localhost:${port}/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map