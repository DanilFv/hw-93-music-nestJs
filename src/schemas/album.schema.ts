import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Artist } from './artist.schema';

export type AlbumDocument = Album & Document;

@Schema()
export class Album {
    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    title: string;
    @Prop({
        type: Types.ObjectId,
        ref: 'Artist',
        required: true,
    })
    artist: Artist | Types.ObjectId;
    @Prop({
        type: Number,
        required: true,
        min: [1900, 'Release year cannot be earlier than 1900'],
        max: [
            new Date().getFullYear(),
            'Release year cannot be in the feature',
        ],
    })
    release_date: number;
    @Prop({
        type: String,
        default: null,
    })
    photo: string;
}

export const AlbumSchema = SchemaFactory.createForClass(Album);
