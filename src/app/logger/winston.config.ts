import * as winston from "winston";
import "winston-daily-rotate-file";

const transports = [
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.colorize(),
      winston.format.printf(({ timestamp, level, message, context, trace }) => {
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions, @typescript-eslint/no-base-to-string
        return `${timestamp} [${context}] ${level}: ${message}${trace ? `\n${trace}` : ""}`;
      }),
    ),
  }),

  new winston.transports.DailyRotateFile({
    filename: "logs/application-%DATE%.log",
    datePattern: "YYYY-MM-DD",
    zippedArchive: true,
    maxSize: "20m",
    maxFiles: "14d",
    format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  }),
];

export const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  transports,
});
