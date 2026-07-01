import admin from "firebase-admin";

export class PushProvider {
  async sendPush(token: string, title: string, message: string) {
    await admin.messaging().send({
      token,
      notification: {
        title,
        body: message,
      },
    });
  }
}