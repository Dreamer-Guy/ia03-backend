import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from '../services/user.service';
import { CreateUserDto } from '../dtos/create-user.dto';

@Controller('user')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post('register')
    async register(@Body() createUserDto: CreateUserDto) {
        const user = await this.usersService.create(createUserDto);
        return { message: 'User registered successfully', userId: user._id };
    }

    @Post('login')
    async login(@Body() createUserDto: CreateUserDto) {
        const user = await this.usersService.login(createUserDto);
        return {
            message: 'User logged in successfully',
            _id: user._id,
            email: user.email,
            createdAt: user.createdAt
        };
    }
}
