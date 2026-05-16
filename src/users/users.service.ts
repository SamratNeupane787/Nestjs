import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { AuthService } from "src/auth/auth.service";




@Injectable()
export class UsersService {
  constructor( private readonly authService: AuthService){}
  users: {
    id: number;
    name: string;
    email: string;
    age: number;
    gender: string;
    isMarried: boolean;
    password: string;
  }[] = [
    {
      id: 1,
      name: 'john',
      email: 'john@test.com',
      age: 28,
      gender: 'male',
      isMarried: true,
      password: 'test123@',
    },
    {
      id: 2,
      name: 'smith',
      email: 'smith@test.com',
      age: 22,
      gender: 'male',
      isMarried: false,
      password: 'test123@',
    },
    {
      id: 3,
      name: 'Samantha',
      email: 'samantha@test.com',
      age: 22,
      gender: 'female',
      isMarried: false,
      password: 'test123@',
    },
  ];

  getAllUsers() {
    if(this.authService.isAuthenticated){
      return this.users;
    }
    return 'You are not logged in'
  }

  getUserById(id: number) {
    return this.users.find((x) => x.id == id);
  }

  createUser(user: {
    id: number;
    name: string;
    age: number;
    email: string;
    gender: string;
    isMarried: boolean;
    password: string;
  }) {
    this.users.push(user);
  }
}