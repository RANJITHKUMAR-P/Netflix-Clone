import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useEffect, useRef } from 'react'
import type { ReactElement, CSSProperties } from 'react'

type Position = {
  top?: number
  left?: number
  right?: number
  bottom?: number
  width?: number
}

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: ReactElement | null
  title: string | ReactElement
  closeModal: () => void
  position?: Position | null
  className?: string
  panelClassName?: string
  backdropClassName?: string
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  closeModal,
  position,
  className = "",
  panelClassName = "",
  backdropClassName = "",
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, closeModal])

  const panelStyle: CSSProperties = position ? {
    position: "fixed",
    top: `${position.top}px`,
    left: `${position.left}px`,
    width: position.width ? `${position.width}px` : undefined,
    transform: isOpen ? 'translateY(0)' : 'translateY(10px)',
    opacity: isOpen ? 1 : 0,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  } : {}

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className={`relative z-50 ${className}`}
    >
      <div
        className={`fixed inset-0 bg-black/90 backdrop-blur-sm ${backdropClassName}`}
        aria-hidden="true"
        onClick={closeModal}
      />
      <div className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto">
        <DialogPanel
          style={panelStyle}
          ref={panelRef}
          className={`max-w-md rounded-lg bg-black border border-gray-800 shadow-xl overflow-hidden ${panelClassName}`}
          onMouseLeave={closeModal}
        >
          <div className="bg-black p-4 border-b border-gray-800">
            <DialogTitle className="text-xl font-semibold text-white">
              {title}
            </DialogTitle>
          </div>
          <div className="bg-black">
            {children}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
