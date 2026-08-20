require("dotenv").config({ path: ".env.test" });

const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const Product = require("../models/Product");

const validProduct = {
  title: "cool product",
  description: "a cool product",
  category: "food",
  price: 10,
  quantity: 100,
};

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterEach(async () => {
  await Product.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});


describe("Products API", () => {

  describe("POST /products/create", () => {

    test("should create a new product", async () => {

      const response = await request(app)
        .post("/products/create")
        .send(validProduct);

      expect(response.statusCode).toBe(201);

      expect(response.body.title).toBe("cool product");
      expect(response.body.description).toBe("a cool product");
      expect(response.body.category).toBe("food");
      expect(response.body.price).toBe(10);
      expect(response.body.quantity).toBe(100);

      expect(response.body._id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
      expect(response.body.updatedAt).toBeDefined();

    });

    test("should save the product to the database", async () => {

      const response = await request(app)
        .post("/products/create")
        .send(validProduct);

      const saved = await Product.findById(response.body._id);

      expect(saved).not.toBeNull();
      expect(saved.title).toBe("cool product");

    });

    test("should return 400 when required fields are missing", async () => {

      const response = await request(app)
        .post("/products/create")
        .send({
          title: "cool product",
          description: "a cool product",
        });

      expect(response.statusCode).toBe(400);

      expect(response.body.message).toBeDefined();

    });

    test("should return 400 when category is not in the enum", async () => {

      const response = await request(app)
        .post("/products/create")
        .send({ ...validProduct, category: "spaceships" });

      expect(response.statusCode).toBe(400);

      expect(response.body.message).toBeDefined();

    });

    test("should return 400 when price is below the minimum", async () => {

      const response = await request(app)
        .post("/products/create")
        .send({ ...validProduct, price: 0 });

      expect(response.statusCode).toBe(400);

      expect(response.body.message).toBeDefined();

    });

  });

  describe("GET /products", () => {

    test("should return all products", async () => {

      await Product.create(validProduct);

      await Product.create({
        title: "another product",
        description: "a second product",
        category: "electronics",
        price: 250,
        quantity: 5,
      });

      const response = await request(app)
        .get("/products");

      expect(response.statusCode).toBe(200);

      expect(response.body.length).toBe(2);

      expect(response.body[0].title).toBeDefined();
      expect(response.body[0].price).toBeDefined();

    });

    test("should return an empty array when there are no products", async () => {

      const response = await request(app)
        .get("/products");

      expect(response.statusCode).toBe(200);

      expect(response.body).toEqual([]);

    });

  });

  describe("GET /products/:id", () => {

    test("should return one product", async () => {

      const product = await Product.create(validProduct);

      const response = await request(app)
        .get(`/products/${product._id}`);

      expect(response.statusCode).toBe(200);

      expect(response.body._id).toBe(product._id.toString());
      expect(response.body.title).toBe("cool product");
      expect(response.body.category).toBe("food");

    });

    test("should return 404 for an invalid ObjectId", async () => {

      const response = await request(app)
        .get("/products/not-a-valid-id");

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

    test("should return 404 when the product does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .get(`/products/${fakeId}`);

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

  });

  describe("PUT /products/:id", () => {

    test("should update a product and return the updated product", async () => {

      const product = await Product.create(validProduct);

      const response = await request(app)
        .put(`/products/${product._id}`)
        .send({
          title: "cooler product",
          description: "an even cooler product",
          category: "electronics",
          price: 25,
          quantity: 50,
        });

      expect(response.statusCode).toBe(200);

      expect(response.body.title).toBe("cooler product");
      expect(response.body.description).toBe("an even cooler product");
      expect(response.body.category).toBe("electronics");
      expect(response.body.price).toBe(25);
      expect(response.body.quantity).toBe(50);

    });

    test("should persist the update to the database", async () => {

      const product = await Product.create(validProduct);

      await request(app)
        .put(`/products/${product._id}`)
        .send({ ...validProduct, title: "cooler product" });

      const updated = await Product.findById(product._id);

      expect(updated.title).toBe("cooler product");

    });

    test("should return 400 when the update is invalid", async () => {

      const product = await Product.create(validProduct);

      const response = await request(app)
        .put(`/products/${product._id}`)
        .send({ ...validProduct, category: "spaceships" });

      expect(response.statusCode).toBe(400);

      expect(response.body.message).toBeDefined();

    });

    test("should return 404 for an invalid ObjectId", async () => {

      const response = await request(app)
        .put("/products/not-a-valid-id")
        .send({ title: "cooler product" });

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

    test("should return 404 when the product does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .put(`/products/${fakeId}`)
        .send(validProduct);

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

  });

  describe("DELETE /products/:id", () => {

    test("should delete a product", async () => {

      const product = await Product.create(validProduct);

      const response = await request(app)
        .delete(`/products/${product._id}`);

      expect(response.statusCode).toBe(200);

      const deletedProduct = await Product.findById(product._id);

      expect(deletedProduct).toBeNull();

    });

    test("should return 404 for an invalid ObjectId", async () => {

      const response = await request(app)
        .delete("/products/not-a-valid-id");

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

    test("should return 404 when the product does not exist", async () => {

      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .delete(`/products/${fakeId}`);

      expect(response.statusCode).toBe(404);

      expect(response.body.message).toBe("No product matching id provided");

    });

  });

});
