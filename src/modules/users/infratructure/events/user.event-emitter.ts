import { EventEmitter } from "events";

export class UserEventEmitter {
  private emitter = new EventEmitter();

  emit(event: string, payload: any) {
    this.emitter.emit(event, payload);
  }

  on(event: string, handler: (payload: any) => void) {
    this.emitter.on(event, handler);
  }
}