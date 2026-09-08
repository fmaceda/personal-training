class EventStore {
  constructor() {
    // A Map is ideal for key-value lookups, updates, and deletes
    this.store = new Map();
    this.currentId = 1;
  }

  // Create
  create(data) {
    const id = String(this.currentId++);
    const newEvent = { id, ...data, createdAt: new Date() };
    this.store.set(id, newEvent);
    return newEvent;
  }

  // Read All
  getAll() {
    return Array.from(this.store.values());
  }

  // Read One
  getById(id) {
    return this.store.get(id) || null;
  }

  // Update
  update(id, updatedData) {
    if (!this.store.has(id)) return null;
    const existing = this.store.get(id);
    const updatedEvent = { ...existing, ...updatedData, id }; // lock ID
    this.store.set(id, updatedEvent);
    return updatedEvent;
  }

  // Delete
  delete(id) {
    return this.store.delete(id); // Returns true if item existed and was deleted
  }
}

// Export a single, shared instance (Singleton Pattern)
const eventStore = new EventStore();
export default eventStore;
