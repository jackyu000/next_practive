'use client'

import Link from 'next/link'
import React from 'react'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
}

export default function DraggableCard({ 
    post,
    initialPos,
  }: {
    post: Post
    initialPos: { x: number; y: number }
  }) {
  const router = useRouter()
  const cardRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(initialPos)
  const [dragging, setDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragging(true)
    const card = cardRef.current
    if (card) {
      card.setPointerCapture(e.pointerId)
      // Add a subtle scale effect when grabbing
      card.style.transform = `translate(${pos.x}px, ${pos.y}px) scale(1.02)`
    }
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    setPos(prev => ({ x: prev.x + e.movementX, y: prev.y + e.movementY }))
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    setDragging(false)
    const card = cardRef.current
    if (card) {
      card.releasePointerCapture(e.pointerId)
      // Reset the scale effect
      card.style.transform = `translate(${pos.x}px, ${pos.y}px) scale(1)`
    }
  }

  return (
    <div
      onDoubleClick={() => router.push(`/blog/${post.slug}`)}
      ref={cardRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        handlePointerDown(e);
      }}
      onPointerMove={(e) => {
        e.stopPropagation();
        handlePointerMove(e);
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        handlePointerUp(e);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        touchAction: 'none',
      }}
      className={`absolute w-72 p-5 rounded-lg cursor-grab active:cursor-grabbing
        bg-background border border-primary/10
        transition-all duration-200 ease-out
        ${dragging ? 'shadow-lg rotate-2' : ''}
        ${isHovered ? 'shadow-md -translate-y-1' : 'shadow-sm'}
        hover:border-primary/30
      `}
    >
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed">
          {post.excerpt}
        </p>
        <div className="pt-2">
          <span className="text-xs text-muted/80 hover:text-primary transition-colors cursor-pointer">
            Double-click to read more →
          </span>
        </div>
      </div>
    </div>
  )
}
