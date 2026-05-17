// messages.js
// Centralized message data store

const messages = [
  {
    id: 1,
    sender: "Alice",
    subject: "Welcome to CANAMail",
    body: "Hi there! 👋 Welcome to CANAMail. We’re excited to have you onboard. Explore the features and happy mailing!",
  },
  {
    id: 2,
    sender: "Bob",
    subject: "Your package is ready",
    body: "Your package is ready for pickup at your nearest CANAMail location. Please bring valid ID to collect it.",
  },
  {
    id: 3,
    sender: "Charlie",
    subject: "Invoice attached",
    body: "Hello, please find attached the invoice for your recent purchase. Reach out if you have any questions.",
  }
];

// Export for use in other scripts
// (browser global pattern)
window.messages = messages;
