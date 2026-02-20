import * as React from "react"
import { Card, CardContent } from "@/Components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/Components/ui/carousel"

const heroImages = [
  {
    src: "picture.png",
    alt: "Artisanal collection showcase"
  },
  {
    src: "picture.png",
    alt: "Handcrafted products display"
  },
  {
    src: "picture.png",
    alt: "Wooden lap desk"
  },
  {
    src: "picture.png",
    alt: "Wine rack lifestyle shot"
  },
  {
    src: "picture.png",
    alt: "Wine rack gathering"
  }
]

export function HeroCarousel() {
  return (
    <div className="w-full">
      <Carousel className="w-full">
        <CarouselContent className="ml-0">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="pl-0">
              <div className="relative">
                <Card className="border-0 shadow-none rounded-none">
                  <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "low"}
                      className="w-full h-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-white/20 hover:bg-white/40 border-none text-white" />
        <CarouselNext className="right-4 bg-white/20 hover:bg-white/40 border-none text-white" />
      </Carousel>
    </div>
  )
}
