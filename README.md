# Parcial de QA - Toolshop

**Nombre:** Juan Pablo Isaza Ortíz  
**Modalidad:** Individual  
**Fecha:** 12 de diciembre de 2026

## Bloque 1: teoría aplicada

### 1. Cambio en el cálculo del total del carrito

Seguiría este orden antes de publicar el cambio:

1. **Pruebas de humo.** Primero revisaría que la tienda abra, que se pueda iniciar sesión y que un producto llegue al carrito. Son comprobaciones rápidas. Si algo tan básico falla, primero hay que resolverlo para poder seguir con las demás pruebas.
2. **Pruebas unitarias.** Revisaría el cálculo por separado: un carrito vacío, una unidad, varias unidades, varios productos y precios con decimales. Por ejemplo, dos productos de $14.15 deben dar $28.30. Empezaría por aquí para encontrar errores de suma o redondeo sin recorrer toda la tienda. Este tipo aparece en la pirámide de la presentación.
3. **Pruebas API e integración.** Comprobaría que el servicio del carrito responda correctamente y entregue cantidades, precios y totales completos. Después revisaría que los precios del catálogo lleguen bien al carrito y que el total mostrado coincida con el que recibe el proceso de compra. Un cálculo puede estar bien por separado y fallar cuando se conecta con otra parte.
4. **Pruebas funcionales y de regresión.** Probaría agregar, cambiar cantidades y eliminar productos. Haría las cuentas por mi lado y las compararía con la pantalla. También repetiría casos que funcionaban antes del cambio para revisar que no se haya dañado algo que ya estaba bien.
5. **Pruebas E2E.** Recorrería una compra desde el inicio de sesión hasta su confirmación en el ambiente de pruebas. Revisaría que el total se conserve en el carrito, en el pago y en el resumen final. Así compruebo el recorrido completo del cliente.
6. **Pruebas no funcionales y de compatibilidad.** Revisaría que actualizar el total no vuelva lenta la tienda y que los importes sean fáciles de leer. Repetiría el flujo principal en los navegadores que usa la tienda y en una pantalla de celular, porque un total correcto tampoco sirve si queda oculto o no se puede actualizar.
7. **Pruebas exploratorias.** Haría cambios rápidos de cantidad, agregaría el mismo producto varias veces e intentaría escribir cantidades vacías o negativas. Esto ayuda a encontrar combinaciones que no quedaron en los casos anteriores.
8. **Pruebas de aceptación.** Al final pediría al responsable del producto que revise compras representativas y confirme las reglas de precios y redondeo. No daría por listo el cambio si queda una diferencia en el valor que se va a cobrar.

Como la salida es mañana, daría prioridad al cálculo y al recorrido de compra. Si encuentro un error que cambia el cobro, lo reportaría antes de seguir con revisiones de menor impacto. Las pruebas de humo se repiten después de publicar para confirmar que lo básico siga funcionando.

### 2. Lectura del código con fixtures

**¿Qué letras se imprimen al ejecutar solo `ver catálogo`?**

```text
C → E → D
```

Primero empieza `logger`, luego se ejecuta el test del catálogo y al final termina `logger`.

**¿Se imprime A en el test del catálogo?**

No. El test solo pide `page`. El fixture `user` se prepara cuando un test u otro fixture lo necesita. En este caso nadie lo pide, así que tampoco se imprime B. F pertenece al test de inicio de sesión y no se ejecuta al seleccionar solo el catálogo.

**¿Se ejecuta `logger` aunque ningún test lo pida?**

Sí, porque tiene `{ auto: true }`. Lo que está antes de `await use()` se ejecuta antes del test y lo que está después se ejecuta al terminarlo. Además, como `logger` pide `page`, Playwright prepara esa página antes de iniciar el fixture.

**¿Qué problema aparece con cuatro workers y cambios de contraseña?**

Todos reciben las mismas credenciales. Si una prueba cambia la contraseña, otra puede intentar entrar con la anterior y fallar. El resultado dependería de cuál se ejecutó primero.

La línea responsable es:

```ts
await use({ email: 'qa@tienda.com', password: 'Clave123*' }); // Todos usan la misma cuenta.
```

Además, el mensaje “creando usuario” solo imprime un texto: el código mostrado no registra una cuenta nueva. “Limpiando usuario” tampoco elimina nada.

Lo corregiría creando una cuenta distinta para cada test que cambie datos de acceso. El fixture registraría esa cuenta, se la entregaría al test con `use` y la eliminaría al terminar, incluso si la prueba falla. El correo podría incluir el número del worker y un valor único para no repetirse entre ejecuciones. Si solo se separan las cuentas por worker, también hay que restaurar la contraseña entre los tests que compartan ese worker.

## Bloque 2: exploración y casos de prueba

Las preguntas al Product Owner, los ocho casos y los errores están en [bloque2.md](bloque2.md). Las capturas corresponden a la [versión con errores](https://with-bugs.practicesoftwaretesting.com).

## Bloque 3: automatización

Las pruebas usan la [versión normal de Toolshop](https://practicesoftwaretesting.com).

```text
pages/       Clases de inicio de sesión, catálogo, producto y carrito
fixtures/    Datos del usuario e inicio de sesión automático
tests/       Dos casos automatizados de HU-07
evidencias/  Capturas, resultados y traces
```

El proyecto se creó con `npm init playwright@latest`. Los elementos se identifican con `getByRole` y `getByTestId`. Los selectores y las acciones están en `pages/`.

El fixture `user` lee el correo y la contraseña de `.env`. El fixture `login` tiene `{ auto: true }`, por lo que cada prueba empieza con la sesión iniciada. Cada test abre su propia página y su propio contexto, con un carrito nuevo. Estas pruebas no modifican la contraseña y corren con un solo worker.

### Ejecución

Se necesita Node.js 22.16 o superior y una cuenta propia registrada en la versión normal de Toolshop.

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Completar `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD` en `.env`. Ese archivo queda fuera de Git.

```powershell
npm run typecheck
npm test
npm run report
```

Para ver el navegador durante la ejecución:

```powershell
npm run test:headed
```

### Casos automatizados y evidencias

| Caso | Prueba | Resultado |
| --- | --- | --- |
| CP-HU07-004 | Agregar dos unidades, revisar confirmación, contador, precio y total | Aprobado |
| CP-HU07-006 | Eliminar el único producto y comprobar que el carrito quede vacío | Aprobado |

La ejecución en Chromium terminó con **2 pruebas aprobadas**. El detalle está en [evidencias/ejecucion.md](evidencias/ejecucion.md).

Los traces se generan en cada ejecución porque la configuración usa `trace: 'on'`. Se conservan [trace.zip](evidencias/trace.zip) y [trace-eliminar.zip](evidencias/trace-eliminar.zip), uno por caso. Las copias de entrega ocultan los datos de acceso.

```powershell
npm run trace
npx playwright show-trace evidencias/trace-eliminar.zip
```

### Commits

```text
bloque3: estructura inicial
bloque3: avance
bloque3: entrega final
```

## Material de referencia

- Enunciado del parcial de QA entregado en clase.
- Presentación “Tipos de pruebas”: estructura de casos de prueba, tipos de pruebas y pirámide de Cohn.
