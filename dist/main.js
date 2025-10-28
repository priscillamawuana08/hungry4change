"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
// import { join } from 'path';
const fs_1 = require("fs");
const typeorm_exception_filter_1 = require("./common/filters/typeorm-exception.filter");
function ensureDir(dir) { if (!(0, fs_1.existsSync)(dir))
    (0, fs_1.mkdirSync)(dir, { recursive: true }); }
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
        forbidNonWhitelisted: true,
        stopAtFirstError: true,
    }));
    app.useGlobalFilters(new typeorm_exception_filter_1.TypeOrmExceptionFilter());
    const port = Number(process.env.PORT) || 4000;
    const corsOrigin = process.env.CORS_ORIGIN || '*';
    app.enableCors({ origin: corsOrigin, credentials: true });
    // const uploadDir = process.env.UPLOAD_DIR || 'uploads';
    // ensureDir(join(process.cwd(), uploadDir));
    // app.use('/uploads', express.static(join(process.cwd(), uploadDir)));
    // app.use(json({ limit: '10mb' }));
    // app.use(urlencoded({ extended: true }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Hungry4Change API')
        .setDescription('JWT-protected API with uploads')
        .setVersion('1.2.1')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('/docs', app, document);
    await app.listen(port);
    console.log(`API: http://localhost:${port}`);
    console.log(`Docs: http://localhost:${port}/docs`);
}
if (require.main === module) {
    bootstrap();
}
bootstrap();
