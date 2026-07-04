'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const IMAGES = [
  {
    src: '/images/surefit-group.avif',
    alt: 'Members bench pressing during a group training session',
  },
  {
    src: '/images/surefit-hoodie.jpg',
    alt: 'Member wearing a SureFit hoodie inside the gym',
  },
  {
    src: '/images/surefit-deadlift.png',
    alt: 'Lifter setting up for a deadlift with bumper plates',
  },
  {
    src: '/images/web-surefit-1.jpg',
    alt: 'SureFit training session image',
  },
  {
    src: '/images/web-surefit-2.jpg',
    alt: 'SureFit coach and members training',
  },
  {
    src: '/images/web-surefit-3.jpg',
    alt: 'SureFit group training atmosphere',
  },
]

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const openImage = (index: number) => {
    if (window.innerWidth < 640) {
      setActiveIndex(index)
    }
  }

  const closeImage = () => {
    setActiveIndex(null)
  }

  const previousImage = () => {
    if (activeIndex === null) return
    setActiveIndex(activeIndex === 0 ? IMAGES.length - 1 : activeIndex - 1)
  }

  const nextImage = () => {
    if (activeIndex === null) return
    setActiveIndex(activeIndex === IMAGES.length - 1 ? 0 : activeIndex + 1)
  }

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Real Training, Real People
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            See the SureFit space, coaches and members in action.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {IMAGES.map((img, index) => (
            <button
              key={img.src}
              type="button"
              onClick={() => openImage(index)}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:aspect-[4/3] sm:rounded-2xl"
              aria-label={`Open image ${index + 1}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4 sm:hidden">
          <button
            type="button"
            onClick={closeImage}
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
            aria-label="Close gallery"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={previousImage}
            className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="relative h-[72vh] w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <Image
              src={IMAGES[activeIndex].src}
              alt={IMAGES[activeIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur">
            {activeIndex + 1} / {IMAGES.length}
          </div>
        </div>
      )}
    </section>
  )
}