import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <div className="flex items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-8 h-8 text-primary", className)}
      {...props}
    >
      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
      <path d="M12 4v1m0 14v1m-8.2-9.8H3m18 0h-1.2m-5.6-5.6L9 5M16.2 15l-1.2-1.2" />
      <title>Savanna Edge Logo</title>
    </svg>
    <span className="text-xl font-bold tracking-tighter text-foreground">
      Savanna Edge
    </span>
  </div>
);

export default Logo;
