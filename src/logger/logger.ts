/* eslint-disable no-console */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const isDev = __DEV__;

const format = (level: LogLevel, message: unknown, meta?: unknown) => {
  const timestamp = new Date().toISOString();
  return {
    timestamp,
    level,
    message,
    meta,
  };
};

export const logger = {
  debug(message: unknown, meta?: unknown) {
    if (isDev) {
      console.log(format('debug', message, meta));
    }
  },

  info(message: unknown, meta?: unknown) {
    console.log(format('info', message, meta));
  },

  warn(message: unknown, meta?: unknown) {
    console.warn(format('warn', message, meta));
  },

  error(message: unknown, meta?: unknown) {
    console.error(format('error', message, meta));
  },
};
