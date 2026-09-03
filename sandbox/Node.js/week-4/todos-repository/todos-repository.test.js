import { describe, it, expect, vi, beforeEach } from "vitest";
import { readFile } from "node:fs/promises";
import loadTodos from "./todos-repository.js";

vi.mock("node:fs/promises");

describe("loadTodos", () => {
  beforeEach(() => {
    vi.mocked(readFile).mockReset();
  });

  it("returns the parsed todos on a valid file", async () => {
    readFile.mockResolvedValue(JSON.stringify([{ id: 1, title: "buy milk" }]));

    const todos = await loadTodos("./todos.json");

    expect(todos).toEqual([{ id: 1, title: "buy milk" }]);
  });

  it("throws a clear error when the file is missing", async () => {
    readFile.mockRejectedValue({ code: "ENOENT" });

    await expect(loadTodos("./missing.json")).rejects.toThrow(
      "Todos seed file not found: ./missing.json"
    );
  });

  it("returns an empty array when the file contains malformed JSON", async () => {
    readFile.mockResolvedValue("{ this is not valid JSON");

    const todos = await loadTodos("./corrupt.json");

    expect(todos).toEqual([]);
  });

  it("rethrows unexpected I/O errors instead of swallowing them", async () => {
    readFile.mockRejectedValue({ code: "EACCES" });

    await expect(loadTodos("./no-permission.json")).rejects.toMatchObject({ code: "EACCES" });
  });
});
