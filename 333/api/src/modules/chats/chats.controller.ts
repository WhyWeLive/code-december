import { Hono } from "hono";
import type { ApplicationEnviroment } from "../application.types";
import { ApplicationValidator } from "../application.validator";
import type { ChatsRepository } from "./chats.repository";
import {
  chatCreateSchema,
  chatParamSchema,
  messageCreateSchema,
} from "./chats.types";

export class ChatsController {
  constructor(private readonly repository: ChatsRepository) {}

  public routes() {
    return new Hono<ApplicationEnviroment & { Variables: { chatId: number } }>()
      .get("/", (c) => {
        const chats = this.repository.findByUser(c.get("user").id);
        return c.json({ success: true, data: chats });
      })
      .post(
        "/",
        ApplicationValidator.validate("json", chatCreateSchema),
        (c) => {
          const { targetUserId } = c.req.valid("json");
          const userId = c.get("user").id;

          if (userId === targetUserId) {
            return c.json(
              { success: false, error: "Cannot chat with yourself" },
              400,
            );
          }

          const { chat, created } = this.repository.getOrCreate(
            userId,
            targetUserId,
          );
          if (!chat) {
            return c.json({ success: false, error: "User not found" }, 404);
          }

          return c.json({ success: true, data: chat }, created ? 201 : 200);
        },
      )
      .use("/:id/messages", async (c, next) => {
        const result = chatParamSchema.safeParse(c.req.param());
        if (!result.success) {
          return ApplicationValidator.onValidate(result, c);
        }
        const { id } = result.data;
        if (!this.repository.isMember(id, c.get("user").id)) {
          return c.json({ success: false, error: "Chat not found" }, 404);
        }
        c.set("chatId", id);
        await next();
      })
      .get("/:id/messages", (c) => {
        const id = c.get("chatId");
        return c.json({ success: true, data: this.repository.getMessages(id) });
      })
      .post(
        "/:id/messages",
        ApplicationValidator.validate("json", messageCreateSchema),
        (c) => {
          const id = c.get("chatId");
          const { content } = c.req.valid("json");
          const message = this.repository.sendMessage(
            id,
            c.get("user").id,
            content,
          );
          if (!message) {
            return c.json(
              { success: false, error: "Message creation failed" },
              500,
            );
          }
          return c.json({ success: true, data: message }, 201);
        },
      );
  }
}
