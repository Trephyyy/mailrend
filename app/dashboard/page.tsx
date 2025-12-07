import Link from "next/link";

import { RenderWorkbench } from "@/components/dashboard/workbench";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-primary/80">Workspace</p>
                        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Render dashboard</h1>
                        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
                            Build, preview, and ship transactional emails powered by Liquid. We autosave everything in your browser so you
                            can experiment freely before wiring it into your stack.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            Autosave on
                        </div>
                        <Button asChild size="sm" variant="outline">
                            <Link href="/">Return home</Link>
                        </Button>
                    </div>
                </div>

                <RenderWorkbench />
            </div>
        </div>
    );
}
