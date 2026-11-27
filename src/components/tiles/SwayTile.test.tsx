import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"
import SwayTile from "./SwayTile"

const { animateMock, stopMock } = vi.hoisted(() => {
  const stopMock = vi.fn()

  return {
    animateMock: vi.fn<(...args: unknown[]) => { stop: () => void }>(() => ({
      stop: stopMock
    })),
    stopMock
  }
})

vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal<typeof import("framer-motion")>()

  return {
    ...actual,
    animate: animateMock
  }
})

beforeEach(() => {
  vi.clearAllMocks()
})

function renderTiles() {
  return render(
    <>
      <SwayTile
        className="tile"
        gridClassName="col-span-6"
        isActive
        tileRef={null}
      >
        W
      </SwayTile>
      <SwayTile
        className="tile"
        gridClassName="col-span-6"
        isActive
        tileRef={null}
      >
        E
      </SwayTile>
    </>
  )
}

function getHitArea(letter: string) {
  const hitArea = screen.getByText(letter).parentElement
  if (!hitArea) throw new Error(`Missing hit area for tile ${letter}`)
  return hitArea
}

function dispatchTouchPointerUp(target: HTMLElement) {
  const type = "pointerup"
  const pointerType = "touch"
  const event = new PointerEvent(type, { bubbles: true, pointerType })
  fireEvent(target, event)
}

it("keeps hovered tiles swaying independently while others settle", () => {
  const { unmount } = renderTiles()
  const firstTile = getHitArea("W")
  const secondTile = getHitArea("E")

  fireEvent.mouseOver(firstTile)
  fireEvent.mouseOver(secondTile)

  expect(animateMock).toHaveBeenCalledTimes(2)
  expect(animateMock.mock.calls[0]?.[0]).not.toBe(
    animateMock.mock.calls[1]?.[0]
  )
  expect(animateMock.mock.calls[0]?.[1]).toEqual([0, 3, -3, 0])
  expect(animateMock.mock.calls[0]?.[2]).toMatchObject({
    duration: 1.3,
    repeat: Infinity
  })

  fireEvent.mouseOut(firstTile)

  expect(animateMock).toHaveBeenCalledTimes(3)
  expect(stopMock).toHaveBeenCalledTimes(1)
  expect(animateMock.mock.calls[2]?.[0]).toBe(animateMock.mock.calls[0]?.[0])
  expect(animateMock.mock.calls[2]?.[1]).toBe(0)
  expect(animateMock.mock.calls[2]?.[2]).toMatchObject({
    type: "spring",
    stiffness: 30,
    damping: 5
  })

  fireEvent.mouseEnter(firstTile)

  expect(animateMock).toHaveBeenCalledTimes(4)
  expect(animateMock.mock.calls[3]?.[0]).toBe(animateMock.mock.calls[0]?.[0])

  unmount()
})

it("gives a tapped tile a finite sway that settles", () => {
  const { unmount } = renderTiles()

  dispatchTouchPointerUp(getHitArea("W"))

  expect(animateMock).toHaveBeenCalledTimes(1)
  expect(animateMock.mock.calls[0]?.[1]).toEqual([0, 2.5, -1.8, 1, 0])
  expect(animateMock.mock.calls[0]?.[2]).toMatchObject({
    duration: 1.8,
    ease: "easeOut"
  })

  unmount()
})
