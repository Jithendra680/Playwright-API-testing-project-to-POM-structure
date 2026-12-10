class HealthApi {
  constructor(request) {
    this.request = request;
  }

  async checkHealth() {
    const response = await this.request.get('/ping');
    return response;
  }
}

module.exports = { HealthApi };
