const BookingSystem = require("../src/BookingSystem");

describe("Level 3 - Quota and Capacity", () => {

  test("user quota prevents overlapping bookings", () => {
    const sys = new BookingSystem();

    sys.addUser("u1", 1);
    sys.addEvent("e1", 5);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
    const b2 = sys.createBooking(0, "u1", "e1", 15, 25);

    expect(b1).not.toBeNull();
    expect(b2).toBeNull();
  });

  test("event capacity prevents too many overlapping bookings", () => {
    const sys = new BookingSystem();

    sys.addUser("u1", 5);
    sys.addUser("u2", 5);
    sys.addUser("u3", 5);

    sys.addEvent("e1", 2);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);
    const b2 = sys.createBooking(0, "u2", "e1", 12, 22);
    const b3 = sys.createBooking(0, "u3", "e1", 15, 25);

    expect(b1).not.toBeNull();
    expect(b2).not.toBeNull();
    expect(b3).toBeNull();
  });

});