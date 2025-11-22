import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true }) 
export class Message extends Document {

  @Prop({ required: true })
  senderId: string;   // ID de l'utilisateur qui envoie le message

  @Prop({ required: true })
  receiverId: string; // ID de l'utilisateur qui reçoit le message

  @Prop({ required: true })
  content: string;    // Contenu du message texte

  @Prop({ default: false })
  read: boolean;      // pour savoir si le message a été lu
}

export const MessageSchema = SchemaFactory.createForClass(Message);
