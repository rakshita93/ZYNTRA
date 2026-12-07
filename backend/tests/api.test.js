const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

process.env.NODE_ENV = "test";
const app = require("../src/server");

let server;
let baseUrl;

function request(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      url,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {}),
          ...headers,
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, body: data ? JSON.parse(data) : null });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

describe("ZYNTRA Backend API Smoke Tests", () => {
  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it("GET /api/health returns ok status", async () => {
    const res = await request("GET", "/api/health");
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "ok");
    assert.equal(res.body.app, "ZYNTRA E-Commerce Platform API");
  });

  it("GET /api/categories returns 6 categories", async () => {
    const res = await request("GET", "/api/categories");
    assert.equal(res.status, 200);
    assert.equal(res.body.categories.length, 6);
  });

  it("GET /api/products returns seeded products and supports filtering", async () => {
    const allRes = await request("GET", "/api/products");
    assert.equal(allRes.status, 200);
    assert.ok(allRes.body.products.length >= 30);

    const womenRes = await request("GET", "/api/products?category=Women");
    assert.equal(womenRes.status, 200);
    assert.ok(womenRes.body.products.every((p) => p.category === "Women"));
  });

  it("GET /api/products/:id returns product details or 404", async () => {
    const okRes = await request("GET", "/api/products/1");
    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.product.id, 1);

    const notFound = await request("GET", "/api/products/99999");
    assert.equal(notFound.status, 404);
  });

  it("POST /api/auth/login issues JWT and protects /api/admin/stats", async () => {
    const unauthAdmin = await request("GET", "/api/admin/stats");
    assert.equal(unauthAdmin.status, 401);

    const loginRes = await request("POST", "/api/auth/login", {
      email: "admin@zyntra.com",
      password: "admin123",
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.token);
    assert.equal(loginRes.body.user.role, "admin");

    const statsRes = await request("GET", "/api/admin/stats", null, {
      Authorization: `Bearer ${loginRes.body.token}`,
    });
    assert.equal(statsRes.status, 200);
    assert.ok(statsRes.body.productsCount >= 30);
  });

  it("POST /api/orders creates an order", async () => {
    const res = await request("POST", "/api/orders", {
      items: [{ productId: 1, name: "Floral Dress", price: 999, quantity: 1 }],
      shippingAddress: { fullName: "Test User", city: "Bengaluru" },
      paymentMethod: "COD",
      pricing: { grandTotal: 999 },
    });
    assert.equal(res.status, 201);
    assert.ok(res.body.order.orderId.startsWith("ZYN-"));
  });
});
