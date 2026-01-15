import { Injectable, NotFoundException } from '@nestjs/common';
import { Role } from 'src/auth/auth.role';

export type User = any;

@Injectable()
export class UsersService {
  username: string;
  password: string;
  role: Role.SOLDIER;
  private readonly users = [
    {
      userId: 1,
      username: 'john',
      password: 'changemedahuf',
      role: Role.SOLDIER,
    },
  ];

  async findAllusers() {
    return this.users;
  }

  async findUser(username: string): Promise<User | undefined> {
    return this.users.find((user) => user.username === username);
  }

  async createUser(username: string, password: string) {
    const newUser = {
      userId: this.users.length + 1,
      username: username,
      password: password,
      role: Role.SOLDIER,
    };

    this.users.push(newUser);

    return newUser;
  }
}
