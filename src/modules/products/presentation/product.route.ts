import Elysia, { Context } from "elysia";
import { productController } from "./product.controller";
import { Logger } from "../../../core/infrastructure/logger/logger";

export const productRoute = new Elysia({
  prefix: '/products'
})
  .get('/', (ctx: Context) => {
    const logger = Logger.create('ProductRoute');
    logger.info(`Context received: ${JSON.stringify(ctx)}`, ctx);

    return productController.getAllProducts();
  })
  .get('/:id', ({ params }: { params: { id: string } }) => {
    const logger = Logger.create('ProductRoute');
    logger.info(`Fetching product with ID: ${params.id}`);
    const { id } = params;
    return productController.getProductById(Number(id));
  })