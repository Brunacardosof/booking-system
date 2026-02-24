const BookingSystem = require("../src/BookingSystem");

describe("Level 4 - Completion", () => {
  test("completeBooking works only when active", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 999);
    sys.addEvent("e1", 999);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20);

    expect(sys.completeBooking(5, b1)).toBe(false);   // antes do start
    expect(sys.completeBooking(10, b1)).toBe(true);   // ativo
    expect(sys.completeBooking(11, b1)).toBe(false);  // já completado
    expect(sys.cancelBooking(12, b1)).toBe(false);    // não cancela concluído
  });
});