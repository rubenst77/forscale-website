import { Footer } from "@/tribe/components/Footer";
import { Header } from "@/tribe/components/Header";
import { RouteProgress } from "@/tribe/components/RouteProgress";
import { SmoothScroll } from "@/tribe/components/SmoothScroll";
import { WistiaLoader } from "@/tribe/components/WistiaLoader";

export default function TribeSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full w-full flex-col items-center overflow-x-clip">
      <SmoothScroll />
      <WistiaLoader />
      <RouteProgress />
      <Header />
      <div className="page-transition flex w-full flex-col items-center">{children}</div>
      <Footer />
    </div>
  );
}
