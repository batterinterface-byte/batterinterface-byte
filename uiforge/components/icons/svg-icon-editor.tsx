"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Upload, Edit3, Eye, Code, Save, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface SvgIconEditorProps {
  initialSvg?: string;
  onSave?: (svg: string, name: string) => void;
  onClose?: () => void;
}

export function SvgIconEditor({ initialSvg = "", onSave, onClose }: SvgIconEditorProps) {
  const [svgCode, setSvgCode] = useState(initialSvg);
  const [name, setName] = useState("My Icon");
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("visual");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const defaultSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
  <circle cx="8.5" cy="8.5" r="1.5"></circle>
  <polyline points="21 15 16 10 5 21"></polyline>
</svg>`;

  useEffect(() => {
    if (!initialSvg) {
      setSvgCode(defaultSvg);
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "image/svg+xml") {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setSvgCode(content);
        toast({
          title: "SVG loaded",
          description: "Icon uploaded successfully",
        });
      };
      reader.readAsText(file);
    }
  };

  const handleExport = (format: "svg" | "react") => {
    if (format === "svg") {
      const blob = new Blob([svgCode], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name.replace(/\s+/g, "-").toLowerCase()}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      const reactComponent = `import React from 'react';

const ${name.replace(/\s+/g, '')}Icon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  ${svgCode.replace(/<svg/, '<svg {...props}')}
);

export default ${name.replace(/\s+/g, '')}Icon;`;
      const blob = new Blob([reactComponent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name.replace(/\s+/g, "-").toLowerCase()}.tsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    toast({
      title: "Export successful",
      description: `Downloaded as ${format.toUpperCase()}`,
    });
  };

  const handleSave = () => {
    onSave?.(svgCode, name);
    toast({
      title: "Icon saved",
      description: "Your icon has been saved",
    });
    onClose?.();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit3 className="h-5 w-5" />
            SVG Icon Editor
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList>
            <TabsTrigger value="visual">Visual</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="visual" className="h-full flex flex-col">
              <div className="flex-1 flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div 
                  className="w-32 h-32 text-blue-600"
                  dangerouslySetInnerHTML={{ __html: svgCode }}
                />
              </div>
              <div className="mt-4 space-y-3">
                <Input
                  label="Icon Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="My Icon"
                />
              </div>
            </TabsContent>

            <TabsContent value="code" className="h-full">
              <Textarea
                value={svgCode}
                onChange={(e) => setSvgCode(e.target.value)}
                className="h-full min-h-[400px] font-mono text-sm"
                placeholder="Paste your SVG code here..."
              />
            </TabsContent>

            <TabsContent value="preview" className="h-full flex flex-col gap-4">
              <div className="flex-1 flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="text-center">
                  <h4 className="text-lg font-semibold mb-4">Multiple Sizes</h4>
                  <div className="flex flex-col gap-4 items-center">
                    {[16, 24, 32, 48, 64].map((size) => (
                      <div key={size} className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 w-12">{size}px</span>
                        <div 
                          className="text-blue-600"
                          style={{ width: size, height: size }}
                          dangerouslySetInnerHTML={{ __html: svgCode }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <div className="flex gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".svg"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="mr-2 h-4 w-4" />
              Upload SVG
            </Button>
            <Button variant="outline" onClick={() => handleExport("svg")}>
              <Download className="mr-2 h-4 w-4" />
              Export SVG
            </Button>
            <Button variant="outline" onClick={() => handleExport("react")}>
              <Code className="mr-2 h-4 w-4" />
              Export React
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Icon
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}