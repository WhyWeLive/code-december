import type { Database } from "bun:sqlite";
import { ChatsController } from "./chats.controller";
import { ChatsRepository } from "./chats.repository";

export class ChatsModule {
  private readonly repository: ChatsRepository;

  constructor(database: Database) {
    this.repository = new ChatsRepository(database);
  }

  public init() {
    this.repository.init();
    return new ChatsController(this.repository).routes();
  }
}
