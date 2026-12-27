const fetch = async ({
  method = "GET",
  url,
  body = null,
  timeoutMs = 2500,
  headers = {},
}) => {
  if (!url || typeof window === "undefined") {
    return null;
  }

  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), timeoutMs);

  const metodoNormalizado = String(method || "GET").toUpperCase();
  const esFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const encabezados = {
    ...(esFormData ? {} : { "Content-Type": "application/json" }),
    ...headers,
  };

  const opciones = {
    method: metodoNormalizado,
    headers: encabezados,
    signal: controlador.signal,
  };

  if (
    body !== null &&
    metodoNormalizado !== "GET" &&
    metodoNormalizado !== "HEAD"
  ) {
    opciones.body = esFormData
      ? body
      : typeof body === "string"
        ? body
        : JSON.stringify(body);
  }

  try {
    const response = await window.fetch(url, opciones);
    clearTimeout(temporizador);

    const texto = await response.text();
    let datos = null;

    if (texto) {
      try {
        datos = JSON.parse(texto);
      } catch {
        datos = { message: texto };
      }
    }

    if (!response.ok) {
      return {
        error:
          datos?.error || datos?.message || `Error HTTP ${response.status}`,
        status: response.status,
      };
    }

    return datos;
  } catch (error) {
    clearTimeout(temporizador);
    return {
      error:
        error?.name === "AbortError"
          ? "Tiempo de espera agotado"
          : "No se pudo conectar con el servidor",
      networkError: true,
    };
  }
};

export { fetch };
