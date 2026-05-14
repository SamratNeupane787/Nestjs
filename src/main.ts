import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true, //this will ignore the extra porperty in the response
    forbidNonWhitelisted:true, //will show error this will blocck the data to pass to controller
    transform:true, //will conver the data being asigned to the dto
  }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
