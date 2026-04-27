import {
    Body,
    Controller,
    Delete,
    Get,
    NotFoundException,
    Param,
    Post,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Artist, ArtistDocument } from '../schemas/artist.schema';
import { Model } from 'mongoose';
import { CreateArtistDto } from '../dtos/create-artist.dto';
import { diskStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'node:crypto';
import { extname } from 'path';
import { TokenAuthGuard } from '../auth/token-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { PermitGuard } from '../auth/permit.guard';

@Controller('artists')
export class ArtistsController {
    constructor(
        @InjectModel(Artist.name)
        private artistModel: Model<ArtistDocument>,
    ) {}
    @Get()
    async getAll() {
        return this.artistModel.find();
    }
    @Get(':id')
    async getOne(@Param('id') id: string) {
        const artist = await this.artistModel.findById(id);

        if (!artist) {
            throw new NotFoundException('Artist not found!');
        }

        return artist;
    }
    @Post()
    @UseGuards(TokenAuthGuard)
    @UseInterceptors(
        FileInterceptor('photo', {
            storage: diskStorage({
                destination: './public/uploads/',
                filename: (req, file, callback) => {
                    const uniqueId = randomUUID();
                    const fileExtName = extname(file.originalname);
                    callback(null, `${uniqueId}${fileExtName}`);
                },
            }),
        }),
    )
    async create(
        @Body() artistDto: CreateArtistDto,
        @UploadedFile() file: Express.Multer.File,
    ) {
        const newArtist = new this.artistModel({
            name: artistDto.name,
            description: artistDto.description,
            photo: file ? `/uploads/${file.filename}` : null,
        });
        const savedArtist = await newArtist.save();

        return {
            message: 'Artists Created!',
            artist: savedArtist,
        };
    }
    @Delete(':id')
    @Roles('admin')
    @UseGuards(TokenAuthGuard, PermitGuard)
    async delete(@Param('id') id: string) {
        const deleteArtist = await this.artistModel.findByIdAndDelete(id);

        if (!deleteArtist) {
            throw new NotFoundException('Artist not found!');
        }

        return { message: 'Artist has been deleted!' };
    }
}
