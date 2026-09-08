class UserStore {
  constructor() {
    // A Map is ideal for key-value lookups, updates, and deletes
    this.store = new Map([
      [
        "admin@domain.com",
        {
          name: "Admin User",
          role: "admin",
          password: "adminpass",
        },
      ],
      [
        "user@domain.com",
        {
          name: "Regular User",
          role: "user",
          password: "userpass",
        },
      ],
    ]);
  }

  verifyCredentials(email, password) {
    const user = this.store.get(email);
    if (user && user.password === password) {
      const { password, ...userWithoutPassword } = user; // Exclude password from returned user object
      return { email, ...userWithoutPassword };
    }
    return null;
  }
}

// Export a single, shared instance (Singleton Pattern)
const userStore = new UserStore();
export default userStore;
