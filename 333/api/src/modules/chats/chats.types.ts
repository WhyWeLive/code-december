import z from "zod";
import { IDParamSchema } from "../application.types";

const idSchema = z.int().positive();

export const chatParamSchema = IDParamSchema.extend({
  id: IDParamSchema.shape.id.pipe(idSchema),
});

export const chatCreateSchema = z.strictObject({
  targetUserId: idSchema,
});

export const messageCreateSchema = z.strictObject({
  content: z
    .string()
    .trim()
    .min(1)
    .max(4000)
    .regex(/^[^\0]*$/),
});

export type ChatType = {
  id: number;
  firstUserId: number;
  secondUserId: number;
};

export type MessageType = {
  id: number;
  chatId: number;
  senderId: number;
  content: string;
  createdAt: string;
};

export type ChatListItem = ChatType & {
  partner: { id: number; title: string };
  lastMessage: MessageType | null;
};
