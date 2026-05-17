import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, minLength, MinLength } from "class-validator";

export class CreatUserDto {
  @IsString({ message: 'First Name should be a string value' })
  @IsNotEmpty()
  @MinLength(3, { message: 'First Name should have minimum of 3 characters' })
  @MaxLength(100)
  firstName!: string;

  @IsString({ message: 'Last Name should be a string value' })
  @IsNotEmpty()
  @MinLength(3, { message: 'Last Name should have minimum of 3 characters' })
  @MaxLength(100)
  lastName!: string;

  @IsString()
  @IsOptional()
  gender!: string;

  @IsEmail({}, { message: 'Invalid Email Address ' })
  @IsNotEmpty()
  @MaxLength(100)
  username!: string;

  @IsEmail({}, { message: 'Invalid Email Address ' })
  @IsNotEmpty()
  @MaxLength(100)
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Minimum 8 characters' })
  @MaxLength(100)
  password!: string;
}