import groupOrdersByLevel from "../../domain/groupOrdersByLevels.ts";
import type OrderRepository from "../../infra/repository/OrderRepository.ts";

export default class GetDepth {
  constructor(readonly orderRepository: OrderRepository) {}

  async execute(marketId: string, precision = 1): Promise<Output> {
    const orders = await this.orderRepository.listByMarketIdAndStatus(
      marketId,
      "open",
    );
    const groupedOrdersByLevel = groupOrdersByLevel(orders, precision);
    const output = {
      marketId,
      buys: groupedOrdersByLevel.buys,
      sells: groupedOrdersByLevel.sells,
    };
    return output;
  }
}

type Output = {
  buys: { price: number; quantity: number }[];
  sells: { price: number; quantity: number }[];
};
