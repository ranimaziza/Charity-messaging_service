import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Message, MessageSchema } from './schemas/message.schema';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { HttpModule } from '@nestjs/axios';



@Module({
  imports: [
    HttpModule,
    
    MongooseModule.forFeature([
      { name: Message.name, schema: MessageSchema }
    ])
  ],
  providers: [MessagesService],
  controllers: [MessagesController],
})
export class MessagesModule {}
