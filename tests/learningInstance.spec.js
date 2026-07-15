const { test, expect, request } = require("@playwright/test");

const { getToken } = require("../utils/auth");
const ApiClient = require("../utils/apiClient");

const payload = require("../payloads/learningInstance.json");

test.describe("Use Case 2: Learning Instance API", () => {
  test("Create Learning Instance - Invoice", async () => {
    const token = getToken();

    const apiContext = await request.newContext({
      baseURL: process.env.BASE_URL,
    });

    const client = new ApiClient(apiContext, token);

    // Create unique Learning Instance name
    payload.name = "Invoice_" + Date.now();

    const start = Date.now();

    const response = await client.createLearningInstance(payload);

    const responseTime = Date.now() - start;

    console.log("========================================");
    console.log("Status Code :", response.status());
    console.log("Response Time :", responseTime + " ms");
    console.log("========================================");

    const responseBody = await response.text();

    console.log("Response Body:");
    console.log(responseBody);

    if (response.status() !== 200 && response.status() !== 201) {
      throw new Error(
        `Status: ${response.status()}\nResponse:\n${responseBody}`,
      );
    }

    const body = JSON.parse(responseBody);

    // ============================
    // HTTP Status Validation
    // ============================
    expect([200, 201]).toContain(response.status());

    // ============================
    // Response Time Validation
    // ============================
    expect(responseTime).toBeLessThan(5000);

    // ============================
    // Response Body Validation
    // ============================
    expect(body).toBeTruthy();

    expect(body.id).toBeTruthy();

    expect(body.name).toContain("Invoice");

    expect(body.learningInstanceVersion).toBe(1);

    expect(body.isDefault).toBe(true);

    expect(body.baseLearningInstanceId).toBeTruthy();

    // Optional Validation
    if (body.status) {
      expect(body.status).toBeTruthy();
    }

    if (body.useGenAI !== undefined) {
      expect(typeof body.useGenAI).toBe("boolean");
    }

    if (body.documentType) {
      expect(body.documentType).toContain("Invoice");
    }

    // ============================
    // Functional Validation
    // ============================
    console.log("\n========== Learning Instance Details ==========");

    console.log("ID :", body.id);
    console.log("Name :", body.name);
    console.log("Version :", body.learningInstanceVersion);
    console.log("Default :", body.isDefault);
    console.log("Use Gen AI :", body.useGenAI);
    console.log("Base Learning Instance ID :", body.baseLearningInstanceId);

    console.log("===============================================\n");

    console.log("Learning Instance Created Successfully");
  });
});
