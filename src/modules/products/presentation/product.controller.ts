class ProductController {
  async getAllProducts() {
    return [
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
    ];
  }

  async getProductById(id: number) {
    return { id, name: `Product ${id}`, price: id * 10 };
  }
}

export const productController = new ProductController();