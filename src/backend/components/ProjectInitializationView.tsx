'use client';

import React from 'react';
import { ChevronLeft, Terminal, Database, Cpu, FolderTree, Code2, CheckCircle2, FileText, Folder, Layers, Info } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { FileTreeNode } from '@/backend/actions/ProjectInitialization';
import type { ProjectInitializationState, ProjectInitializationHandlers } from '@/backend/hooks/useProjectInitialization';

/**
 * Recursive File Tree Renderer with improved UI
 */
const FileTreeItem = ({
  node,
  level = 0
}: {
  node: FileTreeNode;
  level?: number;
}) => {
  const isDirectory = node.node_type === 'directory';
  return <div className="flex flex-col" data-api-unique-id="projectinitializationview-r71a87c687cbd9e05-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
      <div className="flex items-center gap-2 py-1.5 px-2 hover:bg-muted/50 rounded-md transition-colors cursor-default" style={{
      paddingLeft: `${level * 1.25 + 0.5}rem`
    }} data-api-unique-id="projectinitializationview-r13dcf13009601247-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        {isDirectory ? <Folder className="w-4 h-4 text-primary fill-primary/20 shrink-0" data-api-unique-id="projectinitializationview-rcc9eefe95122f9a1-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" /> : <FileText className="w-4 h-4 text-muted-foreground shrink-0" data-api-unique-id="projectinitializationview-rc0330cdcfa3d48b7-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />}
        <span className="text-sm font-medium text-foreground truncate" data-api-unique-id="projectinitializationview-ra9cf088ccc1b8f6b-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          {node.node_name}
        </span>
      </div>
      {node.children && node.children.length > 0 && <div className="flex flex-col" data-api-unique-id="projectinitializationview-rd081fcf46b0e66d1-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          {node.children.map((child, index) => <FileTreeItem key={`${child.node_name}-${index}`} node={child} level={level + 1} data-api-unique-id="projectinitializationview-r205165d6272c42b0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1" />)}
        </div>}
    </div>;
};
interface Props {
  state: ProjectInitializationState;
  handlers: ProjectInitializationHandlers;
}
export const ProjectInitializationView = ({
  state,
  handlers
}: Props) => {
  const {
    data,
    isLoading,
    activeTab
  } = state;
  const {
    handleReturnToDashboard,
    setActiveTab
  } = handlers;
  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center p-8" data-api-unique-id="projectinitializationview-r6349a2a1094ad324-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        <div className="flex flex-col items-center gap-4 text-center" data-api-unique-id="projectinitializationview-r10b6635888e00e8c-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="projectinitializationview-r70e40a3f7cce5071-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
          <p className="text-lg font-header font-semibold text-foreground animate-pulse" data-api-unique-id="projectinitializationview-r771d0102a4cf6ba8-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            Sizzling the Blueprint...
          </p>
        </div>
      </div>;
  }
  if (!data) {
    return <div className="min-h-screen bg-background flex items-center justify-center p-8" data-api-unique-id="projectinitializationview-r8e6694a355e6fc80-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        <Card className="max-w-md w-full shadow-lg border-2 border-dashed border-muted" data-api-unique-id="projectinitializationview-r72f0ee0235b7e95c-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          <CardContent className="pt-8 flex flex-col items-center text-center gap-6" data-api-unique-id="projectinitializationview-r97e004ee50e685d2-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            <div className="bg-muted p-4 rounded-full" data-api-unique-id="projectinitializationview-r8984401104ebf2b2-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              <Info className="w-12 h-12 text-muted-foreground" data-api-unique-id="projectinitializationview-r3592a4e35c3eb3e0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
            </div>
            <div className="space-y-2" data-api-unique-id="projectinitializationview-r8b23f7affa87b247-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              <h3 className="text-xl font-header font-bold" data-api-unique-id="projectinitializationview-r43eb9f3dd76167f0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">No Blueprint Found</h3>
              <p className="text-muted-foreground" data-api-unique-id="projectinitializationview-r5d73fdbc0e9494e6-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">The project initialization data is currently unavailable.</p>
            </div>
            <Button onClick={handleReturnToDashboard} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 rounded-xl" data-api-unique-id="projectinitializationview-r7f8ab9556940c1de-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              Return to Admin Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="projectinitializationview-r9de7d1e877514b45-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
      {/* --- HEADER SECTION --- */}
      <section className="w-full bg-card border-b border-border sticky top-0 z-50 shadow-sm" data-controller-name="Header Navigation" data-api-unique-id="projectinitializationview-re017f73d754c27bb-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        <div className="container mx-auto px-8 py-4 flex items-center justify-between gap-4" data-api-unique-id="projectinitializationview-r5b6a6775df04e061-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          <div className="flex flex-col" data-api-unique-id="projectinitializationview-rbd7b1a20fdfaf164-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            <h1 className="text-2xl font-display font-bold text-foreground leading-tight" data-api-unique-id="projectinitializationview-r278fa9e49f6ed635-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              Project Initialization Blueprint
            </h1>
            <p className="text-sm text-muted-foreground font-medium" data-api-unique-id="projectinitializationview-r2325e8d05c2ce651-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              Phase 1: Jacket Potato POS & CRM Foundation
            </p>
          </div>
          <Button onClick={handleReturnToDashboard} variant="outline" className="rounded-xl border-primary/20 hover:bg-primary/10 hover:text-primary-foreground transition-all flex items-center gap-2 h-10 px-4 font-semibold" data-api-unique-id="projectinitializationview-r8998a424788f62dc-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            <ChevronLeft className="w-4 h-4" data-api-unique-id="projectinitializationview-ra719701b1e8a28c4-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
            Admin Dashboard
          </Button>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <section className="w-full py-8" data-controller-name="Initialization Workspace" data-api-unique-id="projectinitializationview-re0cdef6f9d9cc2cc-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        <div className="container mx-auto px-8" data-api-unique-id="projectinitializationview-r2201b106d8751cd6-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="projectinitializationview-r82a34ce3fca414e2-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            
            {/* LEFT COLUMN: Architecture & Structure */}
            <aside className="lg:col-span-4 space-y-8 h-full" data-api-unique-id="projectinitializationview-r2061e95f767b0fb8-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              {/* Architecture Overview */}
              <Card className="shadow-md border-none overflow-hidden" data-api-unique-id="projectinitializationview-r876b47e4335c5a3d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                <CardHeader className="bg-secondary/5 border-b border-border/50" data-api-unique-id="projectinitializationview-red191f0c2c4d6ca7-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id="projectinitializationview-r7858ea8d5991500d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <Layers className="w-5 h-5 text-secondary" data-api-unique-id="projectinitializationview-rb2ec85194cc6b442-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                    <CardTitle className="text-lg font-header" data-api-unique-id="projectinitializationview-rbb0387507007498d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Architecture Overview</CardTitle>
                  </div>
                  <CardDescription className="line-clamp-2" data-api-unique-id="projectinitializationview-re48b85673f8a41ec-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Authority technical stack and flow description.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6" data-api-unique-id="projectinitializationview-r91bd0fc6c9b75bb5-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex flex-wrap gap-2" data-api-unique-id="projectinitializationview-r79a2c41d3d4383a3-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    {data.architecture_info?.tech_stack?.map((tech, index) => <Badge key={index} variant="secondary" className="bg-muted text-secondary-foreground font-semibold px-3 py-1 rounded-md text-xs uppercase tracking-wider border-none" data-api-unique-id="projectinitializationview-r44bb9232e43f4dfb-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                        {tech}
                      </Badge>)}
                  </div>
                  <Separator className="bg-border/50" data-api-unique-id="projectinitializationview-r77d7a6ad268650ee-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                  <p className="text-sm leading-relaxed text-muted-foreground font-medium" data-api-unique-id="projectinitializationview-rebbb317a90fde750-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    {data.architecture_info?.description}
                  </p>
                </CardContent>
              </Card>

              {/* Directory Structure */}
              <Card className="shadow-md border-none flex flex-col min-h-[500px]" data-api-unique-id="projectinitializationview-r8c9f2b73f001880d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                <CardHeader className="bg-primary/5 border-b border-border/50" data-api-unique-id="projectinitializationview-r6bac7e887ac41bae-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id="projectinitializationview-rad7bfb2268f05b58-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <FolderTree className="w-5 h-5 text-primary" data-api-unique-id="projectinitializationview-r4e1ffe4713b49717-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                    <CardTitle className="text-lg font-header" data-api-unique-id="projectinitializationview-r11716556b3dd283d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Directory Structure</CardTitle>
                  </div>
                  <CardDescription data-api-unique-id="projectinitializationview-rccae1cbc0c1955f0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Monorepo organizational hierarchy.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 flex-1" data-api-unique-id="projectinitializationview-rce27c9a0df2d9540-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <ScrollArea className="h-[400px] pr-4" data-api-unique-id="projectinitializationview-r6721892118febfaa-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <div className="space-y-1" data-api-unique-id="projectinitializationview-r50fdab9536ccbca4-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      {data.directory_structure?.map((node, index) => <FileTreeItem key={`${node.node_name}-${index}`} node={node} data-api-unique-id="projectinitializationview-r944d47980b95ce4a-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />)}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </aside>

            {/* RIGHT COLUMN: Setup & Config */}
            <article className="lg:col-span-8 space-y-8" data-api-unique-id="projectinitializationview-r964f44fef0a8223f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
              {/* Shell Commands */}
              <Card className="shadow-md border-none overflow-hidden" data-api-unique-id="projectinitializationview-recd931868ecf14e5-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                <CardHeader className="bg-foreground text-card border-b border-foreground/10 py-4" data-api-unique-id="projectinitializationview-r3c2dc5e0483fd873-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex items-center gap-2" data-api-unique-id="projectinitializationview-rb6ca83cba1ea1c32-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <Terminal className="w-5 h-5 text-primary" data-api-unique-id="projectinitializationview-r7e144486a84aa1bf-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                    <CardTitle className="text-lg font-header text-white" data-api-unique-id="projectinitializationview-rbf75fd6988f7bd73-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Initialization Commands</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id="projectinitializationview-r33f9f3bbf5a9f97e-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="divide-y divide-border/10" data-api-unique-id="projectinitializationview-r7e79436647deea49-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    {[{
                    label: 'Environment Setup',
                    cmd: data.shell_commands?.command_setup
                  }, {
                    label: 'Dependency Installation',
                    cmd: data.shell_commands?.command_install
                  }, {
                    label: 'Initial Run',
                    cmd: data.shell_commands?.command_run
                  }].map((item, index) => <div key={index} className="p-6 bg-[#2B1B17]" data-api-unique-id="projectinitializationview-rb70c31bfcc68a51f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                        <h6 className="text-xs font-bold text-primary/70 uppercase tracking-widest mb-3" data-api-unique-id="projectinitializationview-r74edb8676e529517-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1" data-api-bind-info={`list-${index}-label`} data-api-map-var-name='item'>{item.label}</h6>
                        <div className="relative group" data-api-unique-id="projectinitializationview-rba454a87ac465800-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                          <pre className="bg-black/40 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto border border-white/5 scrollbar-thin scrollbar-thumb-white/10" data-api-unique-id="projectinitializationview-r4e40f705041a31d0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                            <code data-api-unique-id="projectinitializationview-r2ad7859bb82e8901-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1" data-api-bind-info={`list-${index}-cmd`} data-api-map-var-name='item'>{item.cmd}</code>
                          </pre>
                        </div>
                      </div>)}
                  </div>
                </CardContent>
              </Card>

              {/* Database Checklist */}
              <Card className="shadow-md border-none" data-api-unique-id="projectinitializationview-r5a54945bc92bcf89-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                <CardHeader className="bg-accent/5 border-b border-border/50" data-api-unique-id="projectinitializationview-r441531e04fee26c6-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id="projectinitializationview-r6704107808665aa3-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <Database className="w-5 h-5 text-accent" data-api-unique-id="projectinitializationview-r3087e56a00bfa25f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                    <CardTitle className="text-lg font-header" data-api-unique-id="projectinitializationview-rad56ab18bebcb003-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Database Checklist</CardTitle>
                  </div>
                  <CardDescription data-api-unique-id="projectinitializationview-r7f46ef7ea6fa0231-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Prisma schema and service alignment tasks.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id="projectinitializationview-r95c27be5304bca43-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="space-y-4" data-api-unique-id="projectinitializationview-r5973493210bce17d-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <h6 className="font-header font-bold text-sm text-secondary flex items-center gap-2" data-api-unique-id="projectinitializationview-r99b71c38f599265f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      <div className="w-2 h-2 rounded-full bg-secondary" data-api-unique-id="projectinitializationview-rd7e38144fe983c34-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                      Prisma Schema Foundation
                    </h6>
                    <ul className="space-y-3" data-api-unique-id="projectinitializationview-r4a729f84d2161487-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      {data.database_checklist?.task_prisma?.map((task, index) => <li key={index} className="flex items-start gap-3 text-sm font-medium" data-api-unique-id="projectinitializationview-r4088e2baf1bbb6e4-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" data-api-unique-id="projectinitializationview-r62875cdb985907e4-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                          <span data-api-unique-id="projectinitializationview-re164c7ee8a8e3fda-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">{task}</span>
                        </li>)}
                    </ul>
                  </div>
                  <div className="space-y-4" data-api-unique-id="projectinitializationview-r86c0b186c85e3785-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <h6 className="font-header font-bold text-sm text-secondary flex items-center gap-2" data-api-unique-id="projectinitializationview-rc259bf0bcf9cf632-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      <div className="w-2 h-2 rounded-full bg-secondary" data-api-unique-id="projectinitializationview-rbbaf4350bb34cf29-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                      API Service Alignment
                    </h6>
                    <ul className="space-y-3" data-api-unique-id="projectinitializationview-r0cd1fbb4cda0a71f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      {data.database_checklist?.task_api?.map((task, index) => <li key={index} className="flex items-start gap-3 text-sm font-medium" data-api-unique-id="projectinitializationview-r14f9745551862a6e-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" data-api-unique-id="projectinitializationview-ra055b477d3de7c2a-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                          <span data-api-unique-id="projectinitializationview-r72dfc7ce70ab28ce-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">{task}</span>
                        </li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Starter Configurations */}
              <Card className="shadow-lg border-none overflow-hidden" data-api-unique-id="projectinitializationview-r951ee0ba77014008-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                <CardHeader className="bg-primary/10 border-b border-primary/20" data-api-unique-id="projectinitializationview-r4a18d2fe4c56b406-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id="projectinitializationview-r083c65ef50a0f969-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <Code2 className="w-5 h-5 text-primary" data-api-unique-id="projectinitializationview-r922cc9780238f918-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
                    <CardTitle className="text-lg font-header" data-api-unique-id="projectinitializationview-r1096f824d0347db5-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Starter Configurations</CardTitle>
                  </div>
                  <CardDescription data-api-unique-id="projectinitializationview-r302a89f7b7d0ec70-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Boilerplate code snippets for core services.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6" data-api-unique-id="projectinitializationview-r9b72d5352cae47a5-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full" data-api-unique-id="projectinitializationview-ra67fd7384b45ad87-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                    <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-muted h-12 p-1 rounded-xl mb-6" data-api-unique-id="projectinitializationview-r6f5105db3bf2d078-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      <TabsTrigger value="frontend" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight" data-api-unique-id="projectinitializationview-r496b1e4596f5c4af-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Frontend</TabsTrigger>
                      <TabsTrigger value="backend" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight" data-api-unique-id="projectinitializationview-ra1f2466564b5888e-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Backend</TabsTrigger>
                      <TabsTrigger value="environment" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight" data-api-unique-id="projectinitializationview-r510284635b486bd4-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Env Vars</TabsTrigger>
                      <TabsTrigger value="docker" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight" data-api-unique-id="projectinitializationview-rf3f61c71eac32180-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Docker</TabsTrigger>
                    </TabsList>
                    
                    <div className="relative" data-api-unique-id="projectinitializationview-r219db8e7eb88bd17-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
                      {[{
                      id: 'frontend',
                      content: data.boilerplate_snippets?.snippet_frontend
                    }, {
                      id: 'backend',
                      content: data.boilerplate_snippets?.snippet_backend
                    }, {
                      id: 'environment',
                      content: data.boilerplate_snippets?.snippet_environment
                    }, {
                      id: 'docker',
                      content: data.boilerplate_snippets?.snippet_docker
                    }].map((tab, index) => <TabsContent key={tab.id} value={tab.id} className="mt-0 ring-offset-background focus-visible:outline-none" data-api-unique-id="projectinitializationview-ra6f594febbf35a9f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                          <ScrollArea className="h-[350px] w-full rounded-xl border border-border bg-[#FCF9F2]" data-api-unique-id="projectinitializationview-rd0cd586bef2108e2-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                            <pre className="p-6 font-mono text-xs leading-relaxed text-secondary overflow-x-auto" data-api-unique-id="projectinitializationview-r04efd6fce5a223c1-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1">
                              <code data-api-unique-id="projectinitializationview-re9a841718346ad12-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" data-api-in-loop="1" data-api-bind-info={`list-${index}-content`} data-api-map-var-name='tab'>{tab.content}</code>
                            </pre>
                          </ScrollArea>
                        </TabsContent>)}
                    </div>
                  </Tabs>
                </CardContent>
              </Card>
            </article>

          </div>
        </div>
      </section>

      {/* --- FOOTER DECORATION (Optional) --- */}
      <footer className="w-full py-12 bg-muted/30" data-api-unique-id="projectinitializationview-r51ddf32c83c8278f-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
        <div className="container mx-auto px-8 flex flex-col items-center justify-center gap-2 opacity-50" data-api-unique-id="projectinitializationview-r0fa216220b7a4a03-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="projectinitializationview-r66c4e7c250e367a0-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">Jacket Potato POS Systems</p>
          <div className="flex gap-4" data-api-unique-id="projectinitializationview-r951d7faa67c2d550-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" data-api-unique-id="projectinitializationview-r7a02341960b55992-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
            <div className="w-1.5 h-1.5 rounded-full bg-secondary" data-api-unique-id="projectinitializationview-r551ebae7fbfa0c66-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" data-api-unique-id="projectinitializationview-r86f4c979913ba962-s675033269" data-api-unique-page-name="src/backend/components/ProjectInitializationView" />
          </div>
        </div>
      </footer>
    </div>;
};