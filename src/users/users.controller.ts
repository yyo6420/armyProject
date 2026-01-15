import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { User, UsersService } from './users.service';
import { Roles } from 'src/auth/auth.decorator';
import { Role } from 'src/auth/auth.role';
import { AuthGuard, RolesGuard } from 'src/auth/auth.guard';
import { promises } from 'dns';
import { permission } from 'process';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}
  @Get()
  usersWelcome(): string {
    return 'Welcome to users module';
  }

  @Get('all')
  async getAllUsers(): Promise<User[]> {
    return this.usersService.findAllusers();
  }

  @Get(':username')
  async findUserByName(@Param('username') username: string): Promise<User> {
    const foundUser = await this.usersService.findUser(username);
    if (!foundUser) {
      throw new NotFoundException('error');
    }

    return {
      id: foundUser.userId,
      username: foundUser.username,
      role: foundUser.role,
    };
  }

  @Post()
  @Roles(Role.COMMANDER)
  async createUser(@Body() usersService: UsersService) {
    this.usersService.createUser(usersService.username, usersService.password);
  }
}
