/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending';

  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
  }
  
  process () {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} ${this.status}`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment{
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }

  process() {
    return super.process() + ` via Credit Card ****${this.cardNumber.slice(-4)}`;
  }

  getDetails() {
    return super.getDetails() + ` (Card: ****${this.cardNumber.slice(-4)})`;
  }
}

class PayPalPayment extends Payment{
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    return super.process() + ` via PayPal (${this.email})`;
  }

  getDetails() {
    return super.getDetails() + ` (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  let total = 0;

  for (let i = 0; i < payments.length; i++) {
    console.log(payments[i].getDetails())
    console.log(payments[i].process());
    total += payments[i].amount;
  }
  
  return total;
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
