import type { Context } from '@deepseek-ai/cordis'

export const name = 'dsh-fde-mentor'

export function apply(ctx: Context) {
  ctx.logger?.info?.('[dsh-fde-mentor] skill bundle loaded')
}
