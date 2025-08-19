
import { useEffect, useRef, useState } from "react"
import { fetchVideoInfo } from "../common/api"
import { createImageURL } from "../common/utils"
import Modal from "./modal"
import YouTube from "react-youtube"
import {
  PlayIcon,
  HandThumbUpIcon as LikeIcon,
  PlusIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline"

const CARD_WIDTH = 200

type MovieVideoInfo = {
  key: string
  site: string
  type: string
  official: boolean
}



export interface MySchema {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings: {
    Source: string
    Value: string
    [k: string]: unknown
  }[]
  Metascore: string
  imdbRating: string
  imdbVotes: string
  imdbID: string
  Type: string
  DVD: string
  BoxOffice: string
  Production: string
  Website: string
  Response: string
  [k: string]: unknown
}


type MovieCardProps = {
  poster_path: string
  id: string
  title: string
}

type ModalPosition = {
  top: number
  left: number
  width?: number
}

export default function MovieCard({ poster_path, id, title }: MovieCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [videoInfo, setVideoInfo] = useState<MovieVideoInfo | null>(null)
  const [position, setPosition] = useState<ModalPosition>({ top: 0, left: 0 })
  const [isLoading, setIsLoading] = useState(false)

  const movieCardRef = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<NodeJS.Timeout | null>(null)

  const calculateModalPosition = (): ModalPosition => {
    if (!movieCardRef.current) return { top: 0, left: 0 }

    const cardRect = movieCardRef.current.getBoundingClientRect()
    const modalWidth = 400
    const modalHeight = 225
    const margin = 20

    let left = cardRect.left + (cardRect.width / 2) - (modalWidth / 2)
    let top = cardRect.top - modalHeight - margin

    if (left < margin) left = margin
    if (left + modalWidth > window.innerWidth - margin) {
      left = window.innerWidth - modalWidth - margin
    }

    if (top < margin) {
      top = cardRect.bottom + margin
    }

    return {
      top: top,
      left: left,
      width: modalWidth
    }
  }

  const onMouseEnter = () => {
    hoverTimer.current = setTimeout(async () => {
      setIsLoading(true)
      try {
        const pos = calculateModalPosition()
        setPosition(pos)

        if (!videoInfo) {
          const video = await fetchVideoInfo(id)
          setVideoInfo(video)
        }

        setIsOpen(true)
      } catch (error) {
        console.error("Error:", error)
      } finally {
        setIsLoading(false)
      }
    }, 500)
  }

  const onMouseLeave = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current)
    }
    setIsOpen(false)
  }

  useEffect(() => {
    const card = movieCardRef.current
    if (!card) return

    card.addEventListener("mouseenter", onMouseEnter)
    card.addEventListener("mouseleave", onMouseLeave)

    return () => {
      card.removeEventListener("mouseenter", onMouseEnter)
      card.removeEventListener("mouseleave", onMouseLeave)
      if (hoverTimer.current) clearTimeout(hoverTimer.current)
    }
  }, [videoInfo])

  return (
    <div
      ref={movieCardRef}
      className="relative group transition-all duration-200 hover:z-20"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-md cursor-pointer transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg bg-gray-900">
        <img
          loading="lazy"
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          src={createImageURL(poster_path, CARD_WIDTH, "width")}
          alt={title}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-poster.jpg"
          }}
        />
      </div>

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 rounded-md">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
        </div>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        position={position}
        closeModal={() => setIsOpen(false)}
        backdropClassName="bg-black/90"
      >
        <div className="relative bg-black">
          {videoInfo ? (
            <div className="aspect-video bg-black">
              {/* <YouTube
                videoId={videoInfo.key}
                opts={{
                  width: "100%",
                  height: "100%",
                  playerVars: {
                    autoplay: 1,
                    mute: 1,
                    playsinline: 1,
                    modestbranding: 1,
                    rel: 0,
                  },
                }}
                className="absolute inset-0"
              /> */}
              <YouTube
  videoId="Ge9o7lM15eo"
  opts={{
    width: "100%",
    height: "100%",
    playerVars: {
      autoplay: 1,
      mute: 1,
      playsinline: 1,
      modestbranding: 1,
      rel: 0,
    },
  }}
  className="absolute inset-0"
/>

            </div>
          ) : (
            <img
              src={createImageURL(poster_path, 400, "width")}
              alt={title}
              className="w-full aspect-video object-cover bg-black"
            />
          )}

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
            <div className="flex space-x-2">
              <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <PlayIcon className="h-5 w-5 text-white" />
              </button>
              <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <PlusIcon className="h-5 w-5 text-white" />
              </button>
              <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <LikeIcon className="h-5 w-5 text-white" />
              </button>
              <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all ml-auto">
                <ChevronDownIcon className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}


