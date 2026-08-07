# OOP Principles

**Type**: Concept  
**Referenced by**: system-design, language-specific, behavioral (architecture decisions)

---

## SOLID Principles

### S — Single Responsibility
A class should have **one reason to change**. Each class does one thing well.
- Bad: `UserService` handles auth, email sending, and database queries
- Good: Separate `AuthService`, `EmailService`, `UserRepository`

### O — Open/Closed
Open for **extension**, closed for **modification**.
- Add new behavior via new classes/methods, not by editing existing code
- Achieved with interfaces, abstract classes, strategy pattern

### L — Liskov Substitution
A subclass should be **substitutable** for its parent without breaking behavior.
- If `Bird` has `fly()`, don't subclass `Penguin` from `Bird` — penguins can't fly
- Violation sign: subclass throws exceptions or no-ops on inherited methods

### I — Interface Segregation
Don't force clients to depend on methods they don't use.
- Prefer many small, focused interfaces over one fat interface
- Bad: `IWorker` with `work()`, `eat()`, `sleep()` — robots don't eat

### D — Dependency Inversion
Depend on **abstractions**, not concrete implementations.
- High-level modules shouldn't depend on low-level modules
- Use interfaces/abstractions as the contract
- Enables dependency injection and easier testing

---

## Pillars of OOP

### Encapsulation
- Bundle data and the methods that operate on it together
- Hide internal state; expose only what's necessary (public API)
- Why: reduces coupling, makes changes safer

### Inheritance
- Child class inherits properties/methods from parent
- Use sparingly — prefer composition over inheritance
- "Is-a" relationship (a `Dog` IS an `Animal`)

### Polymorphism
- Same interface, different behavior depending on the concrete type
- Runtime polymorphism via method overriding
- Compile-time via method overloading
- Enables writing code that works with any type implementing an interface

### Abstraction
- Expose only relevant details, hide complexity
- Users of a class shouldn't need to know HOW it works, only WHAT it does

---

## Composition vs Inheritance
> Prefer composition over inheritance (GoF rule)

| | Inheritance | Composition |
|---|---|---|
| Coupling | Tight (child depends on parent internals) | Loose (depends on interface) |
| Flexibility | Less — hard to change hierarchy | More — swap implementations at runtime |
| "is-a" vs "has-a" | is-a | has-a |
| Testing | Harder (need parent to work) | Easier (mock the composed objects) |
