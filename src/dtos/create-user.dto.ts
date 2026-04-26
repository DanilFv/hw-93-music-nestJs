import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty({ message: 'Username cannot be empty' })
    @IsString()
    @MinLength(3, { message: 'Minimum 3 symbol' })
    username: string;

    @IsEmail({}, { message: 'Invalid email format' })
    @IsNotEmpty({ message: 'Email cannot be empty' })
    @IsString()
    email: string;

    @IsNotEmpty({ message: 'Password cannot be empty' })
    @IsString()
    @MinLength(3, { message: 'Minimum 3 symbol' })
    password: string;
}
