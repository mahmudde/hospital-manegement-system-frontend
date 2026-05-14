import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ErrorState({ title, description, onRetry }: { title: string; description: string; onRetry?: () => void }) {
  return (
    <Card className="border-destructive/30">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-destructive/10 text-destructive"><AlertCircle className="h-6 w-6" /></div>
        <h3 className="mt-4 text-xl font-bold">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
        {onRetry ? <Button className="mt-5" variant="outline" onClick={onRetry}>Try Again</Button> : null}
      </CardContent>
    </Card>
  );
}
