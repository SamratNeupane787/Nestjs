import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { AuthService } from "src/auth/auth.service";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreatUserDto } from "./dtos/create-user.dto";




@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>
  ){}
 
  async getAllUsers() {
    const allUsers = await this.userRepo.find();
    return{
      allUsers,
      message:"All users loaded"
    }
  }

  getUserById(id: number) {
    
  }

  // public async createUser(userDto:CreatUserDto){
  //   const emailExits = await this.userRepo.findOne({
  //     where:{
  //       email: userDto.email,
  //     }
  //   })

  //   if(emailExits){
  //     return "The user with given email already exist";
  //   }
  //   let newUser = await this.userRepo.create(userDto)
  //   newUser= await this.userRepo.save(newUser)
  //   if(newUser){
  //     return {
  //       data: newUser,
  //       message:"User created Successfully"
  //     }
  //   }
  // }
}