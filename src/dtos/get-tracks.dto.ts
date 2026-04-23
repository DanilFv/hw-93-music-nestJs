import { IsMongoId, IsOptional } from 'class-validator';

export class GetTracksFilterDto {
    @IsOptional()
    @IsMongoId({ message: 'Album is not found' })
    album?: string;
}
