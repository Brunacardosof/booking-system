const BookingSystem = require('../src/BookingSystem');

describe('Level 1 - basic booking flow', () => {
  test('add user, add event, create booking, get booking', () => {
    const sys = new BookingSystem();

    expect(sys.addUser('u1', 2)).toBe(true);
    expect(sys.addUser('u1', 2)).toBe(false); // duplicate

    expect(sys.addEvent('e1', 3)).toBe(true);
    expect(sys.addEvent('e1', 3)).toBe(false); // duplicate

    const bookingId = sys.createBooking(0, 'u1', 'e1', 10, 20);
    expect(typeof bookingId).toBe('string');

    const booking = sys.getBooking(0, bookingId);
    expect(booking).toBe(JSON.stringify({
      userId: 'u1',
      eventId: 'e1',
      startTime: 10,
      endTime: 20
    }));
  });

  test('cancel booking', () => {
    const sys = new BookingSystem();
    sys.addUser('u1', 1);
    sys.addEvent('e1', 1);

    const bookingId = sys.createBooking(0, 'u1', 'e1', 10, 20);
    expect(sys.cancelBooking(0, bookingId)).toBe(true);

    // depois de cancelar, não existe mais
    expect(sys.getBooking(0, bookingId)).toBe(null);
    expect(sys.cancelBooking(0, bookingId)).toBe(false);
  });

  test('invalid booking cases', () => {
    const sys = new BookingSystem();
    sys.addUser('u1', 1);
    sys.addEvent('e1', 1);

    // user não existe
    expect(sys.createBooking(0, 'u2', 'e1', 10, 20)).toBe(null);

    // event não existe
    expect(sys.createBooking(0, 'u1', 'e2', 10, 20)).toBe(null);

    // intervalo inválido
    expect(sys.createBooking(0, 'u1', 'e1', 20, 20)).toBe(null);
    expect(sys.createBooking(0, 'u1', 'e1', 30, 10)).toBe(null);
  });
});