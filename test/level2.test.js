const BookingSystem = require("../src/BookingSystem");

describe("Level 2 - Event and User Booking Listings", () => {

  describe("listEventBookings", () => {

    test("returns active bookings sorted by endTime then startTime", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addEvent("e1", 999);

      const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
      const b2 = sys.createBooking(0, "u1", "e1", 10, 15);
      const b3 = sys.createBooking(0, "u1", "e1", 12, 14);

      // timestamp 13 → todos ativos
      const result = sys.listEventBookings(13, "e1", 10);

      // ordenado por endTime crescente
      expect(result).toEqual([b3, b2, b1]);
    });

    test("does not include expired bookings", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addEvent("e1", 999);

      const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
      sys.createBooking(0, "u1", "e1", 5, 9);

      // timestamp 10 → booking (5-9) já expirou
      const result = sys.listEventBookings(10, "e1", 10);

      expect(result).toEqual([b1]);
    });

    test("limit works correctly", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addEvent("e1", 999);

      sys.createBooking(0, "u1", "e1", 10, 20);
      const b2 = sys.createBooking(0, "u1", "e1", 10, 15);

      const result = sys.listEventBookings(12, "e1", 1);

      expect(result).toEqual([b2]);
    });

    test("limit <= 0 returns empty array", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addEvent("e1", 999);

      sys.createBooking(0, "u1", "e1", 10, 20);

      expect(sys.listEventBookings(12, "e1", 0)).toEqual([]);
    });

  });

  describe("listUserBookings", () => {

    test("returns active bookings for a user sorted correctly", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addUser("u2", 999);
      sys.addEvent("e1", 999);

      const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
      const b2 = sys.createBooking(0, "u1", "e1", 10, 15);
      const b3 = sys.createBooking(0, "u2", "e1", 12, 14);

      const resultUser1 = sys.listUserBookings(13, "u1", 10);
      const resultUser2 = sys.listUserBookings(13, "u2", 10);

      expect(resultUser1).toEqual([b2, b1]);
      expect(resultUser2).toEqual([b3]);
    });

    test("returns empty array for non-existing user", () => {
      const sys = new BookingSystem();
      sys.addEvent("e1", 999);

      expect(sys.listUserBookings(10, "does_not_exist", 10)).toEqual([]);
    });

    test("respects limit for user bookings", () => {
      const sys = new BookingSystem();
      sys.addUser("u1", 999);
      sys.addEvent("e1", 999);

      sys.createBooking(0, "u1", "e1", 10, 20);
      const b2 = sys.createBooking(0, "u1", "e1", 10, 15);

      const result = sys.listUserBookings(12, "u1", 1);

      expect(result).toEqual([b2]);
    });

  });

});