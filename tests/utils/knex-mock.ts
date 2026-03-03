jest.mock("knex", () => jest.fn(() => knexMock));

export const queryBuilder = {
  select: jest.fn().mockReturnThis(),
  insert: jest.fn().mockReturnThis(),
  where: jest.fn().mockReturnThis(),
  onConflict: jest.fn().mockReturnThis(),
  merge: jest.fn().mockReturnThis(),
  orderByRaw: jest.fn().mockReturnThis(),
};

export const knexMock = jest.fn().mockReturnValue(queryBuilder);
