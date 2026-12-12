# Bloque 2

Juan Pablo Isaza Ortíz - individual

HU-07: encontrar productos y gestionar el carrito. Para esta parte usé https://with-bugs.practicesoftwaretesting.com.

## Preguntas al Product Owner

1. Sobre el orden y el precio: ¿se ordena todo el catálogo o solo la página actual? ¿Se incluyen los extremos del rango y qué debería salir si no hay productos?
2. Al agregar: ¿solo se permiten cantidades enteras desde 1? ¿Qué pasa si no hay existencias o si agrego el mismo producto otra vez?
3. Sobre la confirmación: ¿qué mensaje debe salir, cuánto dura y cómo se diferencia un error de una compra agregada correctamente?
4. Sobre el ícono: ¿cuenta unidades o productos diferentes? ¿Se oculta al quedar vacío y cambia al editar cantidades?
5. Sobre el total: ¿qué moneda se usa, se incluyen impuestos o envío y cómo se redondea? La historia también habla de cambiar cantidades: ¿se hace desde el carrito y se guarda al salir del campo?
6. Al eliminar: ¿se quita toda la fila o una unidad? ¿Se pide confirmación y qué queda al borrar el último producto?
7. Sobre el límite: ¿cuál es el máximo, depende de las existencias y debe ser igual en el detalle y el carrito? ¿El exceso se rechaza o se ajusta solo?

## Casos de prueba

Para los casos tomé cantidades enteras desde 1, el contador como número de unidades y el total como precio por cantidad, sin cargos adicionales. Eso queda pendiente de confirmar con el Product Owner. Uso el símbolo $ que muestra la tienda.

Los resultados son de la exploración en la versión con errores. Los casos sin ejecución completa se indican en su estado. La ejecución del 004 y el 006 en la versión normal está en [evidencias](evidencias/ejecucion.md).

### Caso de prueba 1

**ID:** CP-HU07-001

**Nombre:** Ordenar el catálogo por precio

**Módulo:** Catálogo

**Precondiciones:** Cliente registrado con sesión iniciada, catálogo cargado, sin filtros de marca o categoría y rango de precio 0-200.

**Datos de prueba:** Price (Low - High) y Price (High - Low).

**Pasos:**

1. Abrir el catálogo.
2. Seleccionar Price (Low - High) y esperar la actualización.
3. Comparar los precios y pasar a la siguiente página para revisar que continúe el orden.
4. Volver al inicio y repetir con Price (High - Low).

**Resultado esperado:** Los precios quedan de menor a mayor en Low - High y de mayor a menor en High - Low. El orden se mantiene entre páginas.

**Resultado obtenido:** Low - High mostró $125.23, $119.24 y $100.79; High - Low mostró $4.92, $9.17 y $11.14. No continué a las otras páginas porque ya fallaba en la primera. Ver ERR-01.

**Estado:** Fallido.

### Caso de prueba 2

**ID:** CP-HU07-002

**Nombre:** Filtrar productos por precio

**Módulo:** Catálogo

**Precondiciones:** Cliente registrado con sesión iniciada y sin filtros de marca o categoría.

**Datos de prueba:** Rango 10-20. Combination Pliers: $14.15; Slip Joint Pliers: $9.17; Bolt Cutters: $48.41.

**Pasos:**

1. Abrir el catálogo.
2. Ajustar el rango de precio a 10-20 y esperar la actualización.
3. Revisar los precios de los productos y las demás páginas si aparecen.

**Resultado esperado:** Solo aparecen productos entre $10 y $20. Combination Pliers puede aparecer; Slip Joint Pliers y Bolt Cutters quedan fuera.

**Resultado obtenido:** Aparecieron Bolt Cutters a $48.41 y Slip Joint Pliers a $9.17 con el rango 10-20 seleccionado. Ver ERR-06.

**Estado:** Fallido desde la primera página.

### Caso de prueba 3

**ID:** CP-HU07-003

**Nombre:** Consultar un rango sin productos

**Módulo:** Catálogo

**Precondiciones:** Cliente registrado con sesión iniciada, sin otros filtros y sin productos disponibles en el rango elegido.

**Datos de prueba:** Rango 190-200.

**Pasos:**

1. Abrir el catálogo.
2. Ajustar el rango a 190-200 y esperar la actualización.
3. Revisar el listado y el mensaje de resultados.

**Resultado esperado:** No aparecen productos. Se muestra un aviso de que no hay resultados y se permite cambiar el filtro.

**Resultado obtenido:** Siguieron apareciendo productos fuera del rango, como Combination Pliers a $14.15. Ver ERR-06.

**Estado:** Fallido.

### Caso de prueba 4

**ID:** CP-HU07-004

**Nombre:** Agregar dos unidades al carrito

**Módulo:** Detalle de producto y carrito

**Precondiciones:** Cliente registrado con sesión iniciada, carrito vacío y Combination Pliers disponible.

**Datos de prueba:** Combination Pliers; cantidad 2; precio $14.15; total $28.30.

**Pasos:**

1. Abrir Combination Pliers desde el catálogo.
2. Ingresar 2 en la cantidad y presionar Add to cart.
3. Revisar el mensaje de confirmación y el contador.
4. Abrir el carrito y comprobar el producto, la cantidad, el precio y el total.

**Resultado esperado:** Se confirma que el producto fue agregado. El contador muestra 2 y el carrito contiene una fila con cantidad 2, precio $14.15 y total $28.30.

**Resultado obtenido:** En la exploración salió “Oeps, something went wrong.”, aunque el producto sí apareció en el carrito. Ese carrito también tenía Bolt Cutters, por lo que no completé la ejecución manual con carrito vacío. Ver ERR-02. La ejecución completa en la versión normal pasó con Playwright.

**Estado:** Fallido en la confirmación observada; ejecución manual completa pendiente. Aprobado en la versión normal del bloque 3.

### Caso de prueba 5

**ID:** CP-HU07-005

**Nombre:** Cambiar la cantidad de un producto

**Módulo:** Carrito

**Precondiciones:** Cliente registrado con sesión iniciada y carrito con 2 Bolt Cutters y 2 Combination Pliers.

**Datos de prueba:** Bolt Cutters: $48.41; Combination Pliers: $14.15. Nueva cantidad de Combination Pliers: 3.

**Pasos:**

1. Abrir el carrito.
2. Cambiar la cantidad de Combination Pliers de 2 a 3.
3. Salir del campo con Tab.
4. Revisar las cantidades, el contador, los subtotales y el total.

**Resultado esperado:** Quedan 2 Bolt Cutters y 3 Combination Pliers. El contador muestra 5; los subtotales son $96.82 y $42.45; el total es $139.27.

**Resultado obtenido:** La cantidad cambió a 3 y el contador a 5, pero los subtotales quedaron en $00.00 y el total fue $139.26. Ver ERR-03.

**Estado:** Fallido.

### Caso de prueba 6

**ID:** CP-HU07-006

**Nombre:** Eliminar el último producto del carrito

**Módulo:** Carrito

**Precondiciones:** Cliente registrado con sesión iniciada y carrito con un único producto.

**Datos de prueba:** Una unidad de Combination Pliers.

**Pasos:**

1. Abrir el carrito y comprobar que solo esté Combination Pliers.
2. Presionar la X de su fila.
3. Revisar el listado, el importe pendiente y el contador.

**Resultado esperado:** Desaparece el producto y se informa que el carrito está vacío. El contador se oculta o queda en cero y no queda un importe pendiente.

**Resultado obtenido:** No completé esta variante manualmente en la versión con errores. Allí la X no eliminó Bolt Cutters de un carrito con dos productos, como aparece en ERR-04. El caso de eliminar el último producto sí pasó con Playwright en la versión normal.

**Estado:** Pendiente de ejecución manual completa en la versión con errores. Aprobado en la versión normal del bloque 3.

### Caso de prueba 7

**ID:** CP-HU07-007

**Nombre:** Rechazar una cantidad negativa

**Módulo:** Carrito

**Precondiciones:** Cliente registrado con sesión iniciada y Combination Pliers en el carrito.

**Datos de prueba:** Cantidad -1.

**Pasos:**

1. Abrir el carrito.
2. Escribir -1 en la cantidad de Combination Pliers.
3. Salir del campo con Tab y revisar el valor y los mensajes.

**Resultado esperado:** No se conserva una cantidad negativa como válida. Se explica el problema o se vuelve a una cantidad permitida.

**Resultado obtenido:** El campo conservó -1 sin un mensaje visible de validación. No comprobé que ese valor se guardara en el servidor ni que permitiera terminar la compra. Ver ERR-05.

**Estado:** Fallido en la validación de pantalla.

### Caso de prueba 8

**ID:** CP-HU07-008

**Nombre:** Evitar cantidades superiores al máximo

**Módulo:** Detalle de producto y carrito

**Precondiciones:** Cliente registrado con sesión iniciada, producto disponible y máximo confirmado con el Product Owner.

**Datos de prueba:** Máximo permitido M y cantidad M+1. En la exploración se usaron 1000 en el detalle y 100 en el carrito.

**Pasos:**

1. Abrir el producto e ingresar M, con existencias suficientes.
2. Comprobar que se acepte y luego ingresar M+1.
3. Revisar si se rechaza o se ajusta la cantidad.
4. Repetir la comprobación en el carrito.

**Resultado esperado:** M se acepta cuando hay existencias. M+1 se rechaza o se ajusta al máximo, con la misma regla en las dos pantallas.

**Resultado obtenido:** El detalle ajustó 1000 a 99 y el carrito ajustó 100 a 10. No comprobé M y M+1 con un máximo confirmado, por lo que no lo marqué como error seguro.

**Estado:** Pendiente de aclaración del máximo con el Product Owner.

## Errores encontrados

Los revisé en Toolshop v5.0 with bugs con Chromium. Las capturas son de esa versión.

ERR-01. El orden de precios está al revés.

Para repetirlo: iniciar sesión, abrir el catálogo con rango 0-200, elegir Price (Low - High), esperar y comparar precios. Después repetir con Price (High - Low).

Debería ordenar de menor a mayor y luego de mayor a menor. Lo que pasó fue que Low - High mostró $125.23, $119.24 y $100.79; High - Low mostró $4.92, $9.17 y $11.14. Ya fallaba en la primera página y no seguí revisando las otras.

[Orden Low - High](evidencias/error-01-orden-precio.jpg)

[Orden High - Low](evidencias/error-01-orden-descendente.jpg)

ERR-02. Sale un error aunque el producto sí se agrega.

Para repetirlo: iniciar sesión, abrir Combination Pliers, poner cantidad 2, presionar Add to cart y después abrir el carrito.

Debería confirmar que se agregó. Lo que pasó fue que salió “Oeps, something went wrong.”, pero después el producto sí estaba en el carrito con cantidad 2. El carrito también tenía Bolt Cutters.

[Mensaje al agregar](evidencias/error-02-agregar-carrito.jpg)

ERR-03. Los subtotales salen en cero y al total le falta un centavo.

Para repetirlo: agregar 2 Bolt Cutters a $48.41 y 2 Combination Pliers a $14.15, y abrir el carrito. Después cambiar Combination Pliers a 3 y salir con Tab.

Debería mostrar subtotales de $96.82 y $28.30, con total $125.12. Al cambiar a 3, serían $96.82 y $42.45, con total $139.27. Lo que pasó fue que los subtotales quedaron en $00.00 y los totales fueron $125.11 y $139.26.

[Importes iniciales](evidencias/error-03-subtotales.jpg)

[Importes después de cambiar la cantidad](evidencias/error-03-cambio-cantidad.jpg)

ERR-04. La X no elimina el producto.

Para repetirlo: iniciar sesión, tener Bolt Cutters y Combination Pliers en el carrito, abrirlo y presionar la X de Bolt Cutters.

Debería desaparecer esa fila y actualizarse el contador y el total. Lo que pasó fue que Bolt Cutters siguió con cantidad 2 y el total quedó en $125.11, sin confirmación de eliminación.

[Producto después de presionar la X](evidencias/error-04-eliminar.jpg)

ERR-05. Se puede dejar una cantidad negativa en pantalla.

Para repetirlo: iniciar sesión, abrir el carrito con Combination Pliers, escribir -1 en su cantidad y salir con Tab.

Debería rechazarlo o cambiarlo por una cantidad permitida, explicando el problema. Lo que pasó fue que el campo conservó -1 sin un mensaje visible. No comprobé que se guardara en el servidor ni que dejara terminar la compra así.

[Cantidad negativa](evidencias/error-05-cantidad-negativa.jpg)

ERR-06. El filtro de precio no respeta el rango.

Para repetirlo: iniciar sesión, abrir el catálogo sin otros filtros, ajustar el precio a 10-20 y esperar el listado. Después cambiar a 190-200 y revisar otra vez.

Debería mostrar solo productos dentro del rango o avisar que no hay resultados. Lo que pasó fue que en 10-20 aparecieron Bolt Cutters a $48.41 y Slip Joint Pliers a $9.17. En 190-200 siguió apareciendo Combination Pliers a $14.15, entre otros productos por fuera del rango.

[Rango 10-20](evidencias/error-06-filtro-precio.jpg)

[Rango 190-200](evidencias/error-06-rango-sin-resultados.jpg)
