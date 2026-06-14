export function createLogger(prefix = 'crawler') {
  return {
    info(message, meta = undefined) {
      console.log(formatLog('INFO', prefix, message, meta));
    },
    warn(message, meta = undefined) {
      console.warn(formatLog('WARN', prefix, message, meta));
    },
    error(message, meta = undefined) {
      console.error(formatLog('ERROR', prefix, message, meta));
    }
  };
}

function formatLog(level, prefix, message, meta) {
  const base = `[${new Date().toISOString()}] [${level}] [${prefix}] ${message}`;
  if (!meta) return base;
  return `${base} ${JSON.stringify(meta)}`;
}
