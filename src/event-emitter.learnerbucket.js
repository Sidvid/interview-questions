class Emitter {
  constructor() {
    this.allEvents = {};
  }
  subscribe(eventName, callback) {
    if (this.allEvents?.[eventName]?.length) {
      this.allEvents[eventName] = [...this.allEvents[eventName], callback];
    } else {
      this.allEvents[eventName] = [callback];
    }
  }
  emit(eventName, ...rest) {
    const allRegisteredEvents = this.allEvents[eventName];
    rest.forEach((events) => {
      const callback = allRegisteredEvents.find((name) => name === events);
      if (callback) {
        callback();
      } else {
        console.log(`This ${events} event  is not registered`);
      }
    });
  }
  showAllEvents() {
    return this.allEvents;
  }
}
const event1 = new Emitter();
const event2 = new Emitter();
const foo = () => {
  console.log("This is foo");
};
const bar = () => {
  console.log("This is bar");
};
const def = () => {
  console.log("This is def");
};
event1.subscribe("event_first", foo);
event1.subscribe("event_first", bar);
event2.subscribe("event_first", bar);
event2.subscribe("event_two", foo);
event1.emit("event_first", foo, bar, def);
