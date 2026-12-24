import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Guide from "@/services/app/page/guide";

export const metadata = buildMetadata({ title: "이용 안내", description: "입실과 퇴실 시각, 난로와 산책, 취소와 환불을 모았어요.", path: "/guide" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Guide />
    </Suspense>
  );
}
