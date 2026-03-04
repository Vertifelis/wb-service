jest.mock("@googleapis/sheets", () => clientMock);

export const clientMock = {
  sheets_v4: {
    Sheets: jest.fn(() => sheetsMock),
  },
};

export const sheetsMock = {
  spreadsheets: {
    get: jest.fn(),
    batchUpdate: jest.fn(),
    values: {
      update: jest.fn(),
      clear: jest.fn(),
    },
  },
};
