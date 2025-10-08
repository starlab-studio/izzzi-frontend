import * as React from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const isPassword = type === "password";
    const togglePassword = () => setShowPassword(!showPassword);

    if (!isPassword) {
      return (
        <input
          type={type}
          className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ${className ?? ""}`}
          ref={ref}
          {...props}
        />
      );
    }

    return (
      <div className="relative flex items-center">
        <input
          type={showPassword ? "text" : "password"}
          className={`flex w-full h-[45px] rounded-lg border border-normal bg-white px-5 py-[19px] pr-10 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 font-content font-normal ${className ?? ""}`}
          ref={ref}
          {...props}
        />
        <button
          type="button"
          className="absolute right-2 text-black"
          onClick={togglePassword}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    );
  }
)
Input.displayName = "Input"

export { Input }
