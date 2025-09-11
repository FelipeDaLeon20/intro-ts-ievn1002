interface Reproductor
{
    volumen:number,
    segundo:number,
    cancion:string,
    detalles:Detalles
}
interface Detalles
{
    autor:string,
    anio:number
}

const reproductor:Reproductor=
{
    volumen:90,
    segundo:36,
    cancion:"Every time i die",
    detalles:{
        autor:"Alexi Laiho",
        anio:2000
    }

}
console.log("el volumen actual es " + reproductor.volumen);
console.log("el segundo actual es " + reproductor.segundo);
console.log("la canción actual es " + reproductor.cancion);
console.log("el autor es "+ reproductor.detalles.autor);
console.log("el año es " + reproductor.detalles.anio);

const {volumen,segundo,cancion,detalles}=reproductor;
const {autor,anio}=detalles;

console.log("el volumen actual es: ", volumen);
console.log("el segundi actual es: ", segundo);
console.log("el volumen actual es: ", cancion);
console.log("el autor es", + autor);
console.log("el anio es", + anio);

const dbz:string[]=["goku","vegeta","Trunks"];
const [p1,p2,p3]=dbz;
console.log("personaje 1",p1);
console.log("personaje 2",p2);
console.log("personaje 3",p3);
