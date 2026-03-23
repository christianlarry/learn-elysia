import Elysia from "elysia";
import { productRoute } from "./modules/products/presentation/product.route";

export const elysiaApp = new Elysia()
  // Register a route
  .use(productRoute)