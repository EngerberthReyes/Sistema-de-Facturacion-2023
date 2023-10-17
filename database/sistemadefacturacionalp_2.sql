--
-- PostgreSQL database dump
--

-- Dumped from database version 15.3
-- Dumped by pg_dump version 15.3

-- Started on 2023-10-17 10:56:32

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

DROP DATABASE IF EXISTS sistemadefacturacionalp_2;
--
-- TOC entry 3356 (class 1262 OID 33097)
-- Name: sistemadefacturacionalp_2; Type: DATABASE; Schema: -; Owner: postgres
--

CREATE DATABASE sistemadefacturacionalp_2 WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'Spanish_Spain.1252';


ALTER DATABASE sistemadefacturacionalp_2 OWNER TO postgres;

\connect sistemadefacturacionalp_2

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 215 (class 1259 OID 33105)
-- Name: factura; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.factura (
    id_factura bigint NOT NULL,
    nombre_de_usuario character varying(32) NOT NULL,
    nombre_de_cliente character varying(32) NOT NULL,
    cedula_de_cliente integer NOT NULL,
    codigo_de_producto character varying(773) NOT NULL,
    nombre_de_producto character varying(773) NOT NULL,
    precio_de_producto integer NOT NULL,
    fecha_de_registro timestamp with time zone DEFAULT date_trunc('second'::text, now()) NOT NULL,
    metodo_de_pago character varying(32) NOT NULL,
    total double precision NOT NULL,
    cantidad_de_producto integer NOT NULL
);


ALTER TABLE public.factura OWNER TO postgres;

--
-- TOC entry 216 (class 1259 OID 33110)
-- Name: Factura_idFactura_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Factura_idFactura_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Factura_idFactura_seq" OWNER TO postgres;

--
-- TOC entry 3357 (class 0 OID 0)
-- Dependencies: 216
-- Name: Factura_idFactura_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Factura_idFactura_seq" OWNED BY public.factura.id_factura;


--
-- TOC entry 214 (class 1259 OID 33098)
-- Name: cliente; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente (
    cedula_de_cliente integer NOT NULL,
    nombre character varying(32) NOT NULL,
    apellido character varying(32) NOT NULL,
    telefono bigint NOT NULL,
    nacionalidad character varying(1) NOT NULL
);


ALTER TABLE public.cliente OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 49391)
-- Name: cliente_id_usuario_fk_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_id_usuario_fk_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.cliente_id_usuario_fk_seq OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 57539)
-- Name: factura_id_factura_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.factura_id_factura_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.factura_id_factura_seq OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 33111)
-- Name: producto; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.producto (
    codigo character varying(8) NOT NULL,
    nombre_de_producto character varying(32) NOT NULL,
    precio_de_producto integer NOT NULL,
    url_imagen character varying(256)
);


ALTER TABLE public.producto OWNER TO postgres;

--
-- TOC entry 218 (class 1259 OID 33196)
-- Name: usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario (
    id_usuario bigint NOT NULL,
    nombre_de_usuario character varying(32) NOT NULL
);


ALTER TABLE public.usuario OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 33199)
-- Name: usuario_id_usuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuario_id_usuario_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.usuario_id_usuario_seq OWNER TO postgres;

--
-- TOC entry 3358 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuario_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_id_usuario_seq OWNED BY public.usuario.id_usuario;


--
-- TOC entry 3188 (class 2604 OID 33123)
-- Name: factura id_factura; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura ALTER COLUMN id_factura SET DEFAULT nextval('public."Factura_idFactura_seq"'::regclass);


--
-- TOC entry 3190 (class 2604 OID 49406)
-- Name: usuario id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario ALTER COLUMN id_usuario SET DEFAULT nextval('public.usuario_id_usuario_seq'::regclass);


--
-- TOC entry 3343 (class 0 OID 33098)
-- Dependencies: 214
-- Data for Name: cliente; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.cliente VALUES (30434485, 'Engerberth', 'Reyes', 0, 'E');
INSERT INTO public.cliente VALUES (31047324, 'Kleiver', 'Chac¢n', 0, 'V');


--
-- TOC entry 3344 (class 0 OID 33105)
-- Dependencies: 215
-- Data for Name: factura; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3346 (class 0 OID 33111)
-- Dependencies: 217
-- Data for Name: producto; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.producto VALUES ('Code-01', 'Trompeta', 820, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2Trompeta.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-02', 'Microfono', 100, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FMicrofono.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-03', 'Piano', 760, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FPiano.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-04', 'Bateria', 473, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FBateria.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-05', 'SX Vintage ST 57 Vintage', 250, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FSX Vintage ST 57 Vintage.png&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-06', 'Porfiado', 40, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FPorfiado.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-07', 'Vida', 1, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FVida.jpg&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-08', 'Muerte', 1, 'http://localhost:3000/_next/image?url=%2FIMG%2FProductos-Img%2FMuerte.jpg&w=256&q=75');


--
-- TOC entry 3347 (class 0 OID 33196)
-- Dependencies: 218
-- Data for Name: usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuario VALUES (1, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (2, 'Kleiver Chac¢n');


--
-- TOC entry 3359 (class 0 OID 0)
-- Dependencies: 216
-- Name: Factura_idFactura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_idFactura_seq"', 78, true);


--
-- TOC entry 3360 (class 0 OID 0)
-- Dependencies: 220
-- Name: cliente_id_usuario_fk_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_id_usuario_fk_seq', 1, false);


--
-- TOC entry 3361 (class 0 OID 0)
-- Dependencies: 221
-- Name: factura_id_factura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.factura_id_factura_seq', 1, false);


--
-- TOC entry 3362 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuario_id_usuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_id_usuario_seq', 4, true);


--
-- TOC entry 3192 (class 2606 OID 33128)
-- Name: cliente Cliente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente
    ADD CONSTRAINT "Cliente_pkey" PRIMARY KEY (cedula_de_cliente);


--
-- TOC entry 3194 (class 2606 OID 33130)
-- Name: factura Factura_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT "Factura_pkey" PRIMARY KEY (id_factura);


--
-- TOC entry 3198 (class 2606 OID 33132)
-- Name: producto Producto_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT "Producto_pkey" PRIMARY KEY (codigo);


--
-- TOC entry 3196 (class 2606 OID 49443)
-- Name: factura nombre_de_producto_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT nombre_de_producto_unique UNIQUE (nombre_de_producto);


--
-- TOC entry 3200 (class 2606 OID 49408)
-- Name: usuario usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_pkey PRIMARY KEY (id_usuario);


-- Completed on 2023-10-17 10:56:33

--
-- PostgreSQL database dump complete
--

