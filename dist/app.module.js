"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const causes_module_1 = require("./modules/causes/causes.module");
const donations_module_1 = require("./modules/donations/donations.module");
const volunteers_module_1 = require("./modules/volunteers/volunteers.module");
const events_module_1 = require("./modules/events/events.module");
const blogs_module_1 = require("./modules/blogs/blogs.module");
const testimonials_module_1 = require("./modules/testimonials/testimonials.module");
const media_module_1 = require("./modules/media/media.module");
const contact_module_1 = require("./modules/contact/contact.module");
const health_controller_1 = require("./health.controller");
const auth_module_1 = require("./modules/auth/auth.module");
const core_1 = require("@nestjs/core");
const jwt_auth_guard_1 = require("./modules/auth/jwt-auth.guard");
const config_1 = require("@nestjs/config");
const path_1 = require("path");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true, // Make config available everywhere
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: 'postgres',
                    url: configService.get('DATABASE_URL'),
                    // autoLoadEntities: true,
                    entities: [(0, path_1.join)(__dirname, '**', '*.entity.{ts,js}')],
                    synchronize: true,
                }),
            }),
            auth_module_1.AuthModule,
            causes_module_1.CausesModule,
            donations_module_1.DonationsModule,
            volunteers_module_1.VolunteersModule,
            events_module_1.EventsModule,
            blogs_module_1.BlogsModule,
            testimonials_module_1.TestimonialsModule,
            media_module_1.MediaModule,
            contact_module_1.ContactModule
        ],
        controllers: [health_controller_1.HealthController],
        providers: [{ provide: core_1.APP_GUARD, useClass: jwt_auth_guard_1.JwtAuthGuard }]
    })
], AppModule);
