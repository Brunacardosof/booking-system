class BookingSystem {
    constructor() {
      this.users = [];
      this.events = [];
      this.bookings = [];
      this.nextBookingId = 1;
    }
  
    addUser(userId, quota) {
      const existing = this.users.find(u => u.id === userId);
      if (existing) return false;
  
      this.users.push({ id: userId, quota });
      return true;
    }
  
    addEvent(eventId, capacity) {
      const existing = this.events.find(e => e.id === eventId);
      if (existing) return false;
  
      this.events.push({ id: eventId, capacity });
      return true;
    }
  
    createBooking(timestamp, userId, eventId, startTime, endTime) {
      if (startTime >= endTime) return null;
  
      const user = this.users.find(u => u.id === userId);
      if (!user) return null;
  
      const event = this.events.find(e => e.id === eventId);
      if (!event) return null;
  
      const bookingId = "booking_" + this.nextBookingId;
      this.nextBookingId++;
  
      this.bookings.push({
        id: bookingId,
        userId,
        eventId,
        startTime,
        endTime
      });
  
      return bookingId;
    }
  
    getBooking(timestamp, bookingId) {
      const booking = this.bookings.find(b => b.id === bookingId);
      if (!booking) return null;
  
      return JSON.stringify({
        userId: booking.userId,
        eventId: booking.eventId,
        startTime: booking.startTime,
        endTime: booking.endTime
      });
    }
  
    cancelBooking(timestamp, bookingId) {
      const index = this.bookings.findIndex(b => b.id === bookingId);
      if (index === -1) return false;
  
      this.bookings.splice(index, 1);
      return true;
    }
  }
  
  module.exports = BookingSystem;