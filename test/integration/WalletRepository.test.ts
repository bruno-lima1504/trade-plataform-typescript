import { beforeEach, test, expect, afterEach } from "vitest";
import Account from "../../src/domain/Account.ts";
import type DatabaseConnection from "../../src/infra/database/DatabaseConnection.ts";
import { PgPromiseAdapter } from "../../src/infra/database/DatabaseConnection.ts";
import type WalletRepository from "../../src/infra/repository/WalletRepository.ts";
import { WalletRepositoryDatabase } from "../../src/infra/repository/WalletRepository.ts";
import Wallet from "../../src/domain/Wallet.ts";

let databaseConnection: DatabaseConnection;
let walletRepository: WalletRepository;

beforeEach(async () => {
  databaseConnection = new PgPromiseAdapter();
  walletRepository = new WalletRepositoryDatabase(databaseConnection);
});

test("Deve persistir uma carteira de uma conta", async () => {
  const account = Account.create(
    "John Doe",
    "john.doe@gmail.com",
    "97456321558",
    "asdQWE123",
  );
  const wallet = Wallet.create(account.getAccountId());
  wallet.deposit("USD", 1000);
  await walletRepository.update(wallet);
  const savedAccount = await walletRepository.getByAccountId(
    account.getAccountId(),
  );
  expect(savedAccount.balances[0]?.assetId).toBe("USD");
  expect(savedAccount.balances[0]?.quantity).toBe(1000);
});

test("Deve atualizar a carteira de uma conta com recursos", async () => {
  const account = Account.create(
    "John Doe",
    "john.doe@gmail.com",
    "97456321558",
    "asdQWE123",
  );
  const wallet = Wallet.create(account.getAccountId());
  wallet.deposit("USD", 1000);
  await walletRepository.update(wallet);
  const updatedWallet = await walletRepository.getByAccountId(
    account.getAccountId(),
  );
  updatedWallet.deposit("USD", 1000);
  await walletRepository.update(updatedWallet);
  const updatedAccount = await walletRepository.getByAccountId(
    updatedWallet.getAccountId(),
  );
  expect(updatedAccount.balances[0]?.assetId).toBe("USD");
  expect(updatedAccount.balances[0]?.quantity).toBe(2000);
});

afterEach(async () => {
  await databaseConnection.close();
});
