const BookingSystem = require("../src/BookingSystem");

describe("Level 2 - listEventBookings", () => {
  test("returns active bookings sorted by endTime then startTime", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 2);
    sys.addEvent("e1", 5);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
    const b2 = sys.createBooking(0, "u1", "e1", 10, 15);
    const b3 = sys.createBooking(0, "u1", "e1", 12, 14);

    // timestamp 13: todos ativos
    expect(sys.listEventBookings(13, "e1", 10)).toEqual([b3, b2, b1]);
  });

  test("does not include expired bookings", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 1);
    sys.addEvent("e1", 5);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
    sys.createBooking(0, "u1", "e1", 5, 9);

    // timestamp 10: booking (5,9) já expirou
    expect(sys.listEventBookings(10, "e1", 10)).toEqual([b1]);
  });

  test("limit works", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 1);
    sys.addEvent("e1", 5);

    sys.createBooking(0, "u1", "e1", 10, 20);
    const b2 = sys.createBooking(0, "u1", "e1", 10, 15);

    expect(sys.listEventBookings(12, "e1", 1)).toEqual([b2]);
  });

  test("limit <= 0 returns empty", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 1);
    sys.addEvent("e1", 5);

    sys.createBooking(0, "u1", "e1", 10, 20);
    expect(sys.listEventBookings(12, "e1", 0)).toEqual([]);
  });
});