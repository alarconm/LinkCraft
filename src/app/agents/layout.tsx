import ThemeSetter from "@/components/ThemeSetter";

export default function AgentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeSetter theme="horde" />
      {children}
    </>
  );
}
