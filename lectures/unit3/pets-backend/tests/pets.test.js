require("dotenv").config({ path: ".env.test" });

const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const Pet = require("../models/Pet");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterEach(async () => {
  await Pet.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});


describe("Pets API", () => {

  describe("POST /pets", () => {

    test("should create a new pet", async () => {

      const response = await request(app)
        .post("/pets")
        .send({
          name: "Buddy",
          age: 4,
          breed: "Golden Retriever",
        });

      expect(response.statusCode).toBe(201);

      expect(response.body.name).toBe("Buddy");
      expect(response.body.age).toBe(4);
      expect(response.body.breed).toBe("Golden Retriever");
    });

    test("should return 400 if validation fails", async () => {

      const response = await request(app)
        .post("/pets")
        .send({
          age: 5,
          breed: "Lab",
        });

      expect(response.statusCode).toBe(400);

      expect(response.body.message).toBeDefined();
    });

  });

  describe("GET /pets", () => {

    test("should return all pets", async () => {

      await Pet.create({
        name: "Buddy",
        age: 2,
        breed: "Lab",
      });

      await Pet.create({
        name: "Max",
        age: 3,
        breed: "Beagle",
      });

      const response = await request(app)
        .get("/pets");

      expect(response.statusCode).toBe(200);

      expect(response.body.length).toBe(2);

    });

    test("should return an empty array when there are No pets", async () => {

      const response = await request(app)
        .get("/pets");

      expect(response.statusCode).toBe(200);

      expect(response.body).toEqual([]);

    });

  });

  describe("GET /pets/:petId", () => {

    test("should return one pet", async () => {

      const pet = await Pet.create({
        name: "Charlie",
        age: 5,
        breed: "Poodle",
      });

      const response = await request(app)
        .get(`/pets/${pet._id}`);

      expect(response.statusCode).toBe(200);

      expect(response.body.name).toBe("Charlie");

    });

    test("should return 400 for invalid ObjectId", async () => {

      const response = await request(app)
        .get("/pets/not-a-valid-id");

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

    test("should return 404 when pet does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .get(`/pets/${fakeId}`);

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

  });

  describe("PUT /pets/:petId", () => {

    test("should update a pet", async () => {

      const pet = await Pet.create({
        name: "Buddy",
        age: 3,
        breed: "Lab",
      });

      const response = await request(app)
        .put(`/pets/${pet._id}`)
        .send({
          name: "Charlie",
          age: 6,
          breed: "Beagle",
        });

      expect(response.statusCode).toBe(200);

      expect(response.body.name).toBe("Charlie");
      expect(response.body.age).toBe(6);
      expect(response.body.breed).toBe("Beagle");

    });

    test("should return 400 for invalid ObjectId", async () => {

      const response = await request(app)
        .put("/pets/abc123")
        .send({
          name: "Charlie",
        });

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

    test("should return 404 when pet does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .put(`/pets/${fakeId}`)
        .send({
          name: "Charlie",
          age: 7,
          breed: "Lab",
        });

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

  });

  describe("DELETE /pets/:petId", () => {

    test("should delete a pet", async () => {

      const pet = await Pet.create({
        name: "Buddy",
        age: 2,
        breed: "Lab",
      });

      const response = await request(app)
        .delete(`/pets/${pet._id}`);

      expect(response.statusCode).toBe(200);

      const deletedPet = await Pet.findById(pet._id);

      expect(deletedPet).toBeNull();

    });

    test("should return 400 for invalid ObjectId", async () => {

      const response = await request(app)
        .delete("/pets/not-valid-id");

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

    test("should return 404 when pet does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .delete(`/pets/${fakeId}`);

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No pet matching id provided");

    });

  });

});