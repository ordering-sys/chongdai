import { cn } from "@/lib/cn";

/** Phone-shaped frame for previews. */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("h-[600px] w-[300px] shrink-0 rounded-[40px] bg-charcoal p-2.5 shadow-[0_18px_44px_rgba(122,31,43,0.22)]", className)}>
      <div className="h-full overflow-hidden rounded-[31px]">{children}</div>
    </div>
  );
}
