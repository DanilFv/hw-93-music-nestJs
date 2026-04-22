import {
    Body,
    Controller,
    Delete,
    Get,
    NotFoundException,
    Param,
    Post,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Artist, ArtistDocument } from '../schemas/artist.schema';
import { Model } from 'mongoose';
import { CreateArtistDto } from '../dtos/create-artist.dto';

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
    async create(@Body() artistDto: CreateArtistDto) {
        const newArtist = new this.artistModel({
            name: artistDto.name,
            description: artistDto.description,
            photo: artistDto.photo,
        });
        const savedArtist = await newArtist.save();

        return {
            message: 'Artists Created!',
            artist: savedArtist,
        };
    }
    @Delete(':id')
    async delete(@Param('id') id: string) {
        const deleteArtist = await this.artistModel.findByIdAndDelete(id);

        if (!deleteArtist) {
            throw new NotFoundException('Artist not found!');
        }

        return { message: 'Artist has been deleted!' };
    }
}
