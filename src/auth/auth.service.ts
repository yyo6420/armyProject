import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signIn(
    username: string,
    password: string,
  ): Promise<{ accessToken: string }> {
    const user = await this.usersService.findUser(username);
    if (user?.password !== password) {
      throw new UnauthorizedException();
    }
    const payload = { subject: user.userId, username: user.username };
    return {
      accessToken: await this.jwtService.signAsync(payload),
    };
  }

  async signUp(username: string, password: string) {
    const user = await this.usersService.findUser(username);
    if (user) {
      throw new ConflictException('this username is already exists');
    }

    const newUser = await this.usersService.createUser(username, password);

    const responseUser = {
      id: newUser.userId,
      username: newUser.username,
      role: newUser.role,
    };
    return responseUser;
  }
}
