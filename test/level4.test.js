const BookingSystem = require("../src/BookingSystem");

describe("Level 4 - Completion + No-show + Analytics", () => {
  test("completeBooking works only when active", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 999);
    sys.addEvent("e1", 999);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);

    expect(sys.completeBooking(5, b1)).toBe(false);   // before start
    expect(sys.completeBooking(10, b1)).toBe(true);   // active
    expect(sys.completeBooking(11, b1)).toBe(false);  // already completed
    expect(sys.cancelBooking(12, b1)).toBe(false);    // cannot cancel completed
  });

  test("listUserNoShows returns expired bookings without completion", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 999);
    sys.addEvent("e1", 999);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20); // will expire (no-show)
    const b2 = sys.createBooking(0, "u1", "e1", 30, 40); // will expire (no-show)
    const b3 = sys.createBooking(0, "u1", "e1", 50, 60); // will be completed

    // complete b3 during its active interval
    expect(sys.completeBooking(55, b3)).toBe(true);

    // At t=100, b1 and b2 are no-shows, b3 is not
    expect(sys.listUserNoShows(100, "u1", 10)).toEqual([b1, b2]);

    // limit works
    expect(sys.listUserNoShows(100, "u1", 1)).toEqual([b1]);

    // limit <= 0
    expect(sys.listUserNoShows(100, "u1", 0)).toEqual([]);
  });

  test("getUserStats returns correct counts", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 999);
    sys.addEvent("e1", 999);

    const activeBooking = sys.createBooking(0, "u1", "e1", 10, 50);
    const completedBooking = sys.createBooking(0, "u1", "e1", 60, 80);
    const noShowBooking1 = sys.createBooking(0, "u1", "e1", 90, 100);
    const canceledBooking = sys.createBooking(0, "u1", "e1", 110, 120);

    // Mark completed
    expect(sys.completeBooking(70, completedBooking)).toBe(true);

    // Cancel one booking
    expect(sys.cancelBooking(115, canceledBooking)).toBe(true);

    // At timestamp 150:
    // - activeBooking ended at 50 and was not completed/canceled => no-show
    // - completedBooking => completed
    // - noShowBooking1 ended at 100 and was not completed/canceled => no-show
    // - canceledBooking => canceled
    const statsJson = sys.getUserStats(150, "u1");
    const stats = JSON.parse(statsJson);

    expect(stats).toEqual({
      active: 0,
      completed: 1,
      noShows: 2,
      canceled: 1
    });
  });

  test("getUserStats returns null for non-existing user", () => {
    const sys = new BookingSystem();
    sys.addEvent("e1", 999);

    expect(sys.getUserStats(10, "does_not_exist")).toBe(null);
  });
});