class Persona3
{
    protected nombre:string;
    protected edad:number;
    protected direccion:string;
    constructor(nombre:string,edad:number,direccion:string)
    {
        this.nombre=nombre;
        this.edad =edad;
        this.direccion=direccion;
    }
    mostrarPersona()
    {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`edad: ${this.edad}`);
        console.log(`direccion: ${this.direccion}`);

    }
    
}
class Empleado extends Persona3
{
    private salario:number;
    constructor(nombre:string, edad:number,direccion:string,salario:number)
    {
        super(nombre, edad, direccion);
        this.salario=salario;
    }
    imprimir()
{
    if(this.salario>5000)
    {
        console.log(`${this.nombre} debe pagar impuestos`)

    }
    else
    {
        console.log(`${this.nombre} no debe pagar impuestos`)
    }
}
}
const persona3=new Persona3('Juan',28,'Verazcruz 324');
persona3.mostrarPersona();

const empleadoNum1= new Empleado('JUAN', 117,'Veracruz',6000);
empleadoNum1.imprimir();
