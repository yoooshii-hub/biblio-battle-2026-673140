const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function assetPath(path: string): string {
  if (!path.startsWith('/')) return path;
  if (BASE_PATH && path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export function thumbPath(file: string): string {
  return assetPath(`/thumbs/${file.replace(/\.[^.]+$/, '')}.webp`);
}

export function photoPath(file: string): string {
  return assetPath(`/${file}`);
}
