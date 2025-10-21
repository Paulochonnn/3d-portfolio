class EventEmitter {
  constructor() {
    this.callbacks = {};
  }

  on(event, callback) {
    if (!this.callbacks[event]) {
      this.callbacks[event] = [];
    }
    this.callbacks[event].push(callback);
    return this;
  }

  off(event, callback) {
    if (!this.callbacks[event]) return this;
    
    if (callback) {
      const index = this.callbacks[event].indexOf(callback);
      if (index > -1) {
        this.callbacks[event].splice(index, 1);
      }
    } else {
      delete this.callbacks[event];
    }
    
    return this;
  }

  trigger(event, args) {
    if (!this.callbacks[event]) return this;
    
    this.callbacks[event].forEach(callback => {
      callback(args);
    });
    
    return this;
  }
}

export default EventEmitter;