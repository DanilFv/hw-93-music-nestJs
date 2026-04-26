import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { randomUUID } from 'crypto';
import { Document } from 'mongoose';
import * as argon2 from 'argon2';

export interface UserMethods {
    generateToken: () => void;
    checkPassword: (password: string) => Promise<boolean>;
}

export type UserDocument = User & Document & UserMethods;

@Schema()
export class User {
    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
    })
    username: string;
    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
    })
    email: string;
    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    password: string;
    @Prop({
        type: String,
        required: true,
        trim: true,
        default: 'user',
        enum: ['admin', 'user'],
    })
    role: string;
    @Prop({
        type: String,
        required: true,
    })
    token: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.methods.generateToken = function () {
    this.token = randomUUID();
};

UserSchema.methods.checkPassword = function (password: string) {
    return argon2.verify(this.password, password);
};

UserSchema.pre<UserDocument>('save', async function () {
    if (!this.isModified('password')) return;

    try {
        this.password = await argon2.hash(this.password);
    } catch (e) {
        throw new Error('Error hashing password');
    }
});

UserSchema.set('toJSON', {
    transform: (_doc, ret) => {
        const { email, username, token } = ret;
        return { email, username, token };
    },
});
