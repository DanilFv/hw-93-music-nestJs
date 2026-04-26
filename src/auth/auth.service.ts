import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<UserDocument>,
    ) {}

    async validateUser(email: string, password: string) {
        const user = await this.userModel.findOne({ email });

        if (!user) return null;

        const isMatch = await user.checkPassword(password);

        if (!isMatch) return null;

        return user;
    }
}
