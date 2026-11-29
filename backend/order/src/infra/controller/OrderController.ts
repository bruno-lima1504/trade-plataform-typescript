import type CreateTrade from "../../application/usecase /CreateTrade.ts";
import type FillOrder from "../../application/usecase /FillOrder.ts";
import type GetOrder from "../../application/usecase /GetOrder.ts";
import type PlaceOrder from "../../application/usecase /PlaceOrder.ts";
import type HttpServer from "../http/HttpServer.ts";

export default class OrderController {
  constructor(
    readonly httpServer: HttpServer,
    readonly placeOrder: PlaceOrder,
    readonly getOrder: GetOrder,
    readonly fillOrder: FillOrder,
    readonly createTrade: CreateTrade,
  ) {
    httpServer.route("post", "/place_order", async (params: any, body: any) => {
      const input = body;
      const output = await placeOrder.execute(input);
      return {
        orderId: output.orderId,
      };
    });

    httpServer.route(
      "get",
      "/orders/:{orderId}",
      async (params: any, body: any) => {
        const orderId = params.orderId as string;
        const output = await getOrder.execute(orderId);
        return output;
      },
    );

    httpServer.route("post", "/fill_order", async (params: any, body: any) => {
      const input = body;
      await fillOrder.execute(input);
      return {};
    });

    httpServer.route(
      "post",
      "/create_trade",
      async (params: any, body: any) => {
        const input = body;
        await this.createTrade.execute(input);
        return {};
      },
    );
  }
}
