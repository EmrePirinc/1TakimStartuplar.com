type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: unknown;
}

function createLogEntry(level: LogLevel, message: string, data?: unknown): LogEntry {
  return {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...(data !== undefined && { data }),
  };
}

function formatLog(entry: LogEntry): string {
  const base = `[${entry.timestamp}] ${entry.level.toUpperCase()}: ${entry.message}`;
  if (entry.data !== undefined) {
    return `${base} ${JSON.stringify(entry.data)}`;
  }
  return base;
}

export const logger = {
  debug(message: string, data?: unknown): void {
    if (process.env.NODE_ENV === "development") {
      const entry = createLogEntry("debug", message, data);
      // biome-ignore lint/suspicious/noConsole: logger is the approved console wrapper
      console.debug(formatLog(entry));
    }
  },

  info(message: string, data?: unknown): void {
    const entry = createLogEntry("info", message, data);
    // biome-ignore lint/suspicious/noConsole: logger is the approved console wrapper
    console.info(formatLog(entry));
  },

  warn(message: string, data?: unknown): void {
    const entry = createLogEntry("warn", message, data);
    // biome-ignore lint/suspicious/noConsole: logger is the approved console wrapper
    console.warn(formatLog(entry));
  },

  error(message: string, data?: unknown): void {
    const entry = createLogEntry("error", message, data);
    // biome-ignore lint/suspicious/noConsole: logger is the approved console wrapper
    console.error(formatLog(entry));
  },
};
