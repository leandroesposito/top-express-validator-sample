// storages/usersStorage.js
// This class lets us simulate interacting with a database.
class UsersStorage {
  constructor() {
    this.storage = {};
    this.id = 0;

    const users = [
      { firstName: "Liam", lastName: "Smith", email: "liam.smith@example.com" },
      {
        firstName: "Emma",
        lastName: "Johnson",
        email: "emma.johnson@example.com",
      },
      {
        firstName: "Noah",
        lastName: "Williams",
        email: "noah.williams@example.com",
      },
      {
        firstName: "Olivia",
        lastName: "Jones",
        email: "olivia.jones@example.com",
      },
      { firstName: "Ava", lastName: "Brown", email: "ava.brown@example.com" },
      {
        firstName: "Isabella",
        lastName: "Davis",
        email: "isabella.davis@example.com",
      },
      {
        firstName: "Sophia",
        lastName: "Miller",
        email: "sophia.miller@example.com",
      },
      {
        firstName: "Mason",
        lastName: "Wilson",
        email: "mason.wilson@example.com",
      },
      {
        firstName: "Lucas",
        lastName: "Moore",
        email: "lucas.moore@example.com",
      },
      { firstName: "Mia", lastName: "Taylor", email: "mia.taylor@example.com" },
      {
        firstName: "Ethan",
        lastName: "Anderson",
        email: "ethan.anderson@example.com",
      },
      {
        firstName: "Harper",
        lastName: "Thomas",
        email: "harper.thomas@example.com",
      },
      {
        firstName: "James",
        lastName: "Jackson",
        email: "james.jackson@example.com",
      },
      {
        firstName: "Charlotte",
        lastName: "White",
        email: "charlotte.white@example.com",
      },
      {
        firstName: "Amelia",
        lastName: "Harris",
        email: "amelia.harris@example.com",
      },
    ];

    for (const user of users) {
      this.addUser(user);
    }
  }

  addUser({ firstName, lastName, email, age, bio }) {
    const id = this.id;
    this.storage[id] = { id, firstName, lastName, email, age, bio };
    this.id++;
  }

  getUsers() {
    return Object.values(this.storage);
  }

  getUser(id) {
    return this.storage[id];
  }

  updateUser(id, { firstName, lastName, email, age, bio }) {
    this.storage[id] = { id, firstName, lastName, email, age, bio };
  }

  deleteUser(id) {
    delete this.storage[id];
  }
}
// Rather than exporting the class, we can export an instance of the class by instantiating it.
// This ensures only one instance of this class can exist, also known as the "singleton" pattern.
module.exports = new UsersStorage();
