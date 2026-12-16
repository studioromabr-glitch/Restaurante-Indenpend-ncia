export async function menuRequest(
  url,
  { csrf, body, signal, ...options } = {},
) {
  const response = await fetch(url, {
    credentials: "same-origin",
    cache: "no-store",
    ...options,
    signal,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(csrf ? { "X-CSRF-Token": csrf } : {}),
      ...options.headers,
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json"))
    throw new Error(
      "Não foi possível conectar ao cardápio. Tente novamente em instantes.",
    );
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(
      data.error || "Não foi possível concluir a operação.",
    );
    error.status = response.status;
    throw error;
  }
  return data;
}
