import { gsap } from "gsap"

function getScreenScale(path: SVGPathElement) {
  const matrix = path.getScreenCTM()
  if (!matrix) return 1

  const squaredNorm =
    matrix.a * matrix.a +
    matrix.b * matrix.b +
    matrix.c * matrix.c +
    matrix.d * matrix.d
  const determinant = matrix.a * matrix.d - matrix.b * matrix.c
  const discriminant = Math.max(
    0,
    squaredNorm * squaredNorm - 4 * determinant * determinant
  )
  const scale = Math.sqrt((squaredNorm + Math.sqrt(discriminant)) / 2)

  return scale || 1
}

export function prepareSvgPathsForDrawing(paths: SVGPathElement[]) {
  for (const path of paths) {
    const length = path.getTotalLength()
    const strokeWidth = Number.parseFloat(getComputedStyle(path).strokeWidth)
    const capExtension = (strokeWidth / 2 + 1) / getScreenScale(path)
    const dashLength = length + capExtension

    gsap.set(path, {
      visibility: "hidden",
      strokeDasharray: `${dashLength} ${dashLength}`,
      strokeDashoffset: dashLength
    })
  }
}

export function addSvgDrawingAnimation(
  timeline: gsap.core.Timeline,
  paths: SVGPathElement[],
  position: string,
  duration: number,
  stagger: number
) {
  paths.forEach((path, index) => {
    const start = `${position}+=${index * stagger}`
    timeline
      .set(path, { visibility: "visible" }, start)
      .to(
        path,
        {
          strokeDashoffset: 0,
          duration,
          ease: "power1.inOut"
        },
        start
      )
  })
}
