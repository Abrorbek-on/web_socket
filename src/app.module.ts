import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessageGetawey } from './message.getawey';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService,MessageGetawey],
})
export class AppModule {}
