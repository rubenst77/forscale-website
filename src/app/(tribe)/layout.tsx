import { TribeChrome } from "@/tribe/components/TribeChrome";

export default function TribeSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full min-h-full flex-col items-center overflow-x-clip">
      <TribeChrome>{children}</TribeChrome>
    </div>
  );
}