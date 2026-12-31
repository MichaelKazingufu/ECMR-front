
"use client"

import { useState } from "react"
import { Editor } from "@tiptap/react"
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"
import { Button } from "@/components/tiptap-ui-primitive/button"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/tiptap-ui-primitive/popover"

interface TextColorPopoverProps {
  editor?: Editor | null
}

const COLORS = [
  "#000000",
  "#FFFFFF",
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#06B6D4",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#64748B",
]

export function TextColorPopover({
  editor: providedEditor,
}: TextColorPopoverProps) {
  const { editor } = useTiptapEditor(providedEditor)
  const [open, setOpen] = useState(false)

  if (!editor) return null

  const applyColor = (color: string) => {
    editor.chain().focus().setColor(color).run()
    setOpen(false)
  }

  const removeColor = () => {
    editor.chain().focus().unsetColor().run()
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          tooltip="Couleur du texte"
          aria-label="Couleur du texte"
        >
          <span
            style={{
              fontWeight: 700,
              borderBottom: "3px solid currentColor",
            }}
          >
            A
          </span>
        </Button>
      </PopoverTrigger>

      <PopoverContent aria-label="Couleur du texte">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 32px)",
            gap: 8,
            padding: 8,
          }}
        >
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              title={color}
              aria-label={`Couleur ${color}`}
              onClick={() => applyColor(color)}
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                backgroundColor: color,
                border: "1px solid #999",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <div style={{ padding: 8 }}>
          <input
            type="color"
            aria-label="Choisir une couleur personnalisée"
            onChange={(e) => applyColor(e.target.value)}
            style={{ width: "100%", height: 35 }}
          />

          <Button
            type="button"
            variant="ghost"
            onClick={removeColor}
          >
            Supprimer la couleur
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default TextColorPopover
