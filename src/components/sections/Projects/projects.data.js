export const backendProjects = [
  {
    id: "restaurant-reservation",
    // number: "01",
    category: "BACKEND · TEAM PROJECT",
    title: "Restaurant Reservation System",
    summary:
      "A role-based restaurant platform that streamlines table reservations, daily operations, and customer communication.",
    overview:
      "A web-based system designed to make restaurant information accessible, simplify table bookings, and support restaurant teams with day-to-day management workflows.",
    role: "Team project",
    stack: ["PHP", "Laravel 9+", "MySQL", "JWT", "Cron Jobs", "Postman"],
    capabilities: [
      {
        title: "Role-based access",
        description:
          "Separate privileges for Admin, Manager, Customer, and Waiter roles, with role and permission management.",
      },
      {
        title: "Reservation lifecycle",
        description:
          "Customers can create, edit, and cancel reservations. Managers can review, confirm, or reject bookings, while waiters can confirm arrivals and complete reservations.",
      },
      {
        title: "Restaurant operations",
        description:
          "Management of tables, restaurant information, departments, dishes, categories, events, ratings, and favorites.",
      },
      {
        title: "Notifications & reporting",
        description:
          "Email and Telegram notification options, plus scheduled daily status reports for administrators and department managers.",
      },
      {
        title: "Additional services",
        description:
          "Electronic bill payment and table availability viewing for a selected time.",
      },
    ],
    security: [
      "JWT authentication",
      "Rate limiting",
      "CSRF protection",
      "XSS and SQL injection protections",
    ],
    workflow: [
      "Customer submits a reservation",
      "Manager reviews the request",
      "Reservation is confirmed or rejected",
      "Waiter confirms arrival and completes the booking",
      "The table becomes available for reuse",
    ],
    links: {
      github: "https://github.com/KhatoonBadrea/Restaurant_Reservation_System",
    },
    note:
      "Project details are based on the repository README. The repository identifies this as a team project; individual contribution details are not specified here.",
  },

  {
    id: "hotel-management",
    // number: "02",
    category: "BACKEND · TEAM PROJECT",
    title: "Hotel Management System",
    summary:
      "A hotel operations platform for managing guests, room bookings, availability, reporting, and notifications.",
    overview:
      "A Laravel-based hotel management system that helps administrators manage bookings, guest information, room availability, and related hotel operations. The repository also documents Docker support and AI services as project features.",
    role: "Team project",
    stack: ["PHP 8.2+", "Laravel 10+", "MySQL", "Docker", "Composer"],
    capabilities: [
      {
        title: "User management",
        description:
          "User management for administrators, clients, and guests.",
      },
      {
        title: "Room booking & availability",
        description:
          "Manage room reservations and room availability, including a documented admin view for rooms whose reservations are due to expire within 24 hours.",
      },
      {
        title: "Reporting & notifications",
        description:
          "Reporting and notification features to support hotel administration and operational follow-up.",
      },
      {
        title: "AI services",
        description:
          "AI services are listed among the project features in the repository README; specific use cases are not described there.",
      },
      {
        title: "Docker deployment",
        description:
          "The repository provides a Docker-based setup path alongside the standard local Laravel installation.",
      },
    ],
    security: [
      "Authentication through the application login",
      "Role-oriented user management",
    ],
    workflow: [
      "Administrator accesses the hotel management panel",
      "Guest and client information is managed",
      "Room bookings are created and maintained",
      "Room availability and upcoming reservation expirations are monitored",
      "Reports and notifications support hotel operations",
    ],
    links: {
      github: "https://github.com/KhatoonBadrea/Hotel_Management_System",
    },
    note:
      "Based on the repository README and visible repository history. The README lists Khatoon among the project contributors; individual implementation responsibilities are not specified.",
  },
  {
    id: "air-ticket-booking",
    // number: "03",
    category: "BACKEND · PHP / LARAVEL",
    title: "Air Ticket Booking System",
    summary:
      "A flight booking platform with payment handling, booking lifecycle rules, automated notifications, and daily reporting.",
    overview:
      "A Laravel application that enables registered users to book and manage flight reservations, make payments, cancel eligible bookings, and receive booking-related notifications.",
    role: "Repository project",
    stack: ["PHP 8+", "Laravel 10+", "MySQL", "Stripe", "Queues & Jobs", "Postman"],
    capabilities: [
      {
        title: "Flight administration",
        description:
          "Administrators can create, edit, delete, and restore flights, and remove pending bookings one day before departure or canceled bookings.",
      },
      {
        title: "Booking lifecycle",
        description:
          "Registered users can create, modify, and cancel bookings, subject to the documented one-day-before-flight rule.",
      },
      {
        title: "Payments & refunds",
        description:
          "Online payment through Stripe and refunds for cancellations made at least one day before the flight.",
      },
      {
        title: "Asynchronous notifications",
        description:
          "Queues and Jobs handle asynchronous email processing for booking confirmation after payment and cancellation with refund. Telegram notification work is also visible in the repository's recent commit history.",
      },
      {
        title: "Daily reporting",
        description:
          "Admin or manager daily reports include payment and reservation lists. Repository history also documents work on generating daily booking reports as Excel files.",
      },
    ],
    security: [
      "Rate limiting",
      "XSS protection",
      "SQL injection protection",
      "CSRF protection",
    ],
    workflow: [
      "User selects a flight and creates a booking",
      "User completes the payment",
      "The booking is confirmed and a notification is sent",
      "Eligible changes or cancellations are processed",
      "A qualifying cancellation triggers a refund and notification",
    ],
    links: {
      github: "https://github.com/KhatoonBadrea/Air_ticket_booking_system",
    },
    note:
      "Based on the repository README and visible repository history. The README describes the booking, payment, security, and queue features; recent commits document Telegram notifications and Excel report work.",
  },
];
