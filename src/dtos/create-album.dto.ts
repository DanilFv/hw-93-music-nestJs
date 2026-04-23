import {
    IsInt,
    IsMongoId,
    IsNotEmpty,
    IsOptional,
    IsString,
    Max,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAlbumDto {
    @IsNotEmpty({ message: 'Title cannot be empty' })
    @IsString()
    readonly title: string;

    @IsNotEmpty({ message: 'Artist cannot be empty' })
    @IsMongoId()
    readonly artist: string;

    @IsNotEmpty({ message: 'Date cannot be empty' })
    @Type(() => Number)
    @IsInt()
    @Min(1900, { message: 'Release year must be after 1900' })
    @Max(new Date().getFullYear(), {
        message: 'Release cannot be in the future',
    })
    readonly release_date: number;

    @IsOptional()
    @IsString()
    readonly photo?: string;
}
