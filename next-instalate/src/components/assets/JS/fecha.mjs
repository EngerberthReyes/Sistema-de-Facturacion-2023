'use strict';

const horaActual = () => {

let elemento = document.getElementById('fecha');

let elementosFecha = {
  diaArray: new Date().getDay(),
  dia: new Date().getDate(),
  mes: new Date().getMonth() + 1,
  year: new Date().getFullYear(),
  horas: new Date().getHours(),
  minutos: new Date().getMinutes(),
  segundos: new Date().getSeconds(),
  ampm: 'AM'
}

  let diaArray = elementosFecha.diaArray;

  let arrayDia = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];

  arrayDia = arrayDia[diaArray]

  let dia = elementosFecha.dia;
  let mes = elementosFecha.mes;
  let year = elementosFecha.year;

  let hora = elementosFecha.horas % 12 || 12;
  let minutos = elementosFecha.minutos;
  let segundos = elementosFecha.segundos;
  let ampm = elementosFecha.ampm;

  let horasConCero = hora < 10 ? `0${hora}` : hora;
  let minutosConCero = minutos < 10 ? `0${minutos}` : minutos;
  let segundosConCero = segundos < 10 ? `0${segundos}` : segundos;
  let diaConCero = dia < 10 ? `0${dia}` : dia;
  let mesConCero = mes < 10 ? `0${mes}` : mes;

  ampm = elementosFecha.horas < 12 ? "AM" : "PM";

  elemento.textContent = `Fecha: ${diaConCero}-${mesConCero}-${year} ${arrayDia} ${horasConCero}:${minutosConCero}:${segundosConCero} ${ampm}`

};

setInterval(horaActual, 100);