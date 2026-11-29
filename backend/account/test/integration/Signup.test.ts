import { beforeEach, test, expect, afterEach } from "vitest";
import { GetAccount } from "../../src/application/usecase/GetAccount";
import { Signup } from "../../src/application/usecase/Signup";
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

test("Deve criar uma conta", async () => {
  const signup = new Signup(accountRepository);
  const getAccount = new GetAccount(accountRepository);
  const input = {
    name: "John Doe",
    email: "john.doe@gmail.com",
    document: "97456321558",
    password: "asdQWE123",
  };
  const outputSignup = await signup.execute(input);
  const outputGetAccount = await getAccount.execute(outputSignup.accountId);
  expect(outputGetAccount.accountId).toBe(outputSignup.accountId);
  expect(outputGetAccount.name).toBe(input.name);
  expect(outputGetAccount.email).toBe(input.email);
  expect(outputGetAccount.document).toBe(input.document);
  expect(outputGetAccount.password).toBe(input.password);
});

afterEach(async () => {
  await databaseConnection.close();
});
