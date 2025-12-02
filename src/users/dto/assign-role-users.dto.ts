import { ApiProperty } from "@nestjs/swagger";

export class AssignRoleDto {
    @ApiProperty({ type: 'array', items: { type: 'number' } })
    role_ids: number[];
}