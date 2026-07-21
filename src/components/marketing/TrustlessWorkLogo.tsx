import Image from "next/image";

type TrustlessWorkLogoProps = {
  size?: number;
  className?: string;
};

export const TrustlessWorkLogo = ({
  size = 36,
  className,
}: TrustlessWorkLogoProps) => {
  return (
    <Image
      src="/trustless-work-logo.png"
      alt=""
      width={size}
      height={size}
      className={className ?? "size-9 shrink-0 rounded-md"}
      priority
    />
  );
};
