import {
    IsInt,
    IsMongoId,
    IsNotEmpty,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTrackDto {
    @IsNotEmpty({ message: 'Title cannot be empty' })
    @IsString()
    readonly title: string;

    @IsNotEmpty({ message: 'Album cannot be empty' })
    @IsMongoId()
    readonly album: string;

    @IsNotEmpty({ message: 'Track number cannot be empty' })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    readonly track_number: number;

    @IsOptional()
    @IsString()
    readonly duration?: string;
}
