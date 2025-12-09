"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateUserDto {
    user_first_name;
    user_last_name;
    user_password;
    user_email;
    user_phone;
    user_status;
    user_roles;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "John", description: "User first name" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "user_first_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Doe", description: "User last name" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "user_last_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "password", description: "User password" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "user_password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "john.doe@example.com", description: "User email" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "user_email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "1234567890", description: "User phone" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "user_phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, required: false, description: "User status" }),
    __metadata("design:type", Boolean)
], CreateUserDto.prototype, "user_status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: [1, 2], required: false, description: "Role IDs" }),
    __metadata("design:type", Array)
], CreateUserDto.prototype, "user_roles", void 0);
//# sourceMappingURL=create-user.dto.js.map