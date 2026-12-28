// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next';

import type { Theme } from 'server/theme/types';

import createMoonFuncMap from 'server/theme';
import { isTheme } from 'server/utils/type';
import { renderPng } from 'server/utils/png';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { date, size = '250', theme = 'basic', rotate = '0' } = req.query;

  if (!isTheme(theme)) {
    return res.status(200).end('');
  }

  const width = Number(size);
  if (
    typeof size !== 'string' ||
    !/^\d+$/.test(size) ||
    width < 1 ||
    width > 2048
  ) {
    return res.status(400).end('size must be an integer from 1 to 2048');
  }

  const createMoon = createMoonFuncMap[theme as Theme];
  const moonSvg = await createMoon(
    date as string,
    String(width),
    rotate as string,
  );

  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Cache-Control', 's-maxage=3600, max-age=3600');
  res.status(200).end(renderPng(moonSvg, width));
}
