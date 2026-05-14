import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Stat = {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
};

type Action = {
  title: string;
  description: string;
  href: string;
};

type Row = {
  title: string;
  description: string;
  status: string;
};

type ModulePageProps = {
  title: string;
  description: string;
  stats: Stat[];
  actions: Action[];
  rows?: Row[];
  children?: ReactNode;
};

export function ModulePage({ title, description, stats, actions, rows, children }: ModulePageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">{title}</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">{description}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
              <div>
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="mt-2 text-3xl">{stat.value}</CardTitle>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><stat.icon className="h-5 w-5" /></div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{stat.helper}</CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {actions.map((action) => (
          <Card key={action.title}>
            <CardHeader>
              <CardTitle>{action.title}</CardTitle>
              <CardDescription>{action.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" asChild><Link href={action.href}>Open <ArrowRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {children}

      {rows && rows.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>This section is ready for live backend data, pagination, and filtering.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {rows.map((row) => (
              <div key={row.title} className="flex flex-col gap-2 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold">{row.title}</h3>
                  <p className="text-sm text-muted-foreground">{row.description}</p>
                </div>
                <span className="w-fit rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">{row.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
