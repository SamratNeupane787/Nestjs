import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from "class-validator";

export class CreatUserDto{
  @IsNumber()
  id!:number;

  @IsString({message: 'Name should be a string value'})
  @IsNotEmpty()
  @MinLength(3,{message:"Name should have minimum of 3 characters"})
  name!:string;

  @IsNumber()
  age!:number;
  
  @IsString()
  @IsOptional()
  gender!:string;

  @IsEmail({},{message: "Invalid Email Address "})
  email!:string;
  

  @IsBoolean()
  isMarried!: boolean;

  
}