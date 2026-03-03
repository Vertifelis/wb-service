jest.mock("knex", () => jest.fn(() => knexMock));

export const queryBuilder = {
  insert: jest.fn().mockReturnThis(),
  onConflict: jest.fn().mockReturnThis(),
  merge: jest.fn().mockReturnThis(),
};

export const knexMock = jest.fn().mockReturnValue(queryBuilder);
