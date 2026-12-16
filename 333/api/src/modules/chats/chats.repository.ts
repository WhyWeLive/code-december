import type { Database } from "bun:sqlite";
import type { ChatListItem, ChatType, MessageType } from "./chats.types";

export class ChatsRepository {
  constructor(private readonly database: Database) {}

  public init(): void {
    this.database.exec(`
      CREATE TABLE IF NOT EXISTS chats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstUserId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        secondUserId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        CHECK (firstUserId < secondUserId),
        UNIQUE (firstUserId, secondUserId)
      );

      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chatId INTEGER NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
        senderId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        content TEXT NOT NULL CHECK (length(trim(content)) BETWEEN 1 AND 4000),
        createdAt TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );

      CREATE INDEX IF NOT EXISTS chats_second_user ON chats(secondUserId);
      CREATE INDEX IF NOT EXISTS messages_chat_id ON messages(chatId, id);
    `);
  }

  public findByUser(userId: number): ChatListItem[] {
    type Row = ChatType & { partnerId: number; partnerTitle: string } & (
        | { messageId: null }
        | ({ messageId: number } & Pick<
            MessageType,
            "senderId" | "content" | "createdAt"
          >)
      );

    const rows = this.database
      .query<Row, [number]>(
        `
      SELECT c.id, c.firstUserId, c.secondUserId,
             u.id AS partnerId, u.title AS partnerTitle,
             m.id AS messageId, m.senderId, m.content, m.createdAt
      FROM chats c
      JOIN users u ON u.id = CASE WHEN c.firstUserId = ?1
        THEN c.secondUserId ELSE c.firstUserId END
      LEFT JOIN messages m ON m.id = (
        SELECT id FROM messages WHERE chatId = c.id ORDER BY id DESC LIMIT 1
      )
      WHERE c.firstUserId = ?1 OR c.secondUserId = ?1
      ORDER BY m.id DESC, c.id DESC
    `,
      )
      .all(userId);

    return rows.map((row) => ({
      id: row.id,
      firstUserId: row.firstUserId,
      secondUserId: row.secondUserId,
      partner: { id: row.partnerId, title: row.partnerTitle },
      lastMessage:
        row.messageId === null
          ? null
          : {
              id: row.messageId,
              chatId: row.id,
              senderId: row.senderId,
              content: row.content,
              createdAt: row.createdAt,
            },
    }));
  }

  public getOrCreate(userId: number, targetUserId: number) {
    const first = Math.min(userId, targetUserId);
    const second = Math.max(userId, targetUserId);

    return this.database.transaction(() => {
      const result = this.database
        .query(
          `
        INSERT INTO chats (firstUserId, secondUserId)
        SELECT ?, ? WHERE EXISTS (SELECT 1 FROM users WHERE id = ?)
        ON CONFLICT (firstUserId, secondUserId) DO NOTHING
      `,
        )
        .run(first, second, targetUserId);

      const chat = this.database
        .query<ChatType, [number, number]>(
          "SELECT * FROM chats WHERE firstUserId = ? AND secondUserId = ?",
        )
        .get(first, second);

      return { chat, created: result.changes === 1 };
    })();
  }

  public isMember(chatId: number, userId: number): boolean {
    return !!this.database
      .query(
        "SELECT 1 FROM chats WHERE id = ? AND ? IN (firstUserId, secondUserId)",
      )
      .get(chatId, userId);
  }

  public getMessages(chatId: number): MessageType[] {
    return this.database
      .query<MessageType, [number]>(
        "SELECT * FROM messages WHERE chatId = ? ORDER BY id",
      )
      .all(chatId);
  }

  public sendMessage(chatId: number, senderId: number, content: string) {
    return this.database
      .query<MessageType, [number, number, string]>(
        "INSERT INTO messages (chatId, senderId, content) VALUES (?, ?, ?) RETURNING *",
      )
      .get(chatId, senderId, content);
  }
}
