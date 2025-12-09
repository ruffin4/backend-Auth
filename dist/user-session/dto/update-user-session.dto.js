"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserSessionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_user_session_dto_1 = require("./create-user-session.dto");
class UpdateUserSessionDto extends (0, swagger_1.PartialType)(create_user_session_dto_1.CreateUserSessionDto) {
}
exports.UpdateUserSessionDto = UpdateUserSessionDto;
//# sourceMappingURL=update-user-session.dto.js.map