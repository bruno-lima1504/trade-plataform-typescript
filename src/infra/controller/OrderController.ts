import type GetOrder from "../../application/usecase/GetOrder.ts";
import type PlaceOrder from "../../application/usecase/PlaceOrder.ts";
import type HttpServer from "../http/HttpServer.ts";

export default class OrderController {
  constructor(
    readonly httpServer: HttpServer,
    readonly placeOrder: PlaceOrder,
    readonly getOrder: GetOrder,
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
  }
}
