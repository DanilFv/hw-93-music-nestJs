import {
    Body,
    Controller,
    Delete,
    Get,
    NotFoundException,
    Param,
    Post,
    Query,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Album, AlbumDocument } from '../schemas/album.schema';
import { Model } from 'mongoose';
import { GetAlbumsFilterDto } from '../dtos/get-albums.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'node:crypto';
import { extname } from 'path';
import { CreateAlbumDto } from '../dtos/create-album.dto';
import { TokenAuthGuard } from '../auth/token-auth.guard';
import { PermitGuard } from '../auth/permit.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('albums')
export class AlbumsController {
    constructor(
        @InjectModel(Album.name)
        private albumModel: Model<AlbumDocument>,
    ) {}
    @Get()
    async getAll(@Query() filterDto: GetAlbumsFilterDto) {
        if (filterDto.artist) {
            return this.albumModel
                .find({ artist: filterDto.artist })
                .populate('artist');
        }

        return this.albumModel.find().populate('artist');
    }
    @Get(':id')
    async getOne(@Param('id') id: string) {
        const album = await this.albumModel.findById(id).populate('artist');

        if (!album) {
            throw new NotFoundException('Album not found');
        }

        return album;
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
        @Body() albumDto: CreateAlbumDto,
        @UploadedFile() file: Express.Multer.File,
    ) {
        const newAlbum = new this.albumModel({
            title: albumDto.title,
            artist: albumDto.artist,
            release_date: Number(albumDto.release_date),
            photo: file ? `/uploads/${file.filename}` : null,
        });
        const savedAlbum = await newAlbum.save();

        return {
            message: 'Album created',
            album: savedAlbum,
        };
    }
    @Delete(':id')
    @Roles('admin')
    @UseGuards(TokenAuthGuard, PermitGuard)
    async delete(@Param('id') id: string) {
        const deleteAlbum = await this.albumModel.findByIdAndDelete(id);

        if (!deleteAlbum) {
            throw new NotFoundException('Album not found');
        }

        return { message: 'Album deleted' };
    }
}
