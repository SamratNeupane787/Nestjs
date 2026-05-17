import { Controller, Get, Param, ParseIntPipe, Post, Query ,DefaultValuePipe, Body, ValidationPipe, Patch} from "@nestjs/common";
import { UsersService } from "./users.service";

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  @Get()
  getUsers() {
    return this.userService.getAllUsers();
  }


  // @Post()
  // createUser(@Body() user:CreatUserDto) {
  //   return this.userService.createUser(user);
  // }



}