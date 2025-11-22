import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/messaging_db'),
    MessagesModule,
  ],
})
export class AppModule {}
