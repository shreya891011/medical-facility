import { Logo } from "@/components/icons";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 px-4 md:px-8 py-3 border-b bg-card/80 backdrop-blur-sm">
      <Logo className="h-8 w-8" />
      <h1 className="font-headline text-2xl font-bold text-foreground">
        Kumbh Seva
      </h1>
    </header>
  );
}
