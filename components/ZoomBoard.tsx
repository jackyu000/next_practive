'use client'

import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import type { ReactNode } from 'react'

export default function ZoomBoard({ children }: { children: ReactNode }) {
  return (
    <div className="w-screen h-screen ">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit
        panning={{ disabled: true }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent>
          <div className="relative w-[3000px] h-[2000px]">{children}</div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  )
}
