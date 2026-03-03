import { fakeTariffsBoxRatesResponse } from "tests/fakes/fake-tariffs-box-rates-response";

export const fetchSpy = jest.spyOn(global, "fetch").mockImplementation(
  jest.fn(() =>
    Promise.resolve({
      json: jest.fn(() => fakeTariffsBoxRatesResponse),
    }),
  ) as jest.Mock,
);
