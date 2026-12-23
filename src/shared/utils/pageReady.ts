const timeout = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const withLimit = (promise: Promise<unknown>, ms: number) =>
  Promise.race([promise, timeout(ms)]);

const pageMounted = () =>
  new Promise<void>((resolve) => {
    const check = () =>
      document.getElementById("conteudo") ? resolve() : requestAnimationFrame(check);
    check();
  });

const imageLoaded = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });

export async function pageReady(onProgress?: (ratio: number) => void) {
  await pageMounted();
  const images = [
    ...document.querySelectorAll<HTMLImageElement>("#conteudo img:not([loading=lazy])"),
  ];
  const tasks = [document.fonts.ready, ...images.map(imageLoaded)];
  let done = 0;
  await Promise.all(tasks.map((task) => task.then(() => onProgress?.(++done / tasks.length))));
}
