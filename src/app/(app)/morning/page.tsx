import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Morning from "@/services/app/page/morning";

export const metadata = buildMetadata({ title: "아침 산책", description: "입실 다음 날 일출과 산책길별 출발 시각, 소요 시간을 안내합니다.", path: "/morning" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Morning />
    </Suspense>
  );
}
