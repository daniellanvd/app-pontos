"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/** Grupo de opções em que só uma fica escolhida, navegável pelas setas do teclado. */
function OptionGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="option-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

/** Opção em forma de cartão. A escolhida ganha a borda e o fundo do item ativo. */
function OptionCard({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="option-card"
      className={cn(
        "grid gap-1 rounded-lg border border-input bg-card p-3 text-left text-sm transition-colors outline-none",
        "hover:bg-sidebar-accent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "data-[state=checked]:border-primary data-[state=checked]:bg-active-soft",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/** Opção em forma de amostra de cor. A escolhida ganha um anel na cor do projeto. */
function OptionSwatch({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="option-swatch"
      className={cn(
        "size-8 rounded-full border border-black/10 outline-none ring-offset-2 ring-offset-background transition-shadow",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=checked]:ring-2 data-[state=checked]:ring-foreground",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { OptionGroup, OptionCard, OptionSwatch }
