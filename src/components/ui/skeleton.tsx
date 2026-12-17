import { cn } from "@/lib/utils"

// A cor e a luz que atravessa vêm de [data-slot='skeleton'], em globals.css.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
