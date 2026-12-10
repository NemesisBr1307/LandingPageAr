/**
 * Resolve caminhos de arquivos da pasta public/ respeitando o BASE_URL do Vite
 * ("/" localmente/VPS ou "/LandingPage---Ar/" no GitHub Pages).
 */
export function resolveAssetUrl(path?: string): string | undefined {
  if (!path) {
    return undefined;
  }

  if (/^(https?:)?\/\/|^(data|blob):/i.test(path)) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalizedPath}`;
}
