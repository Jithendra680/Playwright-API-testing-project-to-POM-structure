class BookingApi {
  constructor(request) {
    this.request = request;
  }

  async getAllBookings(params) {
    const response = await this.request.get('/booking', { params });
    return response;
  }

  async getBookingById(bookingId) {
    const response = await this.request.get(`/booking/${bookingId}`);
    return response;
  }

  async createBooking(bookingData) {
    const response = await this.request.post('/booking', {
      data: bookingData,
    });
    return response;
  }

  async updateBooking(bookingId, bookingData, token) {
    const headers = token ? { Cookie: `token=${token}` } : {};
    const response = await this.request.put(`/booking/${bookingId}`, {
      headers,
      data: bookingData,
    });
    return response;
  }

  async partialUpdateBooking(bookingId, partialData, token) {
    const headers = token ? { Cookie: `token=${token}` } : {};
    const response = await this.request.patch(`/booking/${bookingId}`, {
      headers,
      data: partialData,
    });
    return response;
  }

  async deleteBooking(bookingId, token) {
    const headers = token ? { Cookie: `token=${token}` } : {};
    const response = await this.request.delete(`/booking/${bookingId}`, {
      headers,
    });
    return response;
  }
}

module.exports = { BookingApi };
