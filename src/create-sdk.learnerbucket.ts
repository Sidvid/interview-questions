class SDK {
  private events: string[] = [];

  logEvent(event: string) {
    this.events.push(event);
  }

  private hitServer(message: string, isPass: boolean): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (isPass) {
          resolve(message);
        } else {
          reject(new Error("fail"));
        }
      }, 1000);
    });
  }

  async send() {
    for (let i = 0; i < this.events.length; i++) {
      const elem = this.events[i] as string;

      try {
        const response = await this.hitServer(elem, (i + 1) % 5 !== 0);
        console.log(`Analytics sent ${response}`);
      } catch (error) {
        console.log(`Failed to send event ${elem}`);
        console.log("Retrying sending event " + elem);
        try {
          const response = await this.hitServer(elem, true);
          console.log(`Analytics sent ${response}`);
        } catch {}
      }
    }
  }
}

// Usage
const sdk = new SDK();
for (let i = 1; i <= 12; i++) {
  sdk.logEvent(`event ${i}`);
}
sdk.send();
