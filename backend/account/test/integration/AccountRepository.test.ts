import { beforeEach, test, expect, afterEach } from "vitest";
import Account from "../../src/domain/Account";
import DatabaseConnection, {
  PgPromiseAdapter,
} from "../../src/infra/database/DatabaseConnection";
import ORM from "../../src/infra/orm/ORM";
import AccountRepository, {
  AccountRepositoryORM,
} from "../../src/infra/repository/AccountRepository";

let databaseConnection: DatabaseConnection;
let accountRepository: AccountRepository;

beforeEach(async () => {
  databaseConnection = new PgPromiseAdapter();
  const orm = new ORM(databaseConnection);
  accountRepository = new AccountRepositoryORM(orm);
});

test("Deve persistir uma conta", async () => {
  const account = Account.create(
    "John Doe",
    "john.doe@gmail.com",
    "97456321558",
    "asdQWE123",
  );
  await accountRepository.save(account);
  const savedAccount = await accountRepository.getById(account.getAccountId());
  expect(savedAccount.getAccountId()).toBe(account.getAccountId());
  expect(savedAccount.getName()).toBe(account.getName());
  expect(savedAccount.getEmail()).toBe(account.getEmail());
  expect(savedAccount.getDocument()).toBe(account.getDocument());
  expect(savedAccount.getPassword()).toBe(account.getPassword());
  account.setName("Bob Martin");
  await accountRepository.update(account);
  const updatedAccount = await accountRepository.getById(
    account.getAccountId(),
  );
  expect(updatedAccount.getName()).toBe(account.getName());
});

afterEach(async () => {
  await databaseConnection.close();
});
