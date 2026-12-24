import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Morning from "@/services/app/page/morning";

export const metadata = buildMetadata({ title: "아침 산책", description: "묵는 밤을 고르면 다음 날 해 뜨는 시각과 산책길마다 나설 시각이 나와요.", path: "/morning" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Morning />
    </Suspense>
  );
}
