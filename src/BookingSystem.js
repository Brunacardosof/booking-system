class BookingSystem {

    // =========================
    // ===== CONSTRUCTOR =======
    // =========================
  
    constructor() {
      this.users = [];
      this.events = [];
      this.bookings = [];
      this.nextBookingId = 1;
    }
  
    // =========================
    // ======== HELPERS ========
    // =========================
  
    _findUser(userId) {
      return this.users.find(u => u.id === userId);
    }
  
    _findEvent(eventId) {
      return this.events.find(e => e.id === eventId);
    }
  
    _findBooking(bookingId) {
      return this.bookings.find(b => b.id === bookingId);
    }
  
    _generateBookingId() {
      const id = "booking_" + this.nextBookingId;
      this.nextBookingId++;
      return id;
    }
  
    _isValidInterval(startTime, endTime) {
      return startTime < endTime;
    }

    _isActive(booking, timestamp) {
        if (!booking) return false;
        if (booking.canceledAt !== null) return false;
        if (booking.completedAt !== null) return false; // completed não é mais "ativa"
        return booking.startTime <= timestamp && timestamp < booking.endTime;
    }

    _overlaps(aStart, aEnd, bStart, bEnd) {
        return aStart < bEnd && bStart < aEnd;
    }

    _countUserOverlappingBookings(userId, startTime, endTime) {
        return this.bookings.filter(b =>
          b.userId === userId &&
          b.canceledAt === null &&
          b.completedAt === null &&
          this._overlaps(b.startTime, b.endTime, startTime, endTime)
        ).length;
      }
      
      _countEventOverlappingBookings(eventId, startTime, endTime) {
        return this.bookings.filter(b =>
          b.eventId === eventId &&
          b.canceledAt === null &&
          b.completedAt === null &&
          this._overlaps(b.startTime, b.endTime, startTime, endTime)
        ).length;
      }
  
    // =========================
    // ===== PUBLIC METHODS ====
    // =========================
  
    addUser(userId, quota) {
      if (this._findUser(userId)) return false;
  
      this.users.push({ id: userId, quota });
      return true;
    }
  
    addEvent(eventId, capacity) {
      if (this._findEvent(eventId)) return false;
  
      this.events.push({ id: eventId, capacity });
      return true;
    }
  
    createBooking(timestamp, userId, eventId, startTime, endTime) {
      if (!this._isValidInterval(startTime, endTime)) return null;
  
      const user = this._findUser(userId);
      if (!user) return null;
  
      const event = this._findEvent(eventId);
      if (!event) return null;

      // validar quota do usuário

      const overlappingCount = this._countUserOverlappingBookings(
            userId,
            startTime,
            endTime
        );
    
      if (overlappingCount >= user.quota) return null;

      //  validar capacity do evento
      const overlappingEventCount = this._countEventOverlappingBookings(
            eventId,
            startTime,
            endTime
        );

      if (overlappingEventCount >= event.capacity) return null;
    
  
      const bookingId = this._generateBookingId();
  
      this.bookings.push({
        id: bookingId,
        userId,
        eventId,
        startTime,
        endTime,
        canceledAt: null,
        completedAt: null
      });
  
      return bookingId;
    }
  
    getBooking(timestamp, bookingId) {
      const booking = this._findBooking(bookingId);
      if (!booking) return null;

      if (booking.canceledAt !== null) return null;
  
      return JSON.stringify({
        userId: booking.userId,
        eventId: booking.eventId,
        startTime: booking.startTime,
        endTime: booking.endTime
      });
    }
  
    cancelBooking(timestamp, bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) return false;
        if (booking.canceledAt !== null) return false; // já cancelado
        if (booking.completedAt !== null) return false; // não cancela concluído
      
        booking.canceledAt = timestamp;
        return true;
    }

    listEventBookings(timestamp, eventId, limit) {
        if (limit <= 0) return [];
      
        // 1) filtrar: do evento certo + ativo no timestamp
        const filtered = this.bookings.filter(
          b => b.eventId === eventId && this._isActive(b, timestamp)
        );
      
        // 2) ordenar com regras
        const sorted = filtered.slice().sort((a, b) => {
          if (a.endTime !== b.endTime) return a.endTime - b.endTime;
          if (a.startTime !== b.startTime) return a.startTime - b.startTime;
          return a.id.localeCompare(b.id);
        });
      
        // 3) limitar e retornar só ids
        return sorted.slice(0, limit).map(b => b.id);
      }

      listUserBookings(timestamp, userId, limit) {
        if (limit <= 0) return [];
      
        // se o usuário não existe, retorna vazio
        if (!this._findUser(userId)) return [];
      
        // 1) filtrar: do user certo + ativo no timestamp
        const filtered = this.bookings.filter(
          b => b.userId === userId && this._isActive(b, timestamp)
        );
      
        // 2) ordenar com regras
        const sorted = filtered.slice().sort((a, b) => {
          if (a.endTime !== b.endTime) return a.endTime - b.endTime;
          if (a.startTime !== b.startTime) return a.startTime - b.startTime;
          return a.id.localeCompare(b.id);
        });
      
        // 3) limitar e retornar só ids
        return sorted.slice(0, limit).map(b => b.id);
      }

      completeBooking(timestamp, bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) return false;
      
        if (booking.canceledAt !== null) return false;
        if (booking.completedAt !== null) return false;
      
        const isActiveNow = booking.startTime <= timestamp && timestamp < booking.endTime;
        if (!isActiveNow) return false;
      
        booking.completedAt = timestamp;
        return true;
      }

      listUserNoShows(timestamp, userId, limit) {
        if (limit <= 0) return [];
      
        const user = this._findUser(userId);
        if (!user) return [];
      
        const noShows = this.bookings.filter(b =>
          b.userId === userId &&
          b.canceledAt === null &&
          b.completedAt === null &&
          timestamp >= b.endTime
        );
      
        const sorted = noShows.slice().sort((a, b) => {
          if (a.endTime !== b.endTime) return a.endTime - b.endTime;
          if (a.startTime !== b.startTime) return a.startTime - b.startTime;
          return a.id.localeCompare(b.id);
        });
      
        return sorted.slice(0, limit).map(b => b.id);
      }

      getUserStats(timestamp, userId) {
        const user = this._findUser(userId);
        if (!user) return null;
      
        let active = 0;
        let completed = 0;
        let noShows = 0;
        let canceled = 0;
      
        this.bookings.forEach(b => {
          if (b.userId !== userId) return;
      
          if (b.canceledAt !== null) {
            canceled++;
            return;
          }
      
          if (b.completedAt !== null) {
            completed++;
            return;
          }
      
          if (b.startTime <= timestamp && timestamp < b.endTime) {
            active++;
            return;
          }
      
          if (timestamp >= b.endTime) {
            noShows++;
          }
        });
      
        return JSON.stringify({
          active,
          completed,
          noShows,
          canceled
        });
      }

  }

  
  
  module.exports = BookingSystem;