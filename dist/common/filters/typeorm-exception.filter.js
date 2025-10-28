"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeOrmExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let TypeOrmExceptionFilter = class TypeOrmExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse();
        const err = exception.driverError || {};
        // Postgres specific
        if (err.code === '23505') {
            return res.status(common_1.HttpStatus.CONFLICT).json({ message: 'Duplicate value violates unique constraint' });
        }
        if (err.code === '23502') {
            return res.status(common_1.HttpStatus.BAD_REQUEST).json({ message: `Missing required field: ${err.column || 'unknown'}` });
        }
        return res.status(common_1.HttpStatus.BAD_REQUEST).json({ message: 'Invalid request', detail: err.detail || String(exception) });
    }
};
exports.TypeOrmExceptionFilter = TypeOrmExceptionFilter;
exports.TypeOrmExceptionFilter = TypeOrmExceptionFilter = __decorate([
    (0, common_1.Catch)(typeorm_1.QueryFailedError)
], TypeOrmExceptionFilter);
