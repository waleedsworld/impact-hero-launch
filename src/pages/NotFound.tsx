import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <p className="mb-2 font-body text-sm font-bold uppercase tracking-[0.3em] text-primary">
        Foul Ball
      </p>
      <h1 className="font-headline text-8xl font-black uppercase leading-none tracking-tighter text-foreground md:text-9xl">
        404
      </h1>
      <p className="mb-8 mt-4 max-w-md font-body text-lg text-muted-foreground">
        Looks like this page struck out. The play you were looking for isn't on the field.
      </p>
      <Button variant="hero" size="lg" asChild>
        <Link to="/">Back to Home Plate</Link>
      </Button>
    </main>
  );
};

export default NotFound;
