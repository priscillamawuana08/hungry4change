"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCauseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_cause_dto_1 = require("./create-cause.dto");
class UpdateCauseDto extends (0, swagger_1.PartialType)(create_cause_dto_1.CreateCauseDto) {
}
exports.UpdateCauseDto = UpdateCauseDto;
