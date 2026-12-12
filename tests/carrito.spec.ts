import { test } from '../fixtures/test';

// CP-HU07-004: agregar dos unidades y comprobar confirmación, contador y total.
test('agregar dos unidades de un producto al carrito', async ({ catalog, product, cart }) => {
  await catalog.openProduct('Combination Pliers');
  const price = await product.unitPriceInCents();
  await product.addToCart(2);
  await product.expectCartCount(2);
  await cart.open();
  await cart.expectProduct('Combination Pliers', 2, price);
});

// CP-HU07-006: eliminar el único producto y dejar el carrito vacío.
test('eliminar el último producto del carrito', async ({ catalog, product, cart }) => {
  await catalog.openProduct('Combination Pliers');
  const price = await product.unitPriceInCents();
  await product.addToCart(1);
  await product.expectCartCount(1);
  await cart.open();
  await cart.expectProduct('Combination Pliers', 1, price);
  await cart.removeProduct('Combination Pliers');
  await cart.expectEmpty();
});
