import { Controller, Get, Param, ParseIntPipe, Post, Query ,DefaultValuePipe, Body, ValidationPipe, Patch} from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreatUserDto } from "./dtos/create-user.dto";
import { UpdateUserDto } from "./dtos/update-user.dto";

@Controller('users')
export class UsersController {
  userService: UsersService;
  constructor() {
    this.userService = new UsersService();
  }

  @Get()
  getUsers(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    console.log(limit, page);
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: any) {
    const userService = new UsersService();
    console.log(typeof id);
    return userService.getUserById(id);
  }

  @Post()
  createUser(@Body() user:CreatUserDto) {
    // const user = {
    //   id: 3,
    //   name: 'johnny',
    //   age: 24,
    //   email:"johnny@test.com",
    //   gender: 'male',
    //   isMarried: false,
    // };
    // this.userService.createUser(user)
    return 'New user is created';
  }

  @Patch()
  updateUser(@Body() body: UpdateUserDto){

    console.log(body)
  }



}