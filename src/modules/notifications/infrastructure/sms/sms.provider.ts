import axios from "axios";

export class SmsProvider {
  async sendSms(to: string, message: string) {
    await axios.post("https://api.ng.termii.com/api/sms/send", {
      to,
      sms: message,
      api_key: process.env.TERMII_API_KEY,
      from: process.env.SMS_SENDER,
    });
  }
}