import { Injectable } from "@nestjs/common";




@Injectable()
export class UsersService {
  users: {
    id: number;
    name: string;
    email: string;
    age: number;
    gender: string;
    isMarried: boolean;
  }[] = [
    {
      id: 1,
      name: 'john',
      email: 'john@test.com',
      age: 28,
      gender: 'male',
      isMarried: true,
    },
    {
      id: 2,
      name: 'smith',
      email: 'smith@test.com',
      age: 22,
      gender: 'male',
      isMarried: false,
    },
    {
      id: 3,
      name: 'Samantha',
      email: 'samantha@test.com',
      age: 22,
      gender: 'female',
      isMarried: false,
    },
  ];

  getAllUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find((x) => x.id == id);
  }

  createUser(user: {
    id: number;
    name: string;
    age: number;
    email:string;
    gender: string;
    isMarried: boolean;
  }) {
    this.users.push(user);
  }
}