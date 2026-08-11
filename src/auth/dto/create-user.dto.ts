import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsEmail, IsEnum, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { ValidRoles } from '../interfaces';

export class CreateUserDto {

    @ApiProperty({ example: 'juan@empresa.com' })
    @IsString()
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Abc123!' })
    @IsString()
    @MinLength(6)
    @MaxLength(50)
    @Matches(
        /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'The password must have a Uppercase, lowercase letter and a number'
    })
    password: string;

    @ApiProperty({ example: 'Juan Pérez' })
    @IsString()
    @MinLength(1)
    fullName: string;

    @ApiProperty({ enum: ValidRoles, isArray: true, example: [ValidRoles.mailMasivo] })
    @IsArray()
    @ArrayNotEmpty({ message: 'Selecciona al menos un rol' })
    @IsEnum(ValidRoles, { each: true })
    roles: ValidRoles[];

}
