import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Rooms from "@/services/app/page/rooms";

export const metadata = buildMetadata({ title: "오두막", description: "오두막별 전망, 기준 인원과 최대 인원, 입실일에 따른 요금을 비교할 수 있습니다.", path: "/rooms" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Rooms />
    </Suspense>
  );
}
