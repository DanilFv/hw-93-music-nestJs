import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Album } from './album.schema';

export type TrackDocument = Track & Document;

@Schema()
export class Track {
    @Prop({
        type: String,
        trim: true,
        required: true,
    })
    title: string;
    @Prop({
        type: Types.ObjectId,
        ref: 'Album',
        required: true,
    })
    album: Album | Types.ObjectId;
    @Prop({
        type: String,
        default: null,
    })
    duration: string;
    @Prop({
        type: Number,
        required: true,
    })
    track_number: number;
}

export const TrackSchema = SchemaFactory.createForClass(Track);
