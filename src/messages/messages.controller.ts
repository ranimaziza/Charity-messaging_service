import { Controller, Post, Get, Patch, Body, Param } from '@nestjs/common';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // 1️⃣ Envoyer un message
  @Post('send')
  async sendMessage(
    @Body('senderId') senderId: string,
    @Body('receiverId') receiverId: string,
    @Body('content') content: string,
  ) {
    return this.messagesService.sendMessage(senderId, receiverId, content);
  }

  // 2️⃣ Récupérer les messages reçus
  @Get('received/:userId')
  async getReceived(@Param('userId') userId: string) {
    return this.messagesService.getReceivedMessages(userId);
  }

  // 3️⃣ Récupérer une conversation entre deux users
  @Get('conversation/:user1/:user2')
  async getConversation(
    @Param('user1') user1: string,
    @Param('user2') user2: string,
  ) {
    return this.messagesService.getConversation(user1, user2);
  }

  // 4️⃣ Marquer un message comme lu
  @Patch('read/:id')
  async markAsRead(@Param('id') id: string) {
    return this.messagesService.markAsRead(id);
  }
}
