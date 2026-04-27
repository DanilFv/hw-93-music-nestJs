import {
    Body,
    Controller,
    Delete,
    Get,
    NotFoundException,
    Param,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Track, TrackDocument } from '../schemas/track.schema';
import { Model } from 'mongoose';
import { GetTracksFilterDto } from '../dtos/get-tracks.dto';
import { CreateTrackDto } from '../dtos/create-track.dto';
import { TokenAuthGuard } from '../auth/token-auth.guard';
import { PermitGuard } from '../auth/permit.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tracks')
export class TracksController {
    constructor(
        @InjectModel(Track.name)
        private trackModel: Model<TrackDocument>,
    ) {}
    @Get()
    async getAll(@Query() filterDto: GetTracksFilterDto) {
        if (filterDto.album) {
            return this.trackModel
                .find({ album: filterDto.album })
                .populate('album');
        }

        return this.trackModel.find().populate('album');
    }
    @Post()
    @UseGuards(TokenAuthGuard)
    async create(@Body() TrackDto: CreateTrackDto) {
        const newTrack = new this.trackModel({
            title: TrackDto.title,
            album: TrackDto.album,
            track_number: TrackDto.track_number,
            duration: TrackDto.duration,
        });

        const savedTrack = await newTrack.save();

        return {
            message: 'Track created',
            track: savedTrack,
        };
    }
    @Delete(':id')
    @Roles('admin')
    @UseGuards(TokenAuthGuard, PermitGuard)
    async delete(@Param('id') id: string) {
        const deleteTrack = await this.trackModel.findByIdAndDelete(id);

        if (!deleteTrack) {
            throw new NotFoundException('Track not found');
        }

        return { message: 'Track deleted' };
    }
}
