// El ID identifica nuestro cliente OAuth. El secreto permite al servidor autenticarse ante Google.
// select_account le pide a Google que muestre la lista de cuentas para elegir.
const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

// La pantalla recibe solo si Google está habilitado. El secreto se queda en el servidor.
export const proveedorGoogleComensal = clientId && clientSecret
  ? { clientId, clientSecret, prompt: "select_account" as const, includeGrantedScopes: false }
  : undefined;
