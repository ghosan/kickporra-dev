"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy, Check, X, Facebook, Twitter } from "lucide-react"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import type { Liga } from "@/types"

interface CompartirLigaProps {
  liga: Liga
  onClose?: () => void
}

export function CompartirLiga({ liga, onClose }: CompartirLigaProps) {
  const [copied, setCopied] = useState(false)

  const urlCompartir = typeof window !== 'undefined' 
    ? `${window.location.origin}/mis-ligas?join=${liga.codigo}`
    : ''

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(urlCompartir)
    setCopied(true)
    toast({
      title: "URL copiada",
      description: "El enlace se ha copiado al portapapeles",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(liga.codigo)
    setCopied(true)
    toast({
      title: "Código copiado",
      description: `El código ${liga.codigo} se ha copiado al portapapeles`,
    })
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlCompartir)}`
    window.open(url, '_blank', 'width=600,height=400')
  }

  const shareOnTwitter = () => {
    const text = `¡Únete a mi liga ${liga.nombre} en KickPorra! Código: ${liga.codigo}`
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(urlCompartir)}`
    window.open(url, '_blank', 'width=600,height=400')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">Compartir Liga</h4>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Código de la liga */}
      <div className="space-y-2">
        <Label>Código de la Liga</Label>
        <div className="flex gap-2">
          <Input
            value={liga.codigo}
            readOnly
            className="font-mono font-bold text-lg"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={handleCopyCode}
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* URL para compartir */}
      {urlCompartir && (
        <div className="space-y-2">
          <Label>Enlace para compartir</Label>
          <div className="flex gap-2">
            <Input
              value={urlCompartir}
              readOnly
              className="text-xs"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopyUrl}
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Botones de redes sociales */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={shareOnFacebook}
          className="flex-1"
        >
          <Facebook className="mr-2 h-4 w-4" />
          Facebook
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={shareOnTwitter}
          className="flex-1"
        >
          <Twitter className="mr-2 h-4 w-4" />
          Twitter
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Comparte el código o el enlace para que otros usuarios se unan a tu liga
      </p>
    </div>
  )
}
