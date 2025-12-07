"use client";

import { useEffect, useState } from "react";
import { Liquid } from "liquidjs";
import { Copy, Download, LayoutPanelTop, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { demoJson, demoTemplate } from "@/lib/demo-content";

interface RenderWorkbenchProps {
    className?: string;
}

export function RenderWorkbench({ className }: RenderWorkbenchProps) {
    const [jsonData, setJsonData] = useState(demoJson);
    const [liquidTemplate, setLiquidTemplate] = useState(demoTemplate);
    const [renderedHTML, setRenderedHTML] = useState("");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [viewMode, setViewMode] = useState<"preview" | "html">("preview");
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const storedJson = localStorage.getItem("mailrend-json");
        const storedTemplate = localStorage.getItem("mailrend-template");
        const storedHtml = localStorage.getItem("mailrend-html");

        if (storedJson) setJsonData(storedJson);
        if (storedTemplate) setLiquidTemplate(storedTemplate);
        if (storedHtml) setRenderedHTML(storedHtml);
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (!isReady) return;
        localStorage.setItem("mailrend-json", jsonData);
    }, [jsonData, isReady]);

    useEffect(() => {
        if (!isReady) return;
        localStorage.setItem("mailrend-template", liquidTemplate);
    }, [liquidTemplate, isReady]);

    useEffect(() => {
        if (!isReady) return;
        localStorage.setItem("mailrend-html", renderedHTML);
    }, [renderedHTML, isReady]);

    const handleRender = async () => {
        setError("");
        setCopied(false);

        try {
            if (!jsonData.trim()) {
                setError("Please provide JSON data");
                return;
            }
            if (!liquidTemplate.trim()) {
                setError("Please provide a Liquid template");
                return;
            }

            const parsedData = JSON.parse(jsonData);
            const engine = new Liquid();
            const result = await engine.parseAndRender(liquidTemplate, parsedData);
            setRenderedHTML(result);
        } catch (err) {
            if (err instanceof Error) {
                setError(`Error: ${err.message}`);
            } else {
                setError("An unknown error occurred");
            }
        }
    };

    const handleCopy = () => {
        if (!renderedHTML) return;
        navigator.clipboard.writeText(renderedHTML).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const handleExportHTML = () => {
        if (!renderedHTML) return;
        const element = document.createElement("a");
        element.href = URL.createObjectURL(new Blob([renderedHTML], { type: "text/html" }));
        element.download = "email-template.html";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const handleExportJSON = () => {
        const element = document.createElement("a");
        element.href = URL.createObjectURL(new Blob([jsonData], { type: "application/json" }));
        element.download = "data.json";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className={cn("panel w-full space-y-8 p-8", className)}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <LayoutPanelTop className="h-5 w-5 text-primary" />
                    <span>Canvas v1.3 · Autosaves locally</span>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button variant="outline" size="sm" onClick={handleExportJSON}>
                        Export JSON
                    </Button>
                    <Button variant="secondary" size="sm" onClick={handleRender}>
                        <Zap className="h-4 w-4" />
                        Compile
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        <span>JSON payload</span>
                        <span>Input</span>
                    </div>
                    <textarea
                        value={jsonData}
                        onChange={(event) => setJsonData(event.target.value)}
                        className="mt-4 h-64 w-full resize-none rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-sm text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        <span>Liquid template</span>
                        <span>Logic</span>
                    </div>
                    <textarea
                        value={liquidTemplate}
                        onChange={(event) => setLiquidTemplate(event.target.value)}
                        className="mt-4 h-64 w-full resize-none rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-sm text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                </div>
            </div>

            <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
                    <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                        <span>Render controls</span>
                        <span>Tools</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <Button size="sm" variant="secondary" onClick={handleRender}>
                            <Zap className="h-4 w-4" />
                            Render template
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCopy} disabled={!renderedHTML}>
                            <Copy className="h-4 w-4" />
                            {copied ? "Copied!" : "Copy HTML"}
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleExportHTML} disabled={!renderedHTML}>
                            <Download className="h-4 w-4" />
                            Export HTML
                        </Button>
                    </div>
                    {error && (
                        <div className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
                            {error}
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Canvas output</p>
                            <p className="text-sm text-muted-foreground">Switch between the live preview and raw HTML</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                variant={viewMode === "preview" ? "secondary" : "outline"}
                                onClick={() => setViewMode("preview")}
                            >
                                Visual preview
                            </Button>
                            <Button
                                size="sm"
                                variant={viewMode === "html" ? "secondary" : "outline"}
                                onClick={() => setViewMode("html")}
                            >
                                HTML output
                            </Button>
                        </div>
                    </div>

                    <div
                        className={cn(
                            "rounded-3xl border border-white/10 p-6 shadow-[0_30px_90px_rgba(15,23,42,0.35)]",
                            viewMode === "preview" ? "bg-white/95 text-neutral-900" : "bg-black/70 text-white"
                        )}
                    >
                        {viewMode === "preview" ? (
                            <div>
                                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-neutral-500">
                                    <span>Visual preview</span>
                                    <span>{renderedHTML ? "Live render" : "Waiting for compile"}</span>
                                </div>
                                <div className="mt-5 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4">
                                    {renderedHTML ? (
                                        <iframe
                                            title="Email preview"
                                            srcDoc={renderedHTML}
                                            className="min-h-[32rem] w-full rounded-xl border border-neutral-200"
                                            sandbox=""
                                        />
                                    ) : (
                                        <div className="flex min-h-[32rem] items-center justify-center text-sm text-neutral-500">
                                            Compile to see a live preview.
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/70">
                                    <span>Raw HTML</span>
                                    <span>{renderedHTML ? `${renderedHTML.length} chars` : "Empty"}</span>
                                </div>
                                <textarea
                                    value={renderedHTML}
                                    readOnly
                                    placeholder="Your compiled HTML will appear here."
                                    className="mt-4 h-[32rem] w-full resize-none rounded-xl border border-white/20 bg-black/80 p-4 font-mono text-xs text-white/90"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
