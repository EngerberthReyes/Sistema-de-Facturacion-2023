import style from "./fecha.module.css";
import React, { useState, useEffect } from "react";

const Reloj = () => {
  const [hora, setHora] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const fechaActual = new Date();
      const dia = fechaActual.getDate();
      const mes = fechaActual.getMonth() + 1;
      const anio = fechaActual.getFullYear();
      const diaEnLetras = obtenerDiaEnLetras(fechaActual.getDay());
      const hora = fechaActual.getHours() % 12 || 12;
      const minutos = fechaActual.getMinutes();
      const segundos = fechaActual.getSeconds();
      const amPm = fechaActual.getHours() < 12 ? "AM" : "PM";
      const horaFormateada = `${obtenerNumeroConCeros(
        dia
      )}-${obtenerNumeroConCeros(
        mes
      )}-${anio} ${diaEnLetras} ${obtenerNumeroConCeros(
        hora
      )}:${obtenerNumeroConCeros(minutos)}:${obtenerNumeroConCeros(
        segundos
      )} ${amPm}`;
      setHora(horaFormateada);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const obtenerNumeroConCeros = (numero) => {
    return numero.toString().padStart(2, "0");
  };

  const obtenerDiaEnLetras = (dia) => {
    const diasEnLetras = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    return diasEnLetras[dia];
  };

  return (
    <h2 className={style.tituloPosterior}>
      <span className={style.fechaParrafo}>Fecha:</span> {hora}
    </h2>
  );
};

export default Reloj;