--
-- PostgreSQL database dump
--

-- Dumped from database version 15.3
-- Dumped by pg_dump version 15.3

-- Started on 2023-10-01 02:58:02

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
-- TOC entry 3376 (class 1262 OID 24754)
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
-- TOC entry 214 (class 1259 OID 24755)
-- Name: Cliente; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Cliente" (
    "Cedula de Cliente" integer NOT NULL,
    "Nombre" character varying(32) NOT NULL,
    "Apellido" character varying(32) NOT NULL,
    "Telefono" integer NOT NULL,
    "Nacionalidad" character varying(1) NOT NULL
);


ALTER TABLE public."Cliente" OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 24788)
-- Name: Cliente_Usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Cliente_Usuario" (
    "FK_idUsuario" bigint NOT NULL,
    "FK_Cedula de Cliente" integer NOT NULL
);


ALTER TABLE public."Cliente_Usuario" OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 24787)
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
-- TOC entry 3377 (class 0 OID 0)
-- Dependencies: 223
-- Name: Cliente_Usuario_FK_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Cliente_Usuario_FK_idUsuario_seq" OWNED BY public."Cliente_Usuario"."FK_idUsuario";


--
-- TOC entry 217 (class 1259 OID 24762)
-- Name: Factura; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Factura" (
    "idFactura" bigint NOT NULL,
    "FK_idUsuario" bigint NOT NULL,
    "Nombre de Usuario" character varying(32) NOT NULL,
    "Nombre de Cliente" character varying(32) NOT NULL,
    "FK_Cedula de Cliente" integer NOT NULL,
    "FK_Codigo Producto" character varying(8) NOT NULL,
    "Nombre de Producto" character varying(32) NOT NULL,
    "Precio de Producto" integer NOT NULL,
    "Fecha de Registro" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public."Factura" OWNER TO postgres;

--
-- TOC entry 216 (class 1259 OID 24761)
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
-- TOC entry 3378 (class 0 OID 0)
-- Dependencies: 216
-- Name: Factura_FK_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Factura_FK_idUsuario_seq" OWNED BY public."Factura"."FK_idUsuario";


--
-- TOC entry 215 (class 1259 OID 24760)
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
-- TOC entry 3379 (class 0 OID 0)
-- Dependencies: 215
-- Name: Factura_idFactura_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Factura_idFactura_seq" OWNED BY public."Factura"."idFactura";


--
-- TOC entry 218 (class 1259 OID 24770)
-- Name: Producto; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Producto" (
    "Codigo" character varying(8) NOT NULL,
    "Nombre de Producto" character varying(32) NOT NULL,
    "Precio de Producto" integer NOT NULL,
    "URL Imagen" character varying(256)
);


ALTER TABLE public."Producto" OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 24776)
-- Name: Usuario; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Usuario" (
    "idUsuario" bigint NOT NULL,
    "Nombre de Usuario" character varying(32) NOT NULL
);


ALTER TABLE public."Usuario" OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 24783)
-- Name: Usuario_Producto; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Usuario_Producto" (
    "FK_idUsuario" bigint NOT NULL,
    "FK_Codigo" character varying(8) NOT NULL
);


ALTER TABLE public."Usuario_Producto" OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 24782)
-- Name: Usuario_Producto_FK_idUsuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Usuario_Producto_FK_idUsuario_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Usuario_Producto_FK_idUsuario_seq" OWNER TO postgres;

--
-- TOC entry 3380 (class 0 OID 0)
-- Dependencies: 221
-- Name: Usuario_Producto_FK_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Usuario_Producto_FK_idUsuario_seq" OWNED BY public."Usuario_Producto"."FK_idUsuario";


--
-- TOC entry 219 (class 1259 OID 24775)
-- Name: Usuario_idUsuario_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Usuario_idUsuario_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Usuario_idUsuario_seq" OWNER TO postgres;

--
-- TOC entry 3381 (class 0 OID 0)
-- Dependencies: 219
-- Name: Usuario_idUsuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Usuario_idUsuario_seq" OWNED BY public."Usuario"."idUsuario";


--
-- TOC entry 3202 (class 2604 OID 24791)
-- Name: Cliente_Usuario FK_idUsuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Cliente_Usuario" ALTER COLUMN "FK_idUsuario" SET DEFAULT nextval('public."Cliente_Usuario_FK_idUsuario_seq"'::regclass);


--
-- TOC entry 3197 (class 2604 OID 24765)
-- Name: Factura idFactura; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura" ALTER COLUMN "idFactura" SET DEFAULT nextval('public."Factura_idFactura_seq"'::regclass);


--
-- TOC entry 3198 (class 2604 OID 24766)
-- Name: Factura FK_idUsuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura" ALTER COLUMN "FK_idUsuario" SET DEFAULT nextval('public."Factura_FK_idUsuario_seq"'::regclass);


--
-- TOC entry 3200 (class 2604 OID 24779)
-- Name: Usuario idUsuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Usuario" ALTER COLUMN "idUsuario" SET DEFAULT nextval('public."Usuario_idUsuario_seq"'::regclass);


--
-- TOC entry 3201 (class 2604 OID 24786)
-- Name: Usuario_Producto FK_idUsuario; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Usuario_Producto" ALTER COLUMN "FK_idUsuario" SET DEFAULT nextval('public."Usuario_Producto_FK_idUsuario_seq"'::regclass);


--
-- TOC entry 3360 (class 0 OID 24755)
-- Dependencies: 214
-- Data for Name: Cliente; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3370 (class 0 OID 24788)
-- Dependencies: 224
-- Data for Name: Cliente_Usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3363 (class 0 OID 24762)
-- Dependencies: 217
-- Data for Name: Factura; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3364 (class 0 OID 24770)
-- Dependencies: 218
-- Data for Name: Producto; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3366 (class 0 OID 24776)
-- Dependencies: 220
-- Data for Name: Usuario; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3368 (class 0 OID 24783)
-- Dependencies: 222
-- Data for Name: Usuario_Producto; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 3382 (class 0 OID 0)
-- Dependencies: 223
-- Name: Cliente_Usuario_FK_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Cliente_Usuario_FK_idUsuario_seq"', 1, false);


--
-- TOC entry 3383 (class 0 OID 0)
-- Dependencies: 216
-- Name: Factura_FK_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_FK_idUsuario_seq"', 1, false);


--
-- TOC entry 3384 (class 0 OID 0)
-- Dependencies: 215
-- Name: Factura_idFactura_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Factura_idFactura_seq"', 1, false);


--
-- TOC entry 3385 (class 0 OID 0)
-- Dependencies: 221
-- Name: Usuario_Producto_FK_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Usuario_Producto_FK_idUsuario_seq"', 1, false);


--
-- TOC entry 3386 (class 0 OID 0)
-- Dependencies: 219
-- Name: Usuario_idUsuario_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Usuario_idUsuario_seq"', 1, true);


--
-- TOC entry 3204 (class 2606 OID 24759)
-- Name: Cliente Cliente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Cliente"
    ADD CONSTRAINT "Cliente_pkey" PRIMARY KEY ("Cedula de Cliente");


--
-- TOC entry 3206 (class 2606 OID 24769)
-- Name: Factura Factura_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura"
    ADD CONSTRAINT "Factura_pkey" PRIMARY KEY ("idFactura");


--
-- TOC entry 3208 (class 2606 OID 24774)
-- Name: Producto Producto_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Producto"
    ADD CONSTRAINT "Producto_pkey" PRIMARY KEY ("Codigo");


--
-- TOC entry 3210 (class 2606 OID 24781)
-- Name: Usuario Usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Usuario"
    ADD CONSTRAINT "Usuario_pkey" PRIMARY KEY ("idUsuario");


--
-- TOC entry 3211 (class 2606 OID 24792)
-- Name: Factura FK_Cedula de Cliente; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura"
    ADD CONSTRAINT "FK_Cedula de Cliente" FOREIGN KEY ("FK_Cedula de Cliente") REFERENCES public."Cliente"("Cedula de Cliente") NOT VALID;


--
-- TOC entry 3212 (class 2606 OID 24797)
-- Name: Factura FK_Codigo Producto; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura"
    ADD CONSTRAINT "FK_Codigo Producto" FOREIGN KEY ("FK_Codigo Producto") REFERENCES public."Producto"("Codigo") NOT VALID;


--
-- TOC entry 3213 (class 2606 OID 24802)
-- Name: Factura FK_idUsuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Factura"
    ADD CONSTRAINT "FK_idUsuario" FOREIGN KEY ("FK_idUsuario") REFERENCES public."Usuario"("idUsuario") NOT VALID;


--
-- TOC entry 3214 (class 2606 OID 24812)
-- Name: Usuario_Producto Usuario_Producto_FK_Codigo_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Usuario_Producto"
    ADD CONSTRAINT "Usuario_Producto_FK_Codigo_fkey" FOREIGN KEY ("FK_Codigo") REFERENCES public."Producto"("Codigo") NOT VALID;


--
-- TOC entry 3215 (class 2606 OID 24807)
-- Name: Usuario_Producto Usuario_Producto_FK_idUsuario_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Usuario_Producto"
    ADD CONSTRAINT "Usuario_Producto_FK_idUsuario_fkey" FOREIGN KEY ("FK_idUsuario") REFERENCES public."Usuario"("idUsuario") NOT VALID;


--
-- TOC entry 3216 (class 2606 OID 24817)
-- Name: Cliente_Usuario fk_clienteCedula; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Cliente_Usuario"
    ADD CONSTRAINT "fk_clienteCedula" FOREIGN KEY ("FK_Cedula de Cliente") REFERENCES public."Cliente"("Cedula de Cliente") NOT VALID;


--
-- TOC entry 3217 (class 2606 OID 24822)
-- Name: Cliente_Usuario fk_idClienteUsuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Cliente_Usuario"
    ADD CONSTRAINT "fk_idClienteUsuario" FOREIGN KEY ("FK_idUsuario") REFERENCES public."Usuario"("idUsuario") NOT VALID;


-- Completed on 2023-10-01 02:58:05

--
-- PostgreSQL database dump complete
--

