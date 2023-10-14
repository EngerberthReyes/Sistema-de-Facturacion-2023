--
-- PostgreSQL database dump
--

-- Dumped from database version 15.3
-- Dumped by pg_dump version 15.3

-- Started on 2023-10-14 01:36:44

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
-- TOC entry 3365 (class 1262 OID 33097)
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
-- TOC entry 215 (class 1259 OID 33101)
-- Name: cliente_usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_usuario (
    fk_id_usuario integer NOT NULL,
    fk_cedula_de_cliente integer NOT NULL
);


ALTER TABLE public.cliente_usuario OWNER TO postgres;

--
-- TOC entry 216 (class 1259 OID 33104)
-- Name: Cliente_Usuario_FK_idUsuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Cliente_Usuario_FK_idUsuario_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Cliente_Usuario_FK_idUsuario_seq" OWNER TO postgres;

--
-- TOC entry 3366 (class 0 OID 0)
-- Dependencies: 216
-- Name: Cliente_Usuario_FK_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Cliente_Usuario_FK_idUsuario_seq" OWNED BY public.cliente_usuario.fk_id_usuario;


--
-- TOC entry 217 (class 1259 OID 33105)
-- Name: factura; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.factura (
    id_factura bigint NOT NULL,
    fk_id_usuario bigint NOT NULL,
    nombre_de_usuario character varying(32) NOT NULL,
    nombre_de_cliente character varying(32) NOT NULL,
    fk_cedula_de_cliente integer NOT NULL,
    fk_codigo_producto character varying(773) NOT NULL,
    nombre_de_producto character varying(773) NOT NULL,
    precio_de_producto integer NOT NULL,
    fecha_de_registro timestamp with time zone DEFAULT date_trunc('second'::text, now()) NOT NULL,
    metodo_de_pago character varying(32) NOT NULL,
    total double precision NOT NULL
);


ALTER TABLE public.factura OWNER TO postgres;

--
-- TOC entry 218 (class 1259 OID 33109)
-- Name: Factura_FK_idUsuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Factura_FK_idUsuario_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Factura_FK_idUsuario_seq" OWNER TO postgres;

--
-- TOC entry 3367 (class 0 OID 0)
-- Dependencies: 218
-- Name: Factura_FK_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Factura_FK_idUsuario_seq" OWNED BY public.factura.fk_id_usuario;


--
-- TOC entry 219 (class 1259 OID 33110)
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
-- TOC entry 3368 (class 0 OID 0)
-- Dependencies: 219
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
-- TOC entry 220 (class 1259 OID 33111)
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
-- TOC entry 221 (class 1259 OID 33196)
-- Name: usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario (
    id_usuario integer NOT NULL,
    nombre_de_usuario character varying(32) NOT NULL
);


ALTER TABLE public.usuario OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 33199)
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
-- TOC entry 3369 (class 0 OID 0)
-- Dependencies: 222
-- Name: usuario_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_id_usuario_seq OWNED BY public.usuario.id_usuario;


--
-- TOC entry 3192 (class 2604 OID 41138)
-- Name: cliente_usuario fk_id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario ALTER COLUMN fk_id_usuario SET DEFAULT nextval('public."Cliente_Usuario_FK_idUsuario_seq"'::regclass);


--
-- TOC entry 3193 (class 2604 OID 33123)
-- Name: factura id_factura; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura ALTER COLUMN id_factura SET DEFAULT nextval('public."Factura_idFactura_seq"'::regclass);


--
-- TOC entry 3194 (class 2604 OID 33124)
-- Name: factura fk_id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura ALTER COLUMN fk_id_usuario SET DEFAULT nextval('public."Factura_FK_idUsuario_seq"'::regclass);


--
-- TOC entry 3196 (class 2604 OID 33200)
-- Name: usuario id_usuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario ALTER COLUMN id_usuario SET DEFAULT nextval('public.usuario_id_usuario_seq'::regclass);


--
-- TOC entry 3351 (class 0 OID 33098)
-- Dependencies: 214
-- Data for Name: cliente; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.cliente VALUES (77777723, 'xdxdxd2323233', 'xd2323233', 56353535347, 'V');
INSERT INTO public.cliente VALUES (56356356, '456456456456456', '546456456', 56456456456, 'V');
INSERT INTO public.cliente VALUES (77777714, 'xdxdxd2323233', 'xd2323233', 56353535353, 'V');
INSERT INTO public.cliente VALUES (20000000, 'hola', 'todo', 23029382, 'V');
INSERT INTO public.cliente VALUES (11111111, '1111111', '1111111', 11111111111, 'E');
INSERT INTO public.cliente VALUES (77777711, '3453535', 'xd2323233', 35353534534, 'E');
INSERT INTO public.cliente VALUES (12345678, '1111111', '1111111', 11111111111, 'E');
INSERT INTO public.cliente VALUES (83678365, 'xdxdxd2323233', '53535345345', 35345354345, 'V');
INSERT INTO public.cliente VALUES (77777777, '1111111', '1111111', 11111111111, 'E');
INSERT INTO public.cliente VALUES (77777778, '1111111', '1111111', 11111111111, 'E');
INSERT INTO public.cliente VALUES (77777779, 'Engerberth Reyes53535', '35353534535', 35353535344, 'E');
INSERT INTO public.cliente VALUES (77777710, 'Engerberth Reyes53535', '35353534535', 35353535344, 'V');
INSERT INTO public.cliente VALUES (77777726, 'xdxdxd2323233', 'xd2323233', 56353535347, 'V');
INSERT INTO public.cliente VALUES (77777729, 'xdxdxd2323233', 'xd2323233', 56353535347, 'V');
INSERT INTO public.cliente VALUES (75893789, 'xdxdxd2323233', 'xd2323233454545', 45454545454, 'V');
INSERT INTO public.cliente VALUES (65834534, 'Agregando uno nuevo pa', 'Agregado papu', 35353535354, 'V');
INSERT INTO public.cliente VALUES (77777720, 'xdxdxd2323233', 'xd2323233', 56353535347, 'V');


--
-- TOC entry 3352 (class 0 OID 33101)
-- Dependencies: 215
-- Data for Name: cliente_usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3354 (class 0 OID 33105)
-- Dependencies: 217
-- Data for Name: factura; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3357 (class 0 OID 33111)
-- Dependencies: 220
-- Data for Name: producto; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.producto VALUES ('Code-09', 'X Producto', 0, 'http://localhost:3000/_next/image?url=%2FPatronMas.png&w=256&q=75');
INSERT INTO public.producto VALUES ('Code-10', 'But Venezuela Mete', 200, 'blob:http://localhost:3000/ff97b062-98bf-4cdf-b737-2505b7b4558f');


--
-- TOC entry 3358 (class 0 OID 33196)
-- Dependencies: 221
-- Data for Name: usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.usuario VALUES (15, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (16, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (17, 'Canserbero');
INSERT INTO public.usuario VALUES (18, 'una admistia generosa, generosa');
INSERT INTO public.usuario VALUES (19, 'hola');
INSERT INTO public.usuario VALUES (20, 'holaXD');
INSERT INTO public.usuario VALUES (21, 'xd');
INSERT INTO public.usuario VALUES (22, 'XDDD');
INSERT INTO public.usuario VALUES (23, 'El Cuarteto de Nos');
INSERT INTO public.usuario VALUES (24, 'una admistia generososaXD');
INSERT INTO public.usuario VALUES (25, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (26, 'el bendito sistema');
INSERT INTO public.usuario VALUES (27, 'Usuario de base de datos');
INSERT INTO public.usuario VALUES (28, 'Usuario de base de datos');
INSERT INTO public.usuario VALUES (29, 'Usuario de base de datos');
INSERT INTO public.usuario VALUES (30, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (31, 'Engerberth Reyes HOLA');
INSERT INTO public.usuario VALUES (32, 'El Cuarteto de Nos');
INSERT INTO public.usuario VALUES (33, 'Tu mama en tanga');
INSERT INTO public.usuario VALUES (34, 'Tu mama en tanga 2');
INSERT INTO public.usuario VALUES (35, 'y34y289349234yu389y59345');
INSERT INTO public.usuario VALUES (36, 'asdasdasd');
INSERT INTO public.usuario VALUES (37, 'asdasdasd');
INSERT INTO public.usuario VALUES (38, 'asdasdasd');
INSERT INTO public.usuario VALUES (39, 'Engerberth Reyes');
INSERT INTO public.usuario VALUES (40, 'hola amigos de youtube');
INSERT INTO public.usuario VALUES (41, 'T39759387458934');
INSERT INTO public.usuario VALUES (42, 'T39759387458934');


--
-- TOC entry 3370 (class 0 OID 0)
-- Dependencies: 216
-- Name: Cliente_Usuario_FK_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Cliente_Usuario_FK_idUsuario_seq"', 2, true);


--
-- TOC entry 3371 (class 0 OID 0)
-- Dependencies: 218
-- Name: Factura_FK_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_FK_idUsuario_seq"', 1, false);


--
-- TOC entry 3372 (class 0 OID 0)
-- Dependencies: 219
-- Name: Factura_idFactura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_idFactura_seq"', 33, true);


--
-- TOC entry 3373 (class 0 OID 0)
-- Dependencies: 222
-- Name: usuario_id_usuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_id_usuario_seq', 42, true);


--
-- TOC entry 3198 (class 2606 OID 33128)
-- Name: cliente Cliente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente
    ADD CONSTRAINT "Cliente_pkey" PRIMARY KEY (cedula_de_cliente);


--
-- TOC entry 3200 (class 2606 OID 33130)
-- Name: factura Factura_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT "Factura_pkey" PRIMARY KEY (id_factura);


--
-- TOC entry 3202 (class 2606 OID 33132)
-- Name: producto Producto_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT "Producto_pkey" PRIMARY KEY (codigo);


--
-- TOC entry 3204 (class 2606 OID 33205)
-- Name: usuario usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario
    ADD CONSTRAINT usuario_pkey PRIMARY KEY (id_usuario);


--
-- TOC entry 3205 (class 2606 OID 41139)
-- Name: cliente_usuario FK_id_usuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario
    ADD CONSTRAINT "FK_id_usuario" FOREIGN KEY (fk_id_usuario) REFERENCES public.usuario(id_usuario) NOT VALID;


--
-- TOC entry 3206 (class 2606 OID 41149)
-- Name: cliente_usuario Fk_cedula_de_cliente; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_usuario
    ADD CONSTRAINT "Fk_cedula_de_cliente" FOREIGN KEY (fk_cedula_de_cliente) REFERENCES public.cliente(cedula_de_cliente) NOT VALID;


--
-- TOC entry 3207 (class 2606 OID 49330)
-- Name: factura factura_fk_cedula_de_cliente_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT factura_fk_cedula_de_cliente_fkey FOREIGN KEY (fk_cedula_de_cliente) REFERENCES public.cliente(cedula_de_cliente);


--
-- TOC entry 3208 (class 2606 OID 49335)
-- Name: factura fk_factura_cedula_de_cliente; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.factura
    ADD CONSTRAINT fk_factura_cedula_de_cliente FOREIGN KEY (fk_cedula_de_cliente) REFERENCES public.cliente(cedula_de_cliente);


-- Completed on 2023-10-14 01:36:45

--
-- PostgreSQL database dump complete
--

