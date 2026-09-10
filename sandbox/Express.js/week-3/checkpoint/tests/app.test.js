import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("Task Tracker API", () => {
  let adminToken;
  let userToken;

  beforeAll(async () => {
    const adminRes = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "adminpass" });
    adminToken = adminRes.body.token;

    const userRes = await request(app)
      .post("/login")
      .send({ email: "user@domain.com", password: "userpass" });
    userToken = userRes.body.token;
  });

  it("POST /login - happy path returns 200 + token", async () => {
    const res = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "adminpass" });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  it("POST /login - invalid credentials returns 401", async () => {
    const res = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "wrongpass" });
    expect(res.status).toBe(401);
  });

  it("GET /tasks - no token returns 401", async () => {
    const res = await request(app).get("/tasks");
    expect(res.status).toBe(401);
  });

  it("POST /tasks - valid token + valid body returns 201", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Write tests" });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.status).toBe("todo"); // default applied
  });

  it("POST /tasks - invalid body (missing title) returns 422", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({});
    expect(res.status).toBe(422);
  });

  it("PUT /tasks/:id - the actual creator can update their own task", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Original title" });
    const taskId = createRes.body.id;

    const updateRes = await request(app)
      .put(`/tasks/${taskId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Updated title" });

    expect(updateRes.status).toBe(200);
    expect(updateRes.body.title).toBe("Updated title");
  });

  it("PUT /tasks/:id - a different user gets 403", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ title: "Admin's task" });
    const taskId = createRes.body.id;

    const updateRes = await request(app)
      .put(`/tasks/${taskId}`)
      .set("Authorization", `Bearer ${userToken}`)
      .send({ title: "Hijacked title" });

    expect(updateRes.status).toBe(403);
  });

  it("DELETE /tasks/:id - non-existent id returns 404", async () => {
    const res = await request(app)
      .delete("/tasks/nonexistent-id")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });
});
