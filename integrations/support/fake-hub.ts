import { afterEach, vi } from "vitest";

type Listener = () => void;

const state = {
  isDown: false,
  watched: [] as string[],
  listeners: [] as Listener[],
  onClose: undefined as Listener | undefined,
  stops: 0,
};

export const hub = {
  get watched() {
    return state.watched;
  },
  get stops() {
    return state.stops;
  },
  goDown() {
    state.isDown = true;
  },
  disconnect() {
    state.onClose?.();
  },
  reportChange() {
    state.listeners.forEach((listener) => listener());
  },
};

class FakeConnection {
  on(_event: string, listener: Listener) {
    state.listeners.push(listener);
  }

  onclose(listener: Listener) {
    state.onClose = listener;
  }

  async start() {
    if (state.isDown) {
      throw new Error("The hub is down.");
    }
  }

  async invoke(_method: string, submissionId: string) {
    state.watched.push(submissionId);
  }

  async stop() {
    state.stops += 1;
  }
}

vi.mock("@microsoft/signalr", () => ({
  HttpTransportType: { WebSockets: 1 },
  LogLevel: { None: 6 },
  HubConnectionBuilder: class {
    withUrl() {
      return this;
    }

    configureLogging() {
      return this;
    }

    build() {
      return new FakeConnection();
    }
  },
}));

afterEach(() => {
  state.isDown = false;
  state.watched = [];
  state.listeners = [];
  state.onClose = undefined;
  state.stops = 0;
});
