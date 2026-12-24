import Link from "next/link";

import { BrandMark } from "@/lib/components/brand-mark";
import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <BrandMark size={64} />
      <h1 className="mt-8 font-display text-[2rem] leading-snug font-light text-balance">길이 여기서 끝나요</h1>
      <Button asChild className="mt-8 h-12 px-7">
        <Link href="/">처음으로 돌아가기</Link>
      </Button>
    </main>
  );
}
