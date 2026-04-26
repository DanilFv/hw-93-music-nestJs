import {
    Body,
    Controller,
    Delete,
    Post,
    Request,
    UseGuards,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from '../dtos/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { Request as ExpressRequest } from 'express';
import { TokenAuthGuard } from '../auth/token-auth.guard';

@Controller('users')
export class UserController {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<UserDocument>,
    ) {}
    @Post()
    async register(@Body() UserDto: CreateUserDto) {
        const newUser: UserDocument = new this.userModel({
            username: UserDto.username,
            email: UserDto.email,
            password: UserDto.password,
        });
        newUser.generateToken();
        const user = await newUser.save();

        return {
            message: 'Account successfully registered',
            user: user,
        };
    }
    @UseGuards(AuthGuard('local'))
    @Post('sessions')
    async login(@Request() req: ExpressRequest & { user: UserDocument }) {
        const user = req.user as UserDocument;
        user.generateToken();
        await user.save();
        return {
            message: 'You are logged in',
            user: user,
        };
    }
    @UseGuards(TokenAuthGuard)
    @Delete('sessions')
    async logout(@Request() req: ExpressRequest & { user: UserDocument }) {
        const user = req.user;
        user.token = '';
        await user.save();

        return { message: 'Logged out' };
    }
}
