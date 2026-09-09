import { describe, it, expect, beforeAll, vi } from "vitest";
import eventStore from "../services/eventStore.js";
import request from "supertest";
import app from "../app.js";

describe("POST /login", () => {
  it("returns a token for valid credentials", async () => {
    // Act
    const response = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "adminpass" });

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("token");
  });
});

describe("POST /events - Unauthorized", () => {
  it("returns 401 with no Authorization header", async () => {
    // Act
    const response = await request(app).post("/events").send({
      title: "Test Event",
      description: "Test Description",
      date: "2023-10-10",
      location: "Test Location",
    });

    // Assert
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("error", "UnauthorizedError");
  });

  it("returns 401 with invalid Authorization header", async () => {
    // Act
    const response = await request(app)
      .post("/events")
      .set("Authorization", "Bearer invalid-token")
      .send({
        title: "Test Event",
        description: "Test Description",
        date: "2023-10-10",
        location: "Test Location",
      });

    // Assert
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("error", "UnauthorizedError");
  });
});

describe("POST /events - Authorized", () => {
  let adminValidToken;

  beforeAll(async () => {
    // Log in to get a valid token
    const loginResponse = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "adminpass" });

    adminValidToken = loginResponse.body.token;
  });

  it("returns 201 with a valid Authorization header", async () => {
    // Act
    const response = await request(app)
      .post("/events")
      .set("Authorization", `Bearer ${adminValidToken}`)
      .send({
        title: "Test Event",
        description: "Test Description",
        date: "2023-10-10",
        location: "Test Location",
      });

    // Assert
    expect(response.status).toBe(201);
  });

  it("returns 422 with invalid event data (missing title)", async () => {
    // Act
    const response = await request(app)
      .post("/events")
      .set("Authorization", `Bearer ${adminValidToken}`)
      .send({
        description: "Test Description",
        date: "2023-10-10",
        location: "Test Location",
      });

    // Assert
    expect(response.status).toBe(422);
  });
});

describe("PUT /events - Authorized", () => {
  let adminValidToken;
  let userValidToken;
  let mockEventId;

  beforeAll(async () => {
    // Log in to get a valid token
    const loginAdminResponse = await request(app)
      .post("/login")
      .send({ email: "admin@domain.com", password: "adminpass" });

    adminValidToken = loginAdminResponse.body.token;

    const loginUserResponse = await request(app)
      .post("/login")
      .send({ email: "user@domain.com", password: "userpass" });

    userValidToken = loginUserResponse.body.token;

    // Create an event as admin for testing
    const createEventResponse = await request(app)
      .post("/events")
      .set("Authorization", `Bearer ${adminValidToken}`)
      .send({
        title: "Admin Event",
        description: "Admin Description",
        date: "2023-10-10",
        location: "Admin Location",
      });

    mockEventId = createEventResponse.body.id;
  });

  it("returns 200 with a valid owner Authorization header", async () => {
    // Act
    const response = await request(app)
      .put(`/events/${mockEventId}`)
      .set("Authorization", `Bearer ${adminValidToken}`)
      .send({
        title: "Test Event edited",
        description: "Test Description edited",
        date: "2023-10-10",
        location: "Test Location edited",
      });

    // Assert
    expect(response.status).toBe(200);
  });

  it("returns 403 with a non-owner Authorization header", async () => {
    // Act
    const response = await request(app)
      .put(`/events/${mockEventId}`)
      .set("Authorization", `Bearer ${userValidToken}`)
      .send({
        title: "Test Event edited",
        description: "Test Description edited",
        date: "2023-10-10",
        location: "Test Location edited",
      });

    // Assert
    expect(response.status).toBe(403);
  });
});

describe("Centralized error handler", () => {
  it("returns a normalized 500 for an unexpected error", async () => {
    const spy = vi.spyOn(eventStore, "getAll").mockImplementation(() => {
      throw new Error("Simulated unexpected failure");
    });

    const response = await request(app).get("/events");

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty("error", "InternalServerError");
    expect(response.body).toHaveProperty(
      "message",
      "An unexpected error occurred.",
    );

    spy.mockRestore();
  });
});

describe("Security", () => {
  it("includes security headers", async () => {
    const response = await request(app).get("/events");

    expect(response.headers).toHaveProperty(
      "x-content-type-options",
      "nosniff",
    );
    expect(response.headers).toHaveProperty("x-frame-options", "SAMEORIGIN");
    expect(response.headers).toHaveProperty("x-xss-protection", "0");
  });
});

describe("Rate limiting", () => {
  it("returns 429 after exceeding the login limit", async () => {
    vi.resetModules();
    const { default: freshApp } = await import("../app.js");

    for (let i = 0; i < 5; i++) {
      const response = await request(freshApp)
        .post("/login")
        .send({ email: "admin@domain.com", password: "wrongpass" });
      expect(response.status).toBe(401);
    }

    const lastResponse = await request(freshApp)
      .post("/login")
      .send({ email: "admin@domain.com", password: "wrongpass" });
    expect(lastResponse.status).toBe(429);
  });
});

describe("Response compression", () => {
  it("returns non-compressed responses", async () => {
    const spy = vi.spyOn(eventStore, "getAll").mockImplementation(() => {
      return [
        {
          id: "1",
          title: "Event 1",
          description: "Event 1 Description", 
          date: "2023-10-10",
          location: "Location 1",
        },
      ];
    });

    const response = await request(app)
      .get("/events")
      .set("Accept-Encoding", "gzip");

    expect(response.headers).not.toHaveProperty("content-encoding");

    spy.mockRestore();
  });

  it("returns compressed responses", async () => {
    const spy = vi.spyOn(eventStore, "getAll").mockImplementation(() => {
      return [
        {
          id: "1",
          title: "Event 1",
          description: "a".repeat(2000), // Long description to ensure compression
          date: "2023-10-10",
          location: "Location 1",
        },
      ];
    });

    const response = await request(app)
      .get("/events")
      .set("Accept-Encoding", "gzip");

    expect(response.headers).toHaveProperty("content-encoding", "gzip");

    spy.mockRestore();
  });
});
