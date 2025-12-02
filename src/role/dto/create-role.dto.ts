import { ApiProperty } from "@nestjs/swagger";

export class CreateRoleDto {
    @ApiProperty({ example: 'Admin', description: 'Nom du role' })
    role_name: string;
    @ApiProperty({ example: 'Administarteur des utilisateurs', description: 'Description du role' })
    role_description: string;
}
