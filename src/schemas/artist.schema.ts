import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ArtistDocument = Artist & Document;

@Schema()
export class Artist {
    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
    })
    name: string;
    @Prop({
        type: String,
        default: null,
    })
    photo: string;
    @Prop({
        type: String,
        trim: true,
    })
    description?: string;
}

export const ArtistSchema = SchemaFactory.createForClass(Artist);
