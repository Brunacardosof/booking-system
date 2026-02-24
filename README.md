# Booking System – Progressive Backend Project

A progressive backend system built in **JavaScript (Node.js)** that simulates a real-world booking/reservation engine with time-based rules, quota enforcement, capacity control, historical tracking and analytical reporting.

This project was designed to progressively increase in complexity across multiple levels, similar to real-world technical challenges.

---

#  Overview

This system allows:

- Users to book events for specific time intervals
- Enforcement of user booking quotas
- Enforcement of event capacity limits
- Booking completion tracking
- Detection of expired bookings (no-shows)
- Historical analysis and reporting

All logic is implemented in-memory using arrays to focus on **core backend logic and business rules**, without relying on a database.

---

#  Core Data Model

## User
```js
{
  id: "u1",
  quota: 2
}
```

- `quota` defines how many bookings the user can have active simultaneously.

---

## Event
```js
{
  id: "e1",
  capacity: 3
}
```

- `capacity` defines how many bookings can overlap for the same event.

---

## Booking
```js
{
  id: "booking_1",
  userId: "u1",
  eventId: "e1",
  startTime: 10,
  endTime: 20,
  canceledAt: null,
  completedAt: null
}
```

---

# 📊 Booking States

Booking states are derived from timestamps and flags:

| State       | Condition |
|------------|-----------|
| Active     | `startTime <= t < endTime` AND not canceled AND not completed |
| Completed  | `completedAt !== null` |
| Canceled   | `canceledAt !== null` |
| No-show    | `t >= endTime` AND not completed AND not canceled |

---

#  Project Evolution by Level

---

##  Level 1 – Core Booking Flow

Basic CRUD functionality:

- Add users
- Add events
- Create bookings
- Retrieve bookings
- Cancel bookings

Focus:
- Class design
- In-memory storage
- Validation logic
- Sequential ID generation

---

##  Level 2 – Filtering & Sorting

Added querying capabilities:

- `listEventBookings(timestamp, eventId, limit)`
- `listUserBookings(timestamp, userId, limit)`

Features:
- Active booking filtering
- Deterministic multi-level sorting:
  1. `endTime`
  2. `startTime`
  3. `id`
- Limit-based result slicing

Focus:
- Array methods (`filter`, `sort`, `map`, `slice`)
- Clean helper abstraction
- Deterministic ordering

---

##  Level 3 – Business Rule Enforcement

Introduced real backend constraints.

### User Quota
Users cannot exceed their active booking quota simultaneously.

### Event Capacity
Events cannot exceed capacity during overlapping intervals.

Overlap rule:
```js
aStart < bEnd && bStart < aEnd
```

Focus:
- Interval logic
- Concurrency control
- Overlap detection
- Real-world constraint enforcement

---

##  Level 4 – Completion, Historical Tracking & Analytics

Added state tracking and analytical capabilities.

### Booking Completion
```js
completeBooking(timestamp, bookingId)
```

- Can only complete while active
- Prevents canceling completed bookings
- Preserves historical data

---

### No-Show Detection
```js
listUserNoShows(timestamp, userId, limit)
```

- Identifies bookings that expired without completion
- Sorted by:
  1. `endTime`
  2. `startTime`
  3. `id`

---

### User Analytics 
```js
getUserStats(timestamp, userId)
```

Returns aggregated statistics:

```json
{
  "active": 1,
  "completed": 3,
  "noShows": 2,
  "canceled": 1
}
```

This provides:

- Current active bookings
- Completed bookings
- Expired bookings without completion
- Canceled bookings

Focus:
- State modeling
- Historical analysis
- Aggregation logic
- Backend reporting design

---

#  Key Concepts Practiced

- Object-Oriented Programming (OOP)
- Time interval logic
- State modeling
- Business rule validation
- Overlap detection
- Deterministic sorting
- Backend-style architecture without a database
- Progressive system evolution

---

# 🛠 Tech Stack

- Node.js
- JavaScript (ES6)
- Jest (unit testing)
- Git & GitHub

---

# 📂 Project Structure

```
booking-system/
  src/
    BookingSystem.js
  test/
    level1.test.js
    level2.test.js
    level3.test.js
    level4.test.js
  package.json
  README.md
```

---

#  Running the Project

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npm test
```

---

# 🎯 What This Project Demonstrates

- Real-world booking engine logic
- Progressive complexity management
- Clean separation of concerns using helpers
- State-based reasoning
- Analytical backend thinking
- Constraint enforcement without a database

This project simulates how production backend systems enforce constraints and track historical data over time.

---

# 🌎 Future Improvements

- REST API (Express.js)
- Database persistence (PostgreSQL or MongoDB)
- Authentication layer
- Frontend dashboard
- Deployment to cloud platform
- Performance optimization for large datasets

---

# 👨‍💻 Author

Bruna Cardoso