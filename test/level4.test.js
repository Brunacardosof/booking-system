const BookingSystem = require("../src/BookingSystem");

describe("Level 4 - Completion + No-show", () => {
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

  test("listUserNoShows returns expired bookings without completion", () => {
    const sys = new BookingSystem();
    sys.addUser("u1", 999);
    sys.addEvent("e1", 999);

    const b1 = sys.createBooking(0, "u1", "e1", 10, 20); // vai expirar
    const b2 = sys.createBooking(0, "u1", "e1", 30, 40); // vai expirar
    const b3 = sys.createBooking(0, "u1", "e1", 50, 60); // vamos completar

    // completa b3 dentro do intervalo
    expect(sys.completeBooking(55, b3)).toBe(true);

    // em t=100, b1 e b2 são no-show, b3 não
    expect(sys.listUserNoShows(100, "u1", 10)).toEqual([b1, b2]);

    // limit funciona
    expect(sys.listUserNoShows(100, "u1", 1)).toEqual([b1]);

    // limit <= 0
    expect(sys.listUserNoShows(100, "u1", 0)).toEqual([]);
  });
});