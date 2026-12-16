import type { ApplicationEnviroment } from "./application.types";
import { ChatsModule } from "./chats/chats.module";
import { Hono } from "hono";
import { UsersModule } from "./users/users.module";
import { PostsModule } from "./posts/posts.module";
import { Database } from "bun:sqlite";

export class ApplicationModule {
  private readonly server: Hono<ApplicationEnviroment>;
  private readonly database: Database;
  private readonly users: UsersModule;
  private readonly posts: PostsModule;
  private readonly chats: ChatsModule;

  constructor(database = new Database("platform.sqlite")) {
    this.server = new Hono<ApplicationEnviroment>();
    this.database = database;
    this.database.run("PRAGMA foreign_keys = ON");
    this.users = new UsersModule(this.database);
    this.posts = new PostsModule(this.database);
    this.chats = new ChatsModule(this.database);
  }

  public init(): ApplicationModule {
    const { authRouter, usersRouter, validate } = this.users.init();
    const postsRouter = this.posts.init();

    this.server.use('*', validate);

    this.server.route("/api/users", usersRouter);
    this.server.route("/api/auth", authRouter);
    this.server.route("/api/posts", postsRouter);
    this.server.route("/api/chats", this.chats.init());

    this.server.route("/posts", postsRouter);

    return this;
  }

  public start(): Hono<ApplicationEnviroment> {
    return this.server;
  }
}
