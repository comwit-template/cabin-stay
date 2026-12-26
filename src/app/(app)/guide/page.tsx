import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Guide from "@/services/app/page/guide";

export const metadata = buildMetadata({ title: "이용 안내", description: "입실과 퇴실 시간, 난로 사용, 산책길 통제와 취소·환불 기준을 안내합니다.", path: "/guide" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Guide />
    </Suspense>
  );
}
