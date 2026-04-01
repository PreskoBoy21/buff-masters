import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "", priority }: LogoProps) {
  return (
    <Image
      src="/logo.svg"
      width={200}
      height={94}
      alt="BuffMasters — AI Fitness Coaching"
      className={`h-9 w-auto max-w-[200px] object-left object-contain sm:h-10 ${className}`}
      priority={priority}
    />
  );
}
