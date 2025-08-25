
import { barcelona, roma, paris, londres } from './ciudades.js'

//obtener los elementos del dom

let enlaces = document.querySelectorAll('a')
let tituloElemento = document.getElementById('titulo')
let subituloElemento = document.getElementById('subtitulo')
let parrafoElemento = document.getElementById('parrafo')
let precioElemento = document.getElementById('precio')


//Evento clic a cadad enlace
enlaces.forEach(function(enlace){
        enlace.addEventListener('click',function(){
            enlaces.forEach(function(enlace){
                enlace.classList.remove('active');
            }); 
            
            //Agregaar la clase 'Acitve'al enlace actual
            this.classList.add('active')

            //Obtener el contendio corresponidente seug el enclace
            let contenido = obtenerContenido(this.textContent)

            tituloElemento.innerHTML = contenido.titulo
            subituloElemento.innerHTML = contenido.subitulo
            parrafoElemento.innerHTML = contenido.parrafo
            precioElemento.innerHTML = contenido.precio



         });

       
    });

    //Fucnion para traer la informacion correcta desde ciaudad.js
    function obtenerContenido(enlace){

        let contenido = {
         'Barcelona': barcelona,
         'Roma': roma,
         'Paris': paris,
         'Londres': londres,
    } ;
    return contenido[enlace];
}





