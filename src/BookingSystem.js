class BookingSystem {
    constructor() {
      this.users = [];
      this.events = [];
      this.bookings = [];
      this.nextBookingId = 1;
    }
  
    addUser(userId, quota) {
      // TODO
    }
  
    addEvent(eventId, capacity) {
      // TODO
    }
  
    createBooking(timestamp, userId, eventId, startTime, endTime) {
      // TODO
    }
  
    getBooking(timestamp, bookingId) {
      // TODO
    }
  
    cancelBooking(timestamp, bookingId) {
      // TODO
    }
  }
  
  module.exports = BookingSystem;