import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { createTestClient } from "../../testing/test-client";
import { createJWT } from "../../utils/jwt";
import { ApplicationModule } from "../application.module";

describe("Личные чаты", () => {
  const bindings = { JWT_SECRET: "test-secret-for-chats" };
  const path = "/api/chats";
  const messages = path + "/1/messages";
  let database: Database;
  let client: ReturnType<typeof createTestClient>;
  let first: string, second: string, third: string;
  let previousSecret: string | undefined;

  beforeEach(async () => {
    previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = bindings.JWT_SECRET;
    database = new Database(":memory:");
    const app = new ApplicationModule(database).init().start();
    client = createTestClient(app, bindings);
    for (const id of [1, 2, 3]) {
      database.run("INSERT INTO users VALUES (?, 'User', ?, 'hash')", [
        id,
        id + "@example.com",
      ]);
    }
    first = await createJWT(bindings.JWT_SECRET, "1");
    second = await createJWT(bindings.JWT_SECRET, "2");
    third = await createJWT(bindings.JWT_SECRET, "3");
  });

  afterEach(() => {
    database.close();
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  });

  test("показывает только свои чаты и собеседника без приватных полей", async () => {
    expect((await client.get(path)).status).toBe(401);
    await client.post(path, { targetUserId: 2 }, first);
    expect(await (await client.get(path, third)).json()).toEqual({
      success: true,
      data: [],
    });
    for (const [token, partnerId] of [
      [first, 2],
      [second, 1],
    ] as const) {
      const response = await client.get(path, token);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({
        success: true,
        data: [
          {
            id: 1,
            firstUserId: 1,
            secondUserId: 2,
            partner: { id: partnerId, title: "User" },
            lastMessage: null,
          },
        ],
      });
    }
  });

  test("поднимает чат с самым свежим сообщением в начало списка", async () => {
    await client.post(path, { targetUserId: 2 }, first);
    await client.post(path, { targetUserId: 3 }, first);
    await client.post(messages, { content: "Первое" }, first);
    const list = async () => (await client.get(path, first)).json();
    expect(await list()).toMatchObject({
      data: [{ id: 1 }, { id: 2, lastMessage: null }],
    });
    await client.post(path + "/2/messages", { content: "Второе" }, third);
    expect(await list()).toMatchObject({ data: [{ id: 2 }, { id: 1 }] });
    const reply = await client.post(messages, { content: "Ответ" }, second);
    expect(reply.status).toBe(201);
    const lastMessage = {
      id: 3,
      chatId: 1,
      senderId: 2,
      content: "Ответ",
      createdAt: expect.any(String),
    };
    expect(await list()).toMatchObject({
      data: [{ id: 1, lastMessage }, { id: 2 }],
    });
  });

  test("создаёт один чат для пары независимо от порядка участников", async () => {
    const created = await client.post(path, { targetUserId: 2 }, first);
    expect(created.status).toBe(201);
    const chat = {
      success: true,
      data: { id: 1, firstUserId: 1, secondUserId: 2 },
    };
    expect(await created.json()).toEqual(chat);
    const existing = await client.post(path, { targetUserId: 1 }, second);
    expect(existing.status).toBe(200);
    expect(await existing.json()).toEqual(chat);
  });

  test("оба участника видят сообщения по порядку и только в своём чате", async () => {
    await client.post(path, { targetUserId: 2 }, first);
    await client.post(path, { targetUserId: 3 }, first);
    expect(await (await client.get(messages, second)).json()).toEqual({
      success: true,
      data: [],
    });
    const sent = await client.post(messages, { content: " Привет! " }, first);
    expect(sent.status).toBe(201);
    expect(await sent.json()).toMatchObject({
      success: true,
      data: {
        id: 1,
        chatId: 1,
        senderId: 1,
        content: "Привет!",
        createdAt: expect.any(String),
      },
    });
    const reply = await client.post(messages, { content: "Ответ" }, second);
    expect(reply.status).toBe(201);
    for (const token of [first, second]) {
      const history = await client.get(messages, token);
      expect(history.status).toBe(200);
      expect(await history.json()).toEqual({
        success: true,
        data: [
          expect.objectContaining({ senderId: 1, content: "Привет!" }),
          expect.objectContaining({ senderId: 2, content: "Ответ" }),
        ],
      });
    }
    expect(
      await (await client.get(path + "/2/messages", first)).json(),
    ).toEqual({ success: true, data: [] });
    database.run("DELETE FROM users WHERE id = 2");
    expect(database.query("SELECT * FROM messages").all()).toEqual([]);
    expect((await client.get(messages, first)).status).toBe(404);
  });

  test("требует авторизацию и скрывает чужие и отсутствующие чаты", async () => {
    expect((await client.post(path, { targetUserId: 2 })).status).toBe(401);
    await client.post(path, { targetUserId: 2 }, first);
    expect((await client.get(messages)).status).toBe(401);
    expect((await client.post(messages, { content: "x" })).status).toBe(401);
    for (const url of [messages, path + "/99/messages"]) {
      expect((await client.get(url, third)).status).toBe(404);
      expect((await client.post(url, { content: "x" }, third)).status).toBe(
        404,
      );
    }
    expect(database.query("SELECT * FROM messages").all()).toEqual([]);
  });

  test("проверяет идентификаторы, текст и попытки подмены отправителя", async () => {
    for (const targetUserId of [1, 0, -2, 1.5, "2", null, undefined, 1e20]) {
      expect((await client.post(path, { targetUserId }, first)).status).toBe(
        400,
      );
    }
    expect((await client.post(path, { targetUserId: 99 }, first)).status).toBe(
      404,
    );
    await client.post(path, { targetUserId: 2 }, first);
    for (const id of ["0", "-1", "abc", "1.5", "9007199254740992"]) {
      expect(
        (await client.get(path + "/" + id + "/messages", first)).status,
      ).toBe(400);
    }
    for (const body of [
      {},
      { content: "  \n" },
      { content: 3 },
      { content: "x".repeat(4001) },
      { content: "x", senderId: 2 },
      { content: "a\0b" },
    ]) {
      expect((await client.post(messages, body, first)).status).toBe(400);
    }
    expect(database.query("SELECT * FROM messages").all()).toEqual([]);
  });
});
