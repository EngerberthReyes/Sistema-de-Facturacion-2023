--
-- PostgreSQL database dump
--

-- Dumped from database version 15.3
-- Dumped by pg_dump version 15.3

-- Started on 2023-10-19 00:51:24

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
-- TOC entry 3370 (class 1262 OID 33097)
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
    fecha_de_registro timestamp with time zone DEFAULT date_trunc('second'::text, '2023-10-18 14:29:27.964043'::timestamp without time zone) NOT NULL,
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
-- TOC entry 3371 (class 0 OID 0)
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
-- TOC entry 224 (class 1259 OID 65746)
-- Name: cliente_usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_usuario (
    fk_id_usuario integer NOT NULL,
    nombre_de_usuario character varying(64) NOT NULL,
    fk_cedula_de_cliente integer NOT NULL,
    nombre_de_cliente character varying(64) NOT NULL,
    fecha_de_facturacion timestamp with time zone DEFAULT date_trunc('second'::text, '2023-10-18 14:29:27.964043'::timestamp without time zone) NOT NULL
);


ALTER TABLE public.cliente_usuario OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 65745)
-- Name: cliente_usuario_fk_cedula_de_cliente_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_usuario_fk_cedula_de_cliente_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.cliente_usuario_fk_cedula_de_cliente_seq OWNER TO postgres;

--
-- TOC entry 3372 (class 0 OID 0)
-- Dependencies: 223
-- Name: cliente_usuario_fk_cedula_de_cliente_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_usuario_fk_cedula_de_cliente_seq OWNED BY public.cliente_usuario.fk_cedula_de_cliente;


--
-- TOC entry 222 (class 1259 OID 65744)
-- Name: cliente_usuario_fk_id_usuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_usuario_fk_id_usuario_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.cliente_usuario_fk_id_usuario_seq OWNER TO postgres;

--
-- TOC entry 3373 (class 0 OID 0)
-- Dependencies: 222
-- Name: cliente_usuario_fk_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_usuario_fk_id_usuario_seq OWNED BY public.cliente_usuario.fk_id_usuario;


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
-- TOC entry 3374 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuario_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_id_usuario_seq OWNED BY public.usuario.id_usuario;


--
-- TOC entry 3197 (class 2604 OID 65749)
-- Name: cliente_usuario fk_id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario ALTER COLUMN fk_id_usuario SET DEFAULT nextval('public.cliente_usuario_fk_id_usuario_seq'::regclass);


--
-- TOC entry 3198 (class 2604 OID 65750)
-- Name: cliente_usuario fk_cedula_de_cliente; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario ALTER COLUMN fk_cedula_de_cliente SET DEFAULT nextval('public.cliente_usuario_fk_cedula_de_cliente_seq'::regclass);


--
-- TOC entry 3194 (class 2604 OID 33123)
-- Name: factura id_factura; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura ALTER COLUMN id_factura SET DEFAULT nextval('public."Factura_idFactura_seq"'::regclass);


--
-- TOC entry 3196 (class 2604 OID 49406)
-- Name: usuario id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario ALTER COLUMN id_usuario SET DEFAULT nextval('public.usuario_id_usuario_seq'::regclass);


--
-- TOC entry 3354 (class 0 OID 33098)
-- Dependencies: 214
-- Data for Name: cliente; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.cliente VALUES (30434485, 'Engerberth', 'Reyes', 0, 'E');
INSERT INTO public.cliente VALUES (31047324, 'Kleiver', 'Chac¢n', 0, 'V');


--
-- TOC entry 3364 (class 0 OID 65746)
-- Dependencies: 224
-- Data for Name: cliente_usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3355 (class 0 OID 33105)
-- Dependencies: 215
-- Data for Name: factura; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3357 (class 0 OID 33111)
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
-- TOC entry 3358 (class 0 OID 33196)
-- Dependencies: 218
-- Data for Name: usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuario VALUES (1, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (2, 'Kleiver Chac¢n');


--
-- TOC entry 3375 (class 0 OID 0)
-- Dependencies: 216
-- Name: Factura_idFactura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_idFactura_seq"', 78, true);


--
-- TOC entry 3376 (class 0 OID 0)
-- Dependencies: 220
-- Name: cliente_id_usuario_fk_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_id_usuario_fk_seq', 1, false);


--
-- TOC entry 3377 (class 0 OID 0)
-- Dependencies: 223
-- Name: cliente_usuario_fk_cedula_de_cliente_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_usuario_fk_cedula_de_cliente_seq', 1, false);


--
-- TOC entry 3378 (class 0 OID 0)
-- Dependencies: 222
-- Name: cliente_usuario_fk_id_usuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_usuario_fk_id_usuario_seq', 1, false);


--
-- TOC entry 3379 (class 0 OID 0)
-- Dependencies: 221
-- Name: factura_id_factura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.factura_id_factura_seq', 1, false);


--
-- TOC entry 3380 (class 0 OID 0)
-- Dependencies: 219
-- Name: usuario_id_usuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_id_usuario_seq', 2, true);


--
-- TOC entry 3201 (class 2606 OID 33128)
-- Name: cliente Cliente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente
    ADD CONSTRAINT "Cliente_pkey" PRIMARY KEY (cedula_de_cliente);


--
-- TOC entry 3203 (class 2606 OID 33130)
-- Name: factura Factura_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT "Factura_pkey" PRIMARY KEY (id_factura);


--
-- TOC entry 3207 (class 2606 OID 33132)
-- Name: producto Producto_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT "Producto_pkey" PRIMARY KEY (codigo);

--
-- TOC entry 3209 (class 2606 OID 49408)
-- Name: usuario usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_pkey PRIMARY KEY (id_usuario);


--
-- TOC entry 3210 (class 2606 OID 65751)
-- Name: cliente_usuario fk_cliente_usuario_cedula_de_cliente; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario
    ADD CONSTRAINT fk_cliente_usuario_cedula_de_cliente FOREIGN KEY (fk_cedula_de_cliente) REFERENCES public.cliente(cedula_de_cliente);


--
-- TOC entry 3211 (class 2606 OID 65756)
-- Name: cliente_usuario fk_cliente_usuario_id_usuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario
    ADD CONSTRAINT fk_cliente_usuario_id_usuario FOREIGN KEY (fk_id_usuario) REFERENCES public.usuario(id_usuario);

-- 1. Obligatorio: permite facturar un mismo producto en más de una factura/línea
ALTER TABLE public.factura
    DROP CONSTRAINT IF EXISTS nombre_de_producto_unique;

-- 2. Recomendado: evita cortes si url_imagen supera 256 caracteres
ALTER TABLE public.producto
    ALTER COLUMN url_imagen TYPE character varying(512);

-- 3. Recomendado: evita imprecisiones de punto flotante en montos monetarios
ALTER TABLE public.factura
    ALTER COLUMN total TYPE numeric(12, 2) USING total::numeric(12, 2);

-- Completed on 2023-10-19 00:51:25

--
-- PostgreSQL database dump complete
--

