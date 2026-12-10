// Códigos de verificación de Google Search Console (la etiqueta <meta name="google-site-verification">).
// Si alguien más verifica la web con su propia cuenta (por ejemplo Pablo), se agrega su código a la lista;
// no hay que borrar los anteriores.
export const GOOGLE_SITE_VERIFICATION: string[] = [
  'xfVOCN2H5JWEnHEKI4ND8wCBNagEmQBrLhJtnYIToz0', // Juani, 10/12/2026
];

/** JSON-LD listo para meter en un <script>: sin "</" que pueda cerrar la etiqueta antes de tiempo. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
