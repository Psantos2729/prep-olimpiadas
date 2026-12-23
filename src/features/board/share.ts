import { exportPng, type Scene } from './scene';

export async function download(id: string, scene: Scene, grid: boolean) {
  const url = URL.createObjectURL(await exportPng(scene, grid));
  Object.assign(document.createElement('a'), { href: url, download: `pizarra-${id}.png` }).click();
  URL.revokeObjectURL(url);
}
export async function copy(scene: Scene, grid: boolean) {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': exportPng(scene, grid) })]);
    return true;
  } catch {
    return false; // el navegador no deja copiar imágenes: queda la descarga
  }
}
