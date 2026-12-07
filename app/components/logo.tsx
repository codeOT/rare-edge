import Image from "next/image";

export function Logo() {
  return (
    <a href="#home" className="flex items-center">
      <Image
        src="/images/relogo.png"
        alt="RareEdge"
        width={1743}
        height={295}
        sizes="215px"
        className="max-h-9 w-auto max-w-full"
        style={{ width: "auto", height: "auto" }}
      />
    </a>
  );
}
