// //1. Hacer un programa que calcule la suma de los N números naturales, dónde N es el número límite ingresado.
// let x = 1
// let suma = 0
// let n = parseInt(prompt("Ingrese el número límite:"))

// while (x <= n) {
//     suma += x
//     x++
// }
//     alert("La suma de los números naturales hasta " + n + " es: " + suma)

// 2. Hacer un programa que pida el nombre de un estudiante y N notas, 
// calcular el promedio de las notas y determinar si el estudiante aprueba o reprueba; (Aprueba con un promedio de 3).

// let nombre = prompt("Ingrese el nombre del estudiante:")
// let n = parseInt(prompt("Ingrese el número de notas:"))
// let suma = 0;
// let contador = 1;

// while (contador <= n){
//     let nota = parseFloat(prompt("Ingrese la nota" + contador + ":"))
//     suma += nota
//     contador++
// }

// let promedio = suma / n;

// if (promedio >= 3) {
//     alert("El estudiante " + nombre + " aprueba con un promedio de: " + promedio)
// }else {
//     alert("El estudiante " + nombre + " reprueba con un promedio de: " + promedio)
// }

//3. Ingrese varios números enteros, 
// muestre la cantidad de números ingresados y la suma de los mismos. 
// Realice esta acción hasta que el usuario ingrese la palabra FIN.


// let contador = 0
// let suma = 0
// let datoEntrada = (prompt("Ingrese un número o escriba FIN para terminar"));

// while (datoEntrada !== "FIN"){
//     let numero = Number (datoEntrada);
//     suma += numero;
//     contador++;

//     datoEntrada = (prompt("Ingrese otro número o escriba FIN para terminar"));
// }

// document.write("La cantidad de números ingresados es: " + contador + "<br>");
// document.write("La suma de números ingresados es: " + suma + "<br>");

//4. Realice una tabla de multiplicar con cualquier número ingresado hasta el 30.
// let numero = prompt("Ingrese un número entero")
// let x = 1

// while (x <= 30){
//     let resultado = numero * x
//     document.write(numero + " X " + x + " = " + resultado + "<br>");
//     x++
// }

//5. Cree la tabla de multiplicar de cualquier número ingresado de manera descendente.
// let numero = Number (prompt("Ingrese un número entero"));
// let x = 30

// while (x >= 1){
//     let resultado = numero * x
//     document.write (numero + " X " + x + " = " + resultado + "<br>");
//     x--
// }

// //6. Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado.
// let intervalos = Number (prompt("Ingrese un número entero para los intervalos"));
// let fin = 30
// let inicio = 1

// while (inicio <= fin){
//     document.write(inicio + "<br>");
//     inicio += intervalos
// }

//7. Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado, de manera regresiva.
// let intervalos = Number (prompt("Ingrese un número entero para los intervalos"));
// let fin = 1
// let inicio = 30

// while (inicio >= fin){
//     document.write(inicio + "<br>");
//     inicio -= intervalos
// }

//8. Cree un programa que pida la edad a 10 estudiantes y 
//   determine cuántos son menores de edad y cuales son mayores de edad.

// let menores = 0;
// let mayores = 0;
// let contador = 1;

// while(contador <= 10){

//     let edad = (prompt("Ingrese la edad del estudiante " + contador + ":"));
//     if (edad < 18){
//         menores++;
//     } else { (edad >= 18)
//         mayores++;
//     }
// contador++;
// }

// document.write("Los cantidad de estudiantes menores de edad es: "+ menores + "<br>")
// document.write("Los cantidad de estudiantes mayores de edad es: "+ mayores + "<br>")

//9. Utiliza la función Math.random() para generar un número aleatorio y compararlo con el que el usuario digite. 
// tienes 3 intentos para acertar.

let numeroAle = math.random()
