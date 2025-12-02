import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ example: "John", description: "User first name" })
  user_first_name: string;

  @ApiProperty({ example: "Doe", description: "User last name" })
  user_last_name: string;

  @ApiProperty({ example: "password", description: "User password" })
  user_password: string;

  @ApiProperty({ example: "john.doe@example.com", description: "User email" })
  user_email: string;

  @ApiProperty({ example: "1234567890", description: "User phone" })
  user_phone: string;

  @ApiProperty({ example: true, required: false, description: "User status" })
  user_status?: boolean;

  @ApiProperty({ example: [1, 2], required: false, description: "Role IDs" })
  user_roles?: number[];
}