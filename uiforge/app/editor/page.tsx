"use client";

import { useState } from "react";
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "@/components/ui/use-toast";
import { 
  Type, 
  Square, 
  Circle, 
  Triangle,
  Image as ImageIcon,
  MousePointer,
  Move,
  Palette,
  Code,
  Eye,
  Download,
  Trash2,
  PanelLeftClose,
  PanelLeft,
  Plus
} from "lucide-react";

interface Comp {
  id: string;
  type: string;
  props: Record<string, unknown>;
}

const componentLibrary = [
  { id: "text", label: "Text", icon: Type, defaultProps: { text: "Text", fontSize: 16, color: "#000000" } },
  { id: "button", label: "Button", icon: Square, defaultProps: { text: "Button", variant: "default" } },
  { id: "box", label: "Box", icon: Square, defaultProps: { width: 100, height: 100, backgroundColor: "#3b82f6" } },
  { id: "circle", label: "Circle", icon: Circle, defaultProps: { size: 60, backgroundColor: "#8b5cf6" } },
  { id: "triangle", label: "Triangle", icon: Triangle, defaultProps: { size: 60, backgroundColor: "#f59e0b" } },
  { id: "image", label: "Image", icon: ImageIcon, defaultProps: { src: "https://via.placeholder.com/150", alt: "Image" } },
];

function SortableComponent({ comp, isSelected, onSelect, onDelete }: { comp: Comp; isSelected: boolean; onSelect: (c: Comp) => void; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: comp.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  const render = () => {
    const p = comp.props as any;
    switch (comp.type) {
      case "text": return <div style={{ fontSize: `${p.fontSize}px`, color: p.color, padding: "8px", border: isSelected ? "2px solid #3b82f6" : "1px dashed #ccc", borderRadius: "4px" }}>{String(p.text)}</div>;
      case "button": return <button style={{ padding: "8px 16px", background: "#3b82f6", color: "white", border: "none", borderRadius: "6px" }}>{String(p.text)}</button>;
      case "box": return <div style={{ width: `${p.width}px`, height: `${p.height}px`, background: p.backgroundColor, border: isSelected ? "2px solid #1d4ed8" : "1px solid #ddd" }} />;
      case "circle": return <div style={{ width: `${p.size}px`, height: `${p.size}px`, borderRadius: "50%", background: p.backgroundColor, border: isSelected ? "2px solid #7c3aed" : "1px solid #ddd" }} />;
      case "triangle": return <div style={{ width: 0, height: 0, borderLeft: `${p.size}px solid transparent`, borderRight: `${p.size}px solid transparent`, borderBottom: `${Number(p.size) * 1.73}px solid ${p.backgroundColor}` } as any} />;
      case "image": return <img src={String(p.src)} alt={String(p.alt)} style={{ width: 150, height: 150, objectFit: "cover", border: isSelected ? "2px solid #3b82f6" : "1px solid #ddd" }} />;
      default: return null;
    }
  };

  return (
    <div ref={setNodeRef} style={style} className={`group relative ${isDragging ? "z-50" : ""}`} {...attributes} {...({} as any)} onClick={(e) => { e.stopPropagation(); onSelect(comp); }}>
      <div className="absolute -top-6 right-0 flex gap-1 opacity-0 group-hover:opacity-100">
        <button {...listeners} className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Move className="h-3 w-3 text-gray-500" /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(comp.id); }} className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900"><Trash2 className="h-3 w-3 text-red-500" /></button>
      </div>
      {render()}
    </div>
  );
}

export default function EditorPage() {
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [components, setComponents] = useState<Comp[]>([]);
  const [selected, setSelected] = useState<Comp | null>(null);
  const [activeTab, setActiveTab] = useState("visual");

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setComponents(items => {
        const oldIdx = items.findIndex(c => c.id === active.id);
        const newIdx = items.findIndex(c => c.id === over.id);
        const newItems = [...items];
        const [removed] = newItems.splice(oldIdx, 1);
        newItems.splice(newIdx, 0, removed);
        return newItems;
      });
    }
  };

  const addComponent = (type: string) => {
    const tmpl = componentLibrary.find(c => c.id === type);
    if (!tmpl) return;
    const newComp: Comp = { id: `${type}-${Date.now()}`, type, props: { ...tmpl.defaultProps } };
    setComponents([...components, newComp]);
    setSelected(newComp);
    toast({ title: "Component added", description: `${tmpl.label} added` });
  };

  const updateComponent = (id: string, key: string, val: string) => {
    setComponents(components.map(c => c.id === id ? { ...c, props: { ...c.props, [key]: val } } : c));
    if (selected?.id === id) setSelected({ ...selected, props: { ...selected.props, [key]: val } });
  };

  const deleteComponent = (id: string) => {
    setComponents(components.filter(c => c.id !== id));
    if (selected?.id === id) setSelected(null);
    toast({ title: "Deleted" });
  };

  const exportCode = (format: string) => {
    const genHTML = () => components.map(c => {
      const p = c.props as any;
      return c.type === "text" ? `<p style="font-size: ${p.fontSize}px; color: ${p.color}">${p.text}</p>` :
        c.type === "button" ? `<button style="padding: 8px 16px; background: #3b82f6; color: white; border-radius: 6px;">${p.text}</button>` :
        c.type === "box" ? `<div style="width: ${p.width}px; height: ${p.height}px; background: ${p.backgroundColor}"></div>` :
        c.type === "circle" ? `<div style="width: ${p.size}px; height: ${p.size}px; border-radius: 50%; background: ${p.backgroundColor}"></div>` :
        c.type === "triangle" ? `<div style="width: 0; height: 0; border-left: ${p.size}px solid transparent; border-right: ${p.size}px solid transparent; border-bottom: ${Number(p.size) * 1.73}px solid ${p.backgroundColor}"></div>` :
        c.type === "image" ? `<img src="${p.src}" alt="${p.alt}" style="width:150px;height:150px;object-fit:cover;" />` : "";
    }).join("\n");

    const genReact = () => `import React from 'react';\n\nexport const GeneratedComponent: React.FC = () => (\n  <div className="flex flex-col gap-4">\n${components.map(c => {
      const p = c.props as any;
      return c.type === "text" ? `    <p style={{ fontSize: ${p.fontSize}, color: '${p.color}' }}>${p.text}</p>` :
        c.type === "button" ? `    <button className="px-4 py-2 bg-blue-600 text-white rounded-md">${p.text}</button>` :
        c.type === "box" ? `    <div style={{ width: ${p.width}, height: ${p.height}, background: '${p.backgroundColor}' }} />` :
        c.type === "circle" ? `    <div style={{ width: ${p.size}, height: ${p.size}, borderRadius: '50%', background: '${p.backgroundColor}' }} />` :
        c.type === "triangle" ? `    <div style={{ width: 0, height: 0, borderLeft: ${p.size} + 'px solid transparent', borderRight: ${p.size} + 'px solid transparent', borderBottom: ${Number(p.size) * 1.73} + 'px solid ${p.backgroundColor}' }} />` :
        c.type === "image" ? `    <img src="${p.src}" alt="${p.alt}" style={{ width: 150, height: 150, objectFit: 'cover' }} />` : "";
    }).join("\n")}\n  </div>\n);`;

    let code = "";
    if (format === "html" || format === "tailwind") code = genHTML();
    else if (format === "react") code = genReact();
    else code = "<!-- Format not implemented -->";

    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uiforge-export.${format === "react" ? "tsx" : "html"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Exported", description: `Downloaded as ${format.toUpperCase()}` });
  };

  const renderPreview = () => {
    return <div className="flex flex-col gap-4">
      {components.map(c => {
        const p = c.props as any;
        switch (c.type) {
          case "text": return <p key={c.id} style={{ fontSize: `${p.fontSize}px`, color: p.color }}>{p.text}</p>;
          case "button": return <button key={c.id} style={{ padding: "8px 16px", background: "#3b82f6", color: "white", border: "none", borderRadius: "6px" }}>{p.text}</button>;
          case "box": return <div key={c.id} style={{ width: `${p.width}px`, height: `${p.height}px`, background: p.backgroundColor }} />;
          case "circle": return <div key={c.id} style={{ width: `${p.size}px`, height: `${p.size}px`, borderRadius: "50%", background: p.backgroundColor }} />;
          case "triangle": return <div key={c.id} style={{ width: 0, height: 0, borderLeft: `${p.size}px solid transparent`, borderRight: `${p.size}px solid transparent`, borderBottom: `${Number(p.size) * 1.73}px solid ${p.backgroundColor}` } as any} />;
          case "image": return <img key={c.id} src={p.src} alt={p.alt} style={{ width: 150, height: 150, objectFit: "cover" }} />;
          default: return null;
        }
      })}
    </div>;
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLeftPanelOpen(!leftPanelOpen)}>
            {leftPanelOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeft className="h-4 w-4" />}
          </Button>
          <div className="flex items-center gap-2"><Palette className="h-5 w-5 text-blue-600" /><h1 className="text-lg font-semibold">UIForge Editor</h1></div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => toast({ title: "Saved" })}>Save</Button>
          <Button size="sm" onClick={() => exportCode("react")}><Download className="mr-2 h-4 w-4" />Export</Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {leftPanelOpen && (
          <aside className="w-64 border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 overflow-y-auto p-4">
            <Tabs defaultValue="components">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="components">Components</TabsTrigger>
                <TabsTrigger value="icons">Icons</TabsTrigger>
              </TabsList>
              <TabsContent value="components" className="mt-4">
                <div className="grid grid-cols-2 gap-2">
                  {componentLibrary.map(item => {
                    const Icon = item.icon;
                    return (
                      <button key={item.id} onClick={() => addComponent(item.id)} className="flex flex-col items-center p-3 rounded-lg border border-gray-200 hover:border-blue-500 dark:border-gray-700 transition-colors">
                        <Icon className="h-6 w-6 mb-2 text-gray-600 dark:text-gray-300" />
                        <span className="text-xs">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </TabsContent>
              <TabsContent value="icons" className="mt-4">
                <div className="grid grid-cols-4 gap-2">
                  {["★","♥","♦","♣","▲","■","●","◆"].map((icon,i) => (
                    <button key={i} className="h-12 w-12 rounded border border-gray-200 dark:border-gray-700 text-xl hover:border-blue-500">{icon}</button>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => toast({ title: "SVG Editor", description: "Opening..." })}>
                  <Plus className="mr-2 h-4 w-4" />Create SVG Icon
                </Button>
              </TabsContent>
            </Tabs>
            <div className="mt-6 p-4 border-t border-gray-200 dark:border-gray-700">
              <Label className="mb-2 block text-sm font-medium">Quick Export</Label>
              <div className="grid grid-cols-2 gap-2">
                {(["html","react","tailwind","android-xml"] as const).map(format => (
                  <Button key={format} variant="outline" size="sm" className="text-xs" onClick={() => exportCode(format)} disabled={components.length === 0}>{format.toUpperCase()}</Button>
                ))}
              </div>
            </div>
          </aside>
        )}

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex h-10 items-center border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 px-4">
            <button onClick={() => setActiveTab("visual")} className={`flex items-center gap-2 px-4 py-2 text-sm font-medium ${activeTab === "visual" ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-600 dark:text-gray-400"}`}><MousePointer className="h-4 w-4" />Visual</button>
            <button onClick={() => setActiveTab("code")} className={`flex items-center gap-2 px-4 py-2 text-sm font-medium ${activeTab === "code" ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-600 dark:text-gray-400"}`}><Code className="h-4 w-4" />Code</button>
            <button onClick={() => setActiveTab("preview")} className={`flex items-center gap-2 px-4 py-2 text-sm font-medium ${activeTab === "preview" ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-600 dark:text-gray-400"}`}><Eye className="h-4 w-4" />Preview</button>
          </div>

          <div className="flex-1 overflow-auto p-8">
            <div className="mx-auto">
              {activeTab === "visual" && (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={components.map(c => c.id)} strategy={verticalListSortingStrategy}>
                    <div className="min-h-[500px] rounded-lg border-2 border-dashed border-gray-300 bg-white p-8 dark:border-gray-600 dark:bg-gray-800">
                      {components.length === 0 ? (
                        <div className="flex h-80 flex-col items-center justify-center text-gray-500">
                          <Move className="mb-4 h-12 w-12" />
                          <p className="text-lg font-medium">Canvas is empty</p>
                          <p className="text-sm">Drag components from left</p>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4">
                          {components.map(comp => (
                            <div key={comp.id} className="group relative">
                              <SortableComponent comp={comp} isSelected={selected?.id === comp.id} onSelect={setSelected} onDelete={deleteComponent} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </SortableContext>
                </DndContext>
              )}

              {activeTab === "code" && (
                <Card>
                  <CardHeader><CardTitle className="flex items-center gap-2"><Code className="h-5 w-5" />Generated Code</CardTitle></CardHeader>
                  <CardContent>
                    <pre className="overflow-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
                      {components.length === 0 ? "// Your code will appear here" : (
                        <code>{`<!-- HTML -->\n<div className="flex flex-col gap-4">\n${components.map(c => {
  const p = c.props as any;
  return c.type === "text" ? `  <p style="font-size: ${p.fontSize}px; color: ${p.color}">${p.text}</p>` :
    c.type === "button" ? `  <button style="padding: 8px 16px; background: #3b82f6; color: white; border-radius: 6px;">${p.text}</button>` :
    c.type === "box" ? `  <div style="width: ${p.width}px; height: ${p.height}px; background: ${p.backgroundColor}"></div>` :
    c.type === "circle" ? `  <div style="width: ${p.size}px; height: ${p.size}px; border-radius: 50%; background: ${p.backgroundColor}"></div>` :
    c.type === "triangle" ? `  <div style="width: 0; height: 0; border-left: ${p.size}px solid transparent; border-right: ${p.size}px solid transparent; border-bottom: ${Number(p.size) * 1.73}px solid ${p.backgroundColor}"></div>` :
    c.type === "image" ? `  <img src="${p.src}" alt="${p.alt}" style="width:150px;height:150px;object-fit:cover;" />` : "";
}).join("\n")}\n</div>`}</code>
                      )}
                    </pre>
                    <div className="mt-4">
                      <Label className="mb-2 block text-sm font-medium">Export Format</Label>
                      <div className="flex flex-wrap gap-2">
                        {(["html","react","tailwind","android-xml"] as const).map(format => (
                          <Button key={format} size="sm" variant="outline" onClick={() => exportCode(format)} disabled={components.length === 0}>
                            <Download className="mr-2 h-4 w-4" />{format.toUpperCase()}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {activeTab === "preview" && (
                <Card>
                  <CardHeader><CardTitle className="flex items-center gap-2"><Eye className="h-5 w-5" />Live Preview</CardTitle></CardHeader>
                  <CardContent>
                    <div className="rounded-lg border border-gray-200 p-8 dark:border-gray-700">
                      {components.length === 0 ? <p className="text-center text-gray-500">Nothing to preview</p> : renderPreview()}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>

        {selected && (
          <aside className="w-72 border-l border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Properties</h3>
              <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>Close</Button>
            </div>
            <div className="space-y-4">
              {Object.entries(selected.props).map(([key, value]) => (
                <div key={key}>
                  <Label className="mb-1 block text-xs uppercase text-gray-500">{key}</Label>
                  <Input value={String(value)} onChange={(e) => updateComponent(selected.id, key, e.target.value)} />
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}