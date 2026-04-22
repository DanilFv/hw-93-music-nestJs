import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateArtistDto {
    @IsString()
    @IsNotEmpty({ message: 'Artist cannot be empty' })
    readonly name: string;

    @IsString()
    @IsOptional()
    readonly photo?: string | null;

    @IsString()
    @IsOptional()
    readonly description?: string;
}
