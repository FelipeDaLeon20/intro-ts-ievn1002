import { Producto } from "./05_desestructuraciones-funciones";
import { calcularISV2 } from "./05_desestructuraciones-funciones";

const carrito:Producto[]=
[
 {
  desc:"nissan versa",
  precio:2500
 },
 {
   desc:"nissan versa",
  precio:2500
 },
 {
   desc:"nissan versa",
  precio:2500
 }  
]

const [total,isv]=calcularISV2(carrito);
console.log("total carrito ",total);
console.log("ISV carrito ", isv);