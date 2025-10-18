import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

type SearchBarProps = {
    value?: string
    defaultValue?: string
    onChange?: (value: string) => void
    onSearch?: (value: string) => void
    placeholder?: string
    className?: string
    containerClassName?: string
    autoFocus?: boolean
    disabled?: boolean
    width?: number
    height?: number
}

export function SearchBar({
    value,
    defaultValue,
    onChange,
    onSearch,
    placeholder = "Rechercher...",
    className,
    containerClassName,
    autoFocus,
    disabled,
    width,
    height,
}: SearchBarProps) {
    const [internalValue, setInternalValue] = React.useState(defaultValue ?? "")
    const isControlled = value !== undefined
    const currentValue = isControlled ? value! : internalValue

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const next = e.target.value
        if (!isControlled) setInternalValue(next)
        onChange?.(next)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSearch?.(currentValue)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault()
            onSearch?.(currentValue)
        }
    }

    const clear = () => {
        if (!isControlled) setInternalValue("")
        onChange?.("")
    }

    return (
        <form
            onSubmit={handleSubmit}
            className={cn("relative w-full", containerClassName)}
            style={width ? { width } : undefined}
        >
            <button
                type="submit"
                aria-label="Rechercher"
                disabled={disabled}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            </button>

            <Input
                type="text"
                value={currentValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                autoFocus={autoFocus}
                disabled={disabled}
                className={cn("pl-3 pr-16 w-full", className)}
                style={{ height: height ?? 45 }}
            />

            {currentValue && (
                <svg
                    role="button"
                    aria-label="Effacer"
                    onClick={clear}
                    className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            )}
        </form>
    )
}


export default SearchBar