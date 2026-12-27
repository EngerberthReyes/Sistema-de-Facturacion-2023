"use client";

import style from "./fecha.module.css";
import { useState, useEffect, useCallback } from "react";

const DIAS_EN_LETRAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const obtenerNumeroConCeros = (numero) => {
  return String(numero).padStart(2, "0");
};

const obtenerDiaEnLetras = (dia) => {
  return DIAS_EN_LETRAS[dia] || "";
};

const Reloj = () => {
  const [formato24h, setFormato24h] = useState(true);
  const [hora, setHora] = useState("");

  const formatearFechaHora = useCallback((usar24h) => {
    const fechaActual = new Date();
    const dia = obtenerNumeroConCeros(fechaActual.getDate());
    const mes = obtenerNumeroConCeros(fechaActual.getMonth() + 1);
    const anio = fechaActual.getFullYear();
    const diaEnLetras = obtenerDiaEnLetras(fechaActual.getDay());

    const hora24 = fechaActual.getHours();
    const minutos = obtenerNumeroConCeros(fechaActual.getMinutes());
    const segundos = obtenerNumeroConCeros(fechaActual.getSeconds());

    let horaMostrada = hora24;
    let amPm = "";

    if (!usar24h) {
      horaMostrada = hora24 % 12 || 12;
      amPm = hora24 < 12 ? "AM" : "PM";
    }

    return `${dia}-${mes}-${anio} ${diaEnLetras} ${obtenerNumeroConCeros(
      horaMostrada,
    )}:${minutos}:${segundos}${amPm ? ` ${amPm}` : ""}`;
  }, []);

  useEffect(() => {
    const actualizarHora = () => {
      setHora(formatearFechaHora(formato24h));
    };

    actualizarHora();
    const interval = setInterval(actualizarHora, 1000);

    return () => clearInterval(interval);
  }, [formato24h, formatearFechaHora]);

  const cambioDeFormato = () => {
    setFormato24h((prev) => !prev);
  };

  const textoSiguienteFormato = formato24h
    ? "Cambiar a Formato 12 Horas"
    : "Cambiar a Formato 24 Horas";

  return (
    <h2
      className={style.tituloPosterior}
      onClick={cambioDeFormato}
      style={{ cursor: "pointer" }}
      title={textoSiguienteFormato}
    >
      {hora ? ` ${hora}` : ""}
    </h2>
  );
};

export default Reloj;
