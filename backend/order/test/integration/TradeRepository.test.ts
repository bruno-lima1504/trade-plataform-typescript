import { afterEach, beforeEach, expect, test } from "vitest";
import type DatabaseConnection from "../../src/infra/database/DatabaseConnection.ts";
import Trade from "../../src/domain/Trade.ts";
import UUID from "../../src/domain/UUID.ts";
import { PgPromiseAdapter } from "../../src/infra/database/DatabaseConnection.ts";
import type TradeRepository from "../../src/infra/repository/TradeRepository.ts";
import { TradeRepositoryDatabase } from "../../src/infra/repository/TradeRepository.ts";

let databaseConnection: DatabaseConnection;
let tradeRepository: TradeRepository;

beforeEach(() => {
  databaseConnection = new PgPromiseAdapter();
  tradeRepository = new TradeRepositoryDatabase(databaseConnection);
});

test("Deve persistir uma negociação", async () => {
  const buyOrderId = UUID.create().getValue();
  const sellOrderId = UUID.create().getValue();
  const trade = Trade.create(
    "BTC-USD",
    buyOrderId,
    sellOrderId,
    "buy",
    1,
    60000,
  );
  await tradeRepository.save(trade);
  const savedTrade = await tradeRepository.getById(trade.getTradeId());
  expect(savedTrade.getTradeId()).toBe(trade.getTradeId());
  expect(savedTrade.marketId).toBe(trade.marketId);
  expect(savedTrade.getBuyOrderId()).toBe(trade.getBuyOrderId());
  expect(savedTrade.getSellOrderId()).toBe(trade.getSellOrderId());
  expect(savedTrade.side).toBe(trade.side);
  expect(savedTrade.quantity).toBe(trade.quantity);
  expect(savedTrade.price).toBe(trade.price);
  expect(savedTrade.timestamp).toEqual(trade.timestamp);
});

afterEach(async () => {
  await databaseConnection.close();
});
