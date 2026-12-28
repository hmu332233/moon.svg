import { Resvg } from '@resvg/resvg-js';

export const renderPng = (moonSvg: string, width: number) => {
  const resvg = new Resvg(moonSvg, {
    fitTo: {
      mode: 'width',
      value: width,
    },
  });
  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();
  return pngBuffer;
};
