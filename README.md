# SOLID-POO - MOYANO ORIANA
## _Programación Orientada a Objetos_ 
## _Actividades_
## Pasar el codigo a Typescript
## Revisar y corregir el no cumplimiento de los principios

1) El ejemplo 1 y viola el _Principio de Responsabilidad Única (SRP - Single Responsibility Principle)_.

* La clase Usuario está asumiendo demasiadas responsabilidades. Tiene tres motivos distintos para cambiar:

* Gestión de datos: Si cambian los atributos del usuario.

* Persistencia (Base de Datos): Si cambiamos de base de datos (SQL a NoSQL, por ejemplo), tendríamos que modificar esta clase.

* Notificaciones (Email): Si cambiamos el proveedor o la librería de correos, también afectaría a esta clase.

----------------------------------------------------

2) El ejemplo 2 Viola el _Principio Abierto/Cerrado (OCP - Open/Closed Principle)_.

* El problema aquí es que la clase CalculadoraArea no está "cerrada para su modificación". Si el día de mañana necesitas calcular el área de un hexágono o un trapecio, tendrías que entrar a esta clase y agregar más condiciones elif. En sistemas grandes, modificar clases existentes constantemente aumenta el riesgo de introducir nuevos errores.

--------------------------------------------------

3) El ejemplo 3 viola _Principio de Sustitución de Liskov (LSP)_

* Matemáticamente, un cuadrado es un rectángulo. Pero en programación orientada a objetos (cuando los objetos son mutables), no se comportan igual.
Si cambias el ancho de un rectángulo, esperas que su alto se mantenga igual. Si un programa asume que está trabajando con un rectángulo y hace esto, pero por debajo le pasas un cuadrado (que altera ambos lados al mismo tiempo para mantenerse cuadrado), el programa fallará o dará resultados incorrectos (como muestra tu test donde $5 \times 4 \neq 16$).

---------------------------------------------------