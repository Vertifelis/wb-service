import { LoggerService } from "#app/logger/logger.service";

export const loggerMock: jest.Mocked<LoggerService> = {
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
};
