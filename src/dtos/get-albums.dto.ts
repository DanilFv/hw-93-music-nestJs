import { IsMongoId, IsOptional } from 'class-validator';

export class GetAlbumsFilterDto {
    @IsOptional()
    @IsMongoId({ message: 'Artist is not found' })
    artist?: string;
}
