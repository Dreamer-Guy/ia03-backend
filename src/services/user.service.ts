import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from '../schemas/user.schema';
import { CreateUserDto,LoginUserDto } from '../dtos/create-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const { email, password } = createUserDto;

        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const createdUser = new this.userModel({ email, password: hashedPassword });
        return createdUser.save();
    }

    async login(createUserDto: LoginUserDto): Promise<User> {
        const { email, password } = createUserDto;

        const existingUser = await this.userModel.findOne({ email });
        if (!existingUser) {
            throw new BadRequestException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            throw new BadRequestException('Invalid email or password');
        }

        return existingUser;
    }
}
