import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Message } from './schemas/message.schema';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name) private messageModel: Model<Message>,
    private readonly httpService: HttpService,
  ) {}

  // 1️⃣ Envoyer un message
async sendMessage(senderId: string, receiverId: string, content: string) {

  // 1️⃣ Vérifier si l'expéditeur existe dans Spring Boot
  try {
    await firstValueFrom(
      this.httpService.get(`http://localhost:8081/api/users/${senderId}`)
    );
  } catch (error) {
    throw new NotFoundException(`Sender user ${senderId} not found in Spring Boot`);
  }

  // 2️⃣ Vérifier si le destinataire existe
  try {
    await firstValueFrom(
      this.httpService.get(`http://localhost:8081/api/users/${receiverId}`)
    );
  } catch (error) {
    throw new NotFoundException(`Receiver user ${receiverId} not found in Spring Boot`);
  }

  // 3️⃣ Enregistrer le message
  const newMessage = new this.messageModel({
    senderId,
    receiverId,
    content,
  });

  return newMessage.save();
}



  // 2️⃣ Récupérer tous les messages reçus par un utilisateur
  async getReceivedMessages(userId: string) {
    return this.messageModel.find({ receiverId: userId }).sort({ createdAt: 1 });
  }

  // 3️⃣ Récupérer la conversation entre deux personnes
  async getConversation(user1: string, user2: string) {
    return this.messageModel.find({
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
      ],
    }).sort({ createdAt: 1 }); // trier du plus ancien au plus récent
  }

  // 4️⃣ Marquer un message comme lu
  async markAsRead(messageId: string) {
    const message = await this.messageModel.findById(messageId);
    if (!message) {
      throw new NotFoundException('Message not found');
    }

    message.read = true;
    return message.save();
  }
}
