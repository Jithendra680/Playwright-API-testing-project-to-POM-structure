class AuthApi {
  constructor(request) {
    this.request = request;
  }

  async generateToken(username, password) {
    const response = await this.request.post('/auth', {
      data: {
        username,
        password,
      },
    });
    return response;
  }
}

module.exports = { AuthApi };
