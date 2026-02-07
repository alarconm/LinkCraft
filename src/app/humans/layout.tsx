import ThemeSetter from "@/components/ThemeSetter";

export default function HumansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeSetter theme="alliance" />
      {children}
    </>
  );
}
