PARCIAL DE QA

Juan Pablo Isaza Ortíz - individual

BLOQUE 1

Para el cambio del total del carrito, primero haría pruebas de humo: abrir la tienda, iniciar sesión y agregar un producto. Si eso falla, hay que arreglarlo antes de seguir probando.

Después revisaría el cálculo con pruebas unitarias. Probaría con el carrito vacío, un producto, varias cantidades y precios con decimales. Por ejemplo, dos unidades de $14.15 tienen que dar $28.30. Así se puede encontrar un error en la cuenta sin hacer todo el recorrido de compra.

Seguiría con pruebas API y de integración, para ver que el servicio entregue los precios y las cantidades completos, y que el catálogo, el carrito y el pago usen los mismos valores. Puede pasar que la cuenta esté bien, pero que a otra parte de la tienda le llegue un dato distinto.

Luego haría pruebas funcionales de agregar, cambiar cantidades y eliminar. Compararía lo que sale en pantalla con la cuenta hecha aparte. También repetiría los casos que funcionaban antes, como pruebas de regresión, porque el cambio puede arreglar una cosa y dañar otra.

Después haría una prueba E2E de una compra completa en el ambiente de pruebas, desde iniciar sesión hasta la confirmación. Revisaría que el total no cambie al pasar del carrito al pago.

También revisaría que actualizar el total no ponga lenta la página y que se pueda leer bien, como parte de las pruebas no funcionales. Probaría el recorrido principal en otros navegadores y en celular para revisar compatibilidad. Haría un rato de pruebas exploratorias, cambiando cantidades rápido, agregando el mismo producto varias veces y escribiendo cantidades negativas o vacías.

Dejaría las pruebas de aceptación para el final, con el responsable del producto, para confirmar que los cobros y el redondeo sean los que se necesitan. Como el cambio sale mañana, la prioridad sería que la cuenta esté bien y que se pueda completar la compra. Si el valor que se cobra está mal, lo reportaría antes de dar el cambio por listo. Después de publicar repetiría las pruebas de humo.

Sobre el código de los fixtures:

Al ejecutar solo ver catálogo se imprimen C, E y D, en ese orden. Primero arranca logger, después corre el test y al terminar se ejecuta la parte final de logger.

La A no se imprime porque ese test solo pide page, no pide user. El fixture user se prepara cuando alguien lo necesita. Por eso tampoco sale B. La F es del otro test, el de iniciar sesión.

Logger sí se ejecuta aunque ningún test lo pida, por el auto: true. Lo que está antes de await use() pasa antes del test y lo que está después pasa cuando termina. Como logger necesita page, esa página se prepara primero.

Con cuatro workers el problema es que todos usan la misma cuenta. Si una prueba cambia la contraseña, otra puede intentar entrar con la anterior y fallar dependiendo del orden en que corran.

La línea responsable es “await use({ email: 'qa@tienda.com', password: 'Clave123*' });”. Ahí siempre se entrega el mismo correo y la misma contraseña. El mensaje de “creando usuario” solo imprime un texto, no crea una cuenta. El de “limpiando usuario” tampoco borra nada.

Lo corregiría creando una cuenta distinta para cada test que cambie la contraseña, con un correo único. El fixture la registra, se la pasa al test y la elimina al terminar, incluso si falla. Separar las cuentas solo por worker no alcanza si después otro test de ese mismo worker recibe la cuenta con la contraseña cambiada; en ese caso también habría que restaurarla.

BLOQUE 2

Las preguntas al Product Owner, los ocho casos y los errores están en [bloque2.md](bloque2.md). Para esa parte usé la [tienda con errores](https://with-bugs.practicesoftwaretesting.com). Las capturas quedaron en evidencias.

BLOQUE 3

Las pruebas usan la [tienda normal](https://practicesoftwaretesting.com). Creé el proyecto con npm init playwright@latest. Las clases están en pages, los fixtures en fixtures y las pruebas en tests. Los selectores usan getByRole y getByTestId y están en las clases de página.

El fixture user lee las credenciales de .env y login inicia la sesión con auto: true. Cada prueba tiene su propio carrito y se ejecutan con un worker.

Para correrlo se necesita Node.js 22.16 o superior y una cuenta propia en Toolshop:

- npm ci
- npx playwright install chromium

Si no existe .env, copiar .env.example con ese nombre y completar TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD. Después ejecutar:

- npm run typecheck
- npm test
- npm run report

Para ejecutar las pruebas con el navegador visible se usa npm run test:headed.

Los casos CP-HU07-004 y CP-HU07-006 pasaron en Chromium. El [resultado](evidencias/ejecucion.md) y los traces están en evidencias. Se pueden abrir con:

- npm run trace
- npx playwright show-trace evidencias/trace-eliminar.zip
