# Bloque 2: exploración y casos de prueba

**Nombre:** Juan Pablo Isaza Ortíz  
**Modalidad:** Individual  
**Fecha:** 12 de diciembre de 2026  
**Aplicación:** https://with-bugs.practicesoftwaretesting.com  
**Historia:** HU-07 - Encontrar productos y gestionar el carrito

## Preguntas al Product Owner

| Criterio | Preguntas |
| --- | --- |
| 1. Orden y filtro por precio | ¿Se debe ordenar en ambos sentidos? ¿El orden aplica a todo el catálogo o solo a la página actual? ¿Los extremos del rango se incluyen? ¿Se conserva el filtro al cambiar de página y qué se muestra si no hay coincidencias? |
| 2. Elegir cantidad y agregar | ¿Solo se permiten cantidades enteras desde 1? ¿Qué pasa cuando no hay existencias o se pide más de lo disponible? Si agrego otra vez el mismo producto, ¿se suman las cantidades en una sola fila? |
| 3. Confirmación | ¿Qué mensaje debe aparecer y durante cuánto tiempo? ¿Solo se confirma cuando el producto ya quedó guardado? ¿Cómo se informa una operación fallida? |
| 4. Ícono del carrito | ¿El contador muestra unidades totales o productos diferentes? ¿Qué debe mostrar cuando el carrito está vacío? ¿Debe cambiar también al modificar cantidades y eliminar? |
| 5. Precios y total | ¿En qué moneda se muestran los valores? ¿El total incluye impuestos, envío o descuentos? ¿Cómo se redondean los decimales? ¿Al cambiar una cantidad se guarda al salir del campo o hace falta un botón? |
| 6. Eliminar | ¿Se elimina toda la fila o una sola unidad? ¿Se pide confirmación? ¿Qué mensaje queda al eliminar el último producto? |
| 7. Límite razonable | ¿Cuál es el máximo por producto? ¿Depende del inventario? ¿Es el mismo en el detalle y en el carrito? ¿Se rechaza el exceso o se ajusta automáticamente al máximo? |
| HU-07. Cambiar cantidades | La historia menciona cambiar cantidades, pero no tiene un criterio propio. ¿Se debe poder editar directamente en el carrito y actualizar el importe sin recargar? |

## Datos y reglas para diseñar los casos

Los precios observados son: Combination Pliers, $14.15; Bolt Cutters, $48.41; Slip Joint Pliers, $9.17. Los importes se expresan con el símbolo `$` que muestra la tienda, sin asumir una moneda que el enunciado no indica.

Para estos casos tomo como referencia cantidades enteras desde 1, un contador de unidades y la suma de precio por cantidad, sin agregar cargos que no aparezcan en el carrito. Son reglas de trabajo pendientes de confirmar con el Product Owner.

El máximo no está definido en la historia. Durante la exploración, el detalle ajustó 1000 a 99 y el carrito ajustó 100 a 10. Esa diferencia se consulta al Product Owner; por sí sola no demuestra cuál límite es el correcto.

Cada caso debe comenzar con el carrito indicado en sus precondiciones. Los resultados obtenidos que se incluyen abajo corresponden a la exploración; no se presentan como una ejecución completa y aislada de los ocho casos. Los dos casos del bloque 3 sí tienen una ejecución automatizada completa en la versión normal.

## Casos de prueba

### CP-HU07-001 - Ordenar el catálogo por precio en ambos sentidos

- **Módulo:** Catálogo.
- **Criterio:** 1.
- **Precondiciones:** Cliente registrado con sesión iniciada; catálogo cargado; sin filtros de categoría o marca; rango de precio de 0 a 200.
- **Datos de prueba:** `Price (Low - High)` y `Price (High - Low)`.
- **Pasos:**
  1. Abrir el catálogo.
  2. Seleccionar `Price (Low - High)` y esperar el listado.
  3. Comparar los precios consecutivos y continuar a la siguiente página para revisar la continuidad del orden.
  4. Volver al inicio y repetir con `Price (High - Low)`.
- **Resultado esperado:** En orden ascendente, ningún precio debe ser menor que el anterior. En descendente, ninguno debe ser mayor. El orden se mantiene entre páginas.
- **Resultado obtenido:** En la primera página, la opción ascendente comenzó con $125.23, $119.24 y $100.79. La descendente comenzó con $4.92, $9.17 y $11.14.
- **Estado:** Fallido desde la primera página; no se continuó con la revisión entre páginas. Ver ERR-01.

### CP-HU07-002 - Filtrar productos dentro de un rango de precio

- **Módulo:** Catálogo.
- **Criterio:** 1.
- **Precondiciones:** Cliente con sesión iniciada; sin filtros de categoría o marca.
- **Datos de prueba:** Precio mínimo 10 y máximo 20; Combination Pliers a $14.15; Slip Joint Pliers a $9.17; Bolt Cutters a $48.41.
- **Pasos:**
  1. Abrir el catálogo.
  2. Ajustar el rango de precio a 10-20.
  3. Esperar la actualización del listado.
  4. Revisar los precios y las demás páginas de resultados, si existen.
- **Resultado esperado:** Solo aparecen productos con precio entre $10.00 y $20.00. Combination Pliers puede aparecer; Slip Joint Pliers y Bolt Cutters quedan fuera.
- **Resultado obtenido:** Aparecieron Bolt Cutters a $48.41 y Slip Joint Pliers a $9.17 con el rango 10-20 seleccionado.
- **Estado:** Fallido desde la primera página. Ver ERR-06.

### CP-HU07-003 - Consultar un rango sin productos

- **Módulo:** Catálogo.
- **Criterio:** 1. Escenario sin coincidencias.
- **Precondiciones:** Cliente con sesión iniciada; catálogo sin productos entre $190 y $200; sin otros filtros.
- **Datos de prueba:** Rango 190-200.
- **Pasos:**
  1. Abrir el catálogo.
  2. Ajustar el rango a 190-200.
  3. Esperar la actualización.
  4. Revisar el mensaje y el listado.
- **Resultado esperado:** No aparecen tarjetas de productos. Se informa que no hay resultados y se permite cambiar o limpiar el filtro.
- **Resultado obtenido:** El listado siguió mostrando productos como Combination Pliers a $14.15 y Bolt Cutters a $48.41.
- **Estado:** Fallido. Ver ERR-06.

### CP-HU07-004 - Agregar dos unidades y revisar confirmación, contador y total

- **Módulo:** Detalle de producto y carrito.
- **Criterios:** 2, 3, 4 y 5.
- **Precondiciones:** Cliente con sesión iniciada; carrito vacío; Combination Pliers disponible.
- **Datos de prueba:** Combination Pliers; cantidad 2; precio observado $14.15; total esperado $28.30.
- **Pasos:**
  1. Abrir Combination Pliers desde el catálogo.
  2. Elegir la cantidad 2.
  3. Presionar `Add to cart`.
  4. Revisar la confirmación y el contador del carrito.
  5. Abrir el carrito y comparar nombre, cantidad, precio y total.
- **Resultado esperado:** Se confirma que el producto fue agregado. El contador muestra 2 y el carrito contiene una sola fila de Combination Pliers, cantidad 2, precio $14.15 y total $28.30.
- **Resultado obtenido:** En la exploración apareció `Oeps, something went wrong.` al agregar Combination Pliers, aunque después sí estaba en el carrito. El carrito explorado también tenía Bolt Cutters, por lo que no se completó esta ejecución manual con carrito vacío.
- **Estado:** Fallo observado en la confirmación (ERR-02). Ejecución completa automatizada aprobada en la versión normal, bloque 3.

### CP-HU07-005 - Cambiar una cantidad y recalcular la compra

- **Módulo:** Carrito.
- **Criterios:** 4 y 5; cambio de cantidad de HU-07.
- **Precondiciones:** Cliente con sesión iniciada; carrito con 2 Bolt Cutters y 2 Combination Pliers.
- **Datos de prueba:** Bolt Cutters a $48.41; Combination Pliers a $14.15; nueva cantidad de Combination Pliers: 3. Total esperado: (2 × $48.41) + (3 × $14.15) = $139.27.
- **Pasos:**
  1. Abrir el carrito.
  2. Cambiar la cantidad de Combination Pliers de 2 a 3.
  3. Salir del campo con Tab.
  4. Revisar cantidades, contador, subtotales y total.
- **Resultado esperado:** Se conservan las 2 unidades de Bolt Cutters y se muestran 3 de Combination Pliers. El contador muestra 5. Los subtotales son $96.82 y $42.45; el total es $139.27.
- **Resultado obtenido:** La cantidad pasó a 3 y el contador a 5. Los subtotales siguieron en $00.00 y el total mostrado fue $139.26.
- **Estado:** Fallido. Ver ERR-03.

### CP-HU07-006 - Eliminar el último producto del carrito

- **Módulo:** Carrito.
- **Criterios:** 4, 5 y 6.
- **Precondiciones:** Cliente con sesión iniciada; carrito con una unidad de Combination Pliers y ningún otro producto.
- **Datos de prueba:** Combination Pliers; cantidad 1.
- **Pasos:**
  1. Abrir el carrito.
  2. Comprobar que el producto esté en la lista.
  3. Presionar la X de su fila.
  4. Revisar el listado, el total y el ícono del carrito.
- **Resultado esperado:** Desaparece la fila, el carrito informa que está vacío y el contador queda en cero o se oculta. No queda un importe pendiente por el producto eliminado.
- **Resultado obtenido:** Durante la exploración, la X de Bolt Cutters no eliminó su fila de un carrito con dos productos (ERR-04). La variante de último producto quedó para la automatización.
- **Estado:** Ejecución manual de esta variante no completada; ejecución automatizada aprobada en la versión normal, bloque 3.

### CP-HU07-007 - Rechazar una cantidad negativa

- **Módulo:** Carrito.
- **Criterios:** 2 y 5; validación de cantidades de HU-07.
- **Precondiciones:** Cliente con sesión iniciada; carrito con Combination Pliers.
- **Datos de prueba:** Cantidad -1.
- **Pasos:**
  1. Abrir el carrito.
  2. Escribir -1 en la cantidad de Combination Pliers.
  3. Salir del campo con Tab.
  4. Revisar el valor y los mensajes de validación.
- **Resultado esperado:** No se conserva una cantidad negativa como si fuera válida. Se informa el problema o se vuelve a una cantidad permitida, sin cambiar la compra a un estado inválido.
- **Resultado obtenido:** El campo conservó -1 después de salir de él, sin un mensaje visible que explicara el problema. No se verificó que ese valor se guardara en el servidor.
- **Estado:** Fallido en la validación de pantalla. Ver ERR-05.

### CP-HU07-008 - Evitar cantidades superiores al máximo permitido

- **Módulo:** Detalle de producto y carrito.
- **Criterio:** 7. Escenario de límite y exceso.
- **Precondiciones:** Cliente con sesión iniciada; producto disponible; máximo por producto confirmado por el Product Owner. Para explorar se usan los límites visibles de cada pantalla.
- **Datos de prueba:** Máximo M; cantidad M y cantidad M+1. En la exploración: 1000 en el detalle y 100 en el carrito.
- **Pasos:**
  1. Abrir un producto e ingresar M.
  2. Comprobar que M se acepte cuando haya existencias suficientes.
  3. Ingresar M+1 y revisar la respuesta.
  4. Repetir la comprobación en el carrito.
- **Resultado esperado:** M se acepta si hay existencias. M+1 se rechaza con una explicación o se ajusta al máximo. Ambas pantallas usan la misma regla confirmada.
- **Resultado obtenido:** El detalle ajustó 1000 a 99 y mostró que se pueden pedir como máximo 99 unidades. En el carrito, 100 se ajustó a 10. No se completó la comprobación exacta M/M+1 con una regla de negocio confirmada.
- **Estado:** Pendiente de aclaración del máximo. No se clasifica como error confirmado.

## Cobertura

| Criterio | Casos |
| --- | --- |
| 1. Orden y filtro de precios | 001, 002 y 003 |
| 2. Elegir cantidad y agregar | 004 y 007 |
| 3. Confirmación al agregar | 004 |
| 4. Ícono del carrito | 004, 005 y 006 |
| 5. Precio y total | 004, 005, 006 y 007 |
| 6. Eliminar productos | 006 |
| 7. Límite de cantidad | 008 |

Los casos 001, 002, 004, 005 y 006 cubren usos normales. El 003 comprueba una búsqueda sin coincidencias; el 007 usa un dato inválido; el 008 compara el límite con un valor que lo supera.

## Reportes de errores

Entorno de exploración: Toolshop v5.0 with bugs, navegador Chromium. Las capturas son de la versión con errores. Los errores se reportan por lo observado en pantalla; no se atribuye una causa interna sin comprobarla.

### ERR-01 - Las opciones de precio ordenan en el sentido contrario

**Pasos para reproducir:**

1. Abrir el catálogo con una sesión iniciada y rango 0-200.
2. Seleccionar `Price (Low - High)` y esperar el listado.
3. Comparar los primeros precios.
4. Seleccionar `Price (High - Low)` y repetir la comparación.

**Resultado esperado:** La primera opción ordena de menor a mayor y la segunda de mayor a menor.

**Resultado obtenido:** `Low - High` muestra $125.23, $119.24 y $100.79. `High - Low` muestra $4.92, $9.17 y $11.14. Las dos opciones están invertidas.

![Orden ascendente con precios de mayor a menor](evidencias/error-01-orden-precio.jpg)

![Orden descendente con precios de menor a mayor](evidencias/error-01-orden-descendente.jpg)

### ERR-02 - Se muestra un error al agregar un producto que sí llega al carrito

**Pasos para reproducir:**

1. Iniciar sesión y abrir Combination Pliers.
2. Escribir 2 en la cantidad.
3. Presionar `Add to cart`.
4. Leer el aviso y después abrir el carrito.

**Resultado esperado:** Si el producto fue agregado, se muestra una confirmación de éxito. Si la operación falla, se informa el error y no se agrega silenciosamente.

**Resultado obtenido:** Se muestra `Oeps, something went wrong.`. Después, el carrito contiene Combination Pliers con cantidad 2. El aviso contradice la acción realizada y puede llevar a repetir la compra por equivocación.

![Aviso de error después de agregar](evidencias/error-02-agregar-carrito.jpg)

La captura de ERR-03 también muestra el producto agregado.

### ERR-03 - Los subtotales aparecen en cero y el total tiene una diferencia de un centavo

**Pasos para reproducir:**

1. Agregar 2 Bolt Cutters, a $48.41 cada uno.
2. Agregar 2 Combination Pliers, a $14.15 cada uno.
3. Abrir el carrito y revisar los importes.
4. Cambiar Combination Pliers a 3 unidades y salir del campo con Tab.
5. Volver a comparar los importes.

**Resultado esperado:** Con 2 unidades de cada producto, los subtotales son $96.82 y $28.30; el total es $125.12. Con 3 Combination Pliers, su subtotal cambia a $42.45 y la compra queda en $139.27.

**Resultado obtenido:** Las dos filas muestran $00.00 como subtotal. El total inicial es $125.11 y, al cambiar la cantidad, pasa a $139.26. En ambos ejemplos queda un centavo por debajo de la suma de los precios mostrados.

![Subtotales en cero y total de 125.11](evidencias/error-03-subtotales.jpg)

![Cantidad actualizada y total de 139.26](evidencias/error-03-cambio-cantidad.jpg)

### ERR-04 - La X del carrito no elimina el producto

**Pasos para reproducir:**

1. Iniciar sesión y tener Bolt Cutters y Combination Pliers en el carrito.
2. Abrir el carrito.
3. Presionar la X de la fila de Bolt Cutters.
4. Revisar la lista y el total una vez terminada la acción.

**Resultado esperado:** Se elimina toda la fila de Bolt Cutters y se actualizan el contador y el total.

**Resultado obtenido:** Bolt Cutters permanece en el carrito con cantidad 2. El otro producto y el total de $125.11 también permanecen. No se muestra confirmación de eliminación.

![El producto sigue en el carrito después de presionar la X](evidencias/error-04-eliminar.jpg)

### ERR-05 - El campo de cantidad permite conservar un número negativo

**Pasos para reproducir:**

1. Iniciar sesión y abrir un carrito con Combination Pliers.
2. Escribir -1 en su cantidad.
3. Salir del campo con Tab.
4. Revisar el valor y si aparece un mensaje.

**Resultado esperado:** La pantalla no conserva una cantidad negativa como válida. Debe explicar el problema o ajustar el valor a uno permitido.

**Resultado obtenido:** El campo conserva -1 sin un mensaje visible de validación. Este reporte se limita al comportamiento de la pantalla; no confirma que se permita finalizar una compra con esa cantidad.

![Cantidad negativa conservada en el campo](evidencias/error-05-cantidad-negativa.jpg)

### ERR-06 - El filtro de precio muestra productos fuera del rango

**Pasos para reproducir:**

1. Iniciar sesión y abrir el catálogo sin filtros de categoría o marca.
2. Ajustar el rango de precio a 10-20 y esperar el listado.
3. Comparar los precios con el rango seleccionado.
4. Cambiar el rango a 190-200 y revisar de nuevo.

**Resultado esperado:** Con 10-20 solo aparecen productos dentro de ese intervalo. Con 190-200 no aparecen los productos de precios inferiores y se informa si no hay coincidencias.

**Resultado obtenido:** Con 10-20 aparecen Bolt Cutters a $48.41 y Slip Joint Pliers a $9.17. Con 190-200 siguen apareciendo productos como Combination Pliers a $14.15. El rango cambia en el control, pero el listado no respeta el filtro.

![Productos fuera del rango 10-20](evidencias/error-06-filtro-precio.jpg)

![Productos fuera del rango 190-200](evidencias/error-06-rango-sin-resultados.jpg)
