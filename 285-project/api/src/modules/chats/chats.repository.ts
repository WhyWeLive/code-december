import { Database } from "bun:sqlite";

export class ChatsRepository {
  constructor(private readonly database: Database) {}

  public init(): void {
    this.database.run(`
        CREATE TABLE IF NOT EXISTS chats (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            firstMemberId INTEGER NOT NULL,
            secondMemberId INTEGER NOT NULL,
            FOREIGN KEY (firstMemberId) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (secondMemberId) REFERENCES users(id) ON DELETE CASCADE
        );
    `);

    this.database.run(`
        CREATE TABLE IF NOT EXISTS chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            content TEXT NOT NULL,

            chatId INTEGER NOT NULL,
            authorId INTEGER NOT NULL,

            FOREIGN KEY (chatId) REFERENCES chats(id) ON DELETE CASCADE,
            FOREIGN KEY (authorId) REFERENCES users(id) ON DELETE CASCADE
        );
    `);
  }
}
