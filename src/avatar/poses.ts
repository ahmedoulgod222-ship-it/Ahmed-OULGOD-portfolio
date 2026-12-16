// Ahmed's own avatar, cut from his pose sheet. The artwork is used as-is:
// only the black background was removed, faces and bodies are untouched.
import thumbs from '@/assets/avatar/thumbs.webp'
import think from '@/assets/avatar/think.webp'
import relax from '@/assets/avatar/relax.webp'
import read from '@/assets/avatar/read.webp'
import laptop from '@/assets/avatar/laptop.webp'
import cheer from '@/assets/avatar/cheer.webp'
import point from '@/assets/avatar/point.webp'
import sit from '@/assets/avatar/sit.webp'
import shush from '@/assets/avatar/shush.webp'
import glasses from '@/assets/avatar/glasses.webp'

export type PoseId = 'thumbs' | 'think' | 'relax' | 'read' | 'laptop' | 'cheer' | 'point' | 'sit' | 'shush' | 'glasses'

export type Pose = {
  src: string
  /** Source size in px. Standing poses are ~600px tall; seated ones are naturally shorter. */
  w: number
  h: number
  /** Horizontal centre of the body (0–1), so the feet stay put when poses swap. */
  cx: number
  /**
   * Optional head layer: the neck line (0–1 of height) and pivot x.
   * Only for poses where nothing but the neck crosses that line, so a
   * tiny head tilt never tears a hand or an arm.
   */
  head?: { neck: number; px: number }
}

/** Height of a standing pose in source pixels: the reference for all sizing. */
export const STAND = 600

export const POSES: Record<PoseId, Pose> = {
  thumbs: { src: thumbs, w: 209, h: 597, cx: 0.52, head: { neck: 0.285, px: 0.56 } },
  think: { src: think, w: 197, h: 571, cx: 0.55 },
  relax: { src: relax, w: 247, h: 563, cx: 0.47 },
  read: { src: read, w: 279, h: 392, cx: 0.5, head: { neck: 0.385, px: 0.5 } },
  laptop: { src: laptop, w: 247, h: 489, cx: 0.52, head: { neck: 0.345, px: 0.44 } },
  cheer: { src: cheer, w: 254, h: 579, cx: 0.5 },
  point: { src: point, w: 236, h: 582, cx: 0.38 },
  sit: { src: sit, w: 242, h: 528, cx: 0.5 },
  shush: { src: shush, w: 190, h: 597, cx: 0.5 },
  glasses: { src: glasses, w: 220, h: 607, cx: 0.52 },
}

export const isPose = (p: string | undefined | null): p is PoseId => !!p && p in POSES
