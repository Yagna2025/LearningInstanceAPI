const endpoints = require("./endpoints");

class ApiClient {
  constructor(request, token) {
    this.request = request;
    this.token = token;
  }

  async createLearningInstance(payload) {
    console.log("========== REQUEST PAYLOAD ==========");
    console.log(JSON.stringify(payload, null, 2));
    console.log("====================================");

    return await this.request.post(endpoints.CREATE_LEARNING_INSTANCE, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Authorization": this.token,
      },
      data: payload,
    });
  }
}

module.exports = ApiClient;
