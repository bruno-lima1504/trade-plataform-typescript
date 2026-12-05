import type HttpClient from "../http/HttpClient.ts";

export default interface PaymentGateway {
  processTransaction(input: Input): Promise<any>;
}

export class PaymentGatewayHttp implements PaymentGateway {
  constructor(readonly httpClient: HttpClient) {}

  async processTransaction(input: Input): Promise<any> {
    if (Math.random() > 0.5) throw new Error("Out of Service");
    const [month, year] = input.creditCardExpDate.split("/");
    const creditCard = {
      nome_cartao: input.creditCardHolder,
      numero_cartao: input.creditCardNumber,
      mes_vencimento: month,
      ano_vencimento: year,
      cpf_cartao: "64111456529",
      codigo_cvv: input.creditCardCvv,
      email_cartao: "api@pjbank.com.br",
    };

    const headers = {
      "Content-Type": "application/json;charset=UTF-8",
      "X-CHAVE": "7f3115a28525cad7743858094290a850aadd232c",
    };
    const outputCreateToken = await this.httpClient.post(
      `https://sandbox.pjbank.com.br/recebimentos/93f436323d62314a51a3ad9b6785077b2ec3af1b/tokens`,
      creditCard,
      headers,
    );
    let transaction = {
      pedido_numero: "1",
      token_cartao: outputCreateToken.token_cartao,
      valor: input.amount * 100,
      parcelas: 1,
      descricao_pagamento: "",
    };
    const outputCreateTransaction = await this.httpClient.post(
      `https://sandbox.pjbank.com.br/recebimentos/93f436323d62314a51a3ad9b6785077b2ec3af1b/transacoes`,
      transaction,
      headers,
    );
    return outputCreateTransaction;
  }
}

export class PaymentGatewayFake implements PaymentGateway {
  async processTransaction(input: Input): Promise<any> {
    console.log("PaymentGatewayFake");
    const teste = Math.random();
    console.log(teste);
    if (teste > 0.5) throw new Error("Out of Service");
    return {
      autorizada: "1",
    };
  }
}

type Input = {
  creditCardHolder: string;
  creditCardNumber: string;
  creditCardExpDate: string;
  creditCardCvv: string;
  amount: number;
};
