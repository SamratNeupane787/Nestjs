import { IsDate, IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateProfileDto {
  @IsString({ message: 'first name should be a string value' })
  @IsOptional()
  @MinLength(3, { message: 'firstname should have minimum of 3 characters' })
  @MaxLength(24)
  firstName?: string;

  @IsString({ message: 'last name should be a string value' })
  @IsOptional()
  @MinLength(3, { message: 'last name should have minimum of 3 characters' })
  @MaxLength(24)
  lastName?: string;

  @IsString()
  @IsOptional()
  gender?: string;

  @IsDate()
  @IsOptional()
  dateofBirth?: Date;

  @IsString()
  @IsOptional()
  bio?:string

  @IsString()
  @IsOptional()
  profileImg?: string;

}