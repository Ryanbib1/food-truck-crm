'use client'

import React from 'react'
import { 
  ChevronLeft, 
  Terminal, 
  Database, 
  Cpu, 
  FolderTree, 
  Code2, 
  CheckCircle2, 
  FileText, 
  Folder,
  Layers,
  Info
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import type { FileTreeNode } from '@/backend/actions/ProjectInitialization'
import type { ProjectInitializationState, ProjectInitializationHandlers } from '@/backend/hooks/useProjectInitialization'

/**
 * Recursive File Tree Renderer with improved UI
 */
const FileTreeItem = ({ node, level = 0 }: { node: FileTreeNode; level?: number }) => {
  const isDirectory = node.node_type === 'directory'
  
  return (
    <div className="flex flex-col">
      <div 
        className="flex items-center gap-2 py-1.5 px-2 hover:bg-muted/50 rounded-md transition-colors cursor-default"
        style={{ paddingLeft: `${level * 1.25 + 0.5}rem` }}
      >
        {isDirectory ? (
          <Folder className="w-4 h-4 text-primary fill-primary/20 shrink-0" />
        ) : (
          <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
        <span className="text-sm font-medium text-foreground truncate">
          {node.node_name}
        </span>
      </div>
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col">
          {node.children.map((child, idx) => (
            <FileTreeItem key={`${child.node_name}-${idx}`} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

interface Props {
  state: ProjectInitializationState
  handlers: ProjectInitializationHandlers
}

export const ProjectInitializationView = ({ state, handlers }: Props) => {
  const { data, isLoading, activeTab } = state
  const { handleReturnToDashboard, setActiveTab } = handlers

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-lg font-header font-semibold text-foreground animate-pulse">
            Sizzling the Blueprint...
          </p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8">
        <Card className="max-w-md w-full shadow-lg border-2 border-dashed border-muted">
          <CardContent className="pt-8 flex flex-col items-center text-center gap-6">
            <div className="bg-muted p-4 rounded-full">
              <Info className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-header font-bold">No Blueprint Found</h3>
              <p className="text-muted-foreground">The project initialization data is currently unavailable.</p>
            </div>
            <Button 
              onClick={handleReturnToDashboard} 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 rounded-xl"
            >
              Return to Admin Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* --- HEADER SECTION --- */}
      <section 
        className="w-full bg-card border-b border-border sticky top-0 z-50 shadow-sm"
        data-controller-name="Header Navigation"
      >
        <div className="container mx-auto px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-2xl font-display font-bold text-foreground leading-tight">
              Project Initialization Blueprint
            </h1>
            <p className="text-sm text-muted-foreground font-medium">
              Phase 1: Jacket Potato POS & CRM Foundation
            </p>
          </div>
          <Button 
            onClick={handleReturnToDashboard} 
            variant="outline" 
            className="rounded-xl border-primary/20 hover:bg-primary/10 hover:text-primary-foreground transition-all flex items-center gap-2 h-10 px-4 font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
            Admin Dashboard
          </Button>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <section 
        className="w-full py-8"
        data-controller-name="Initialization Workspace"
      >
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Architecture & Structure */}
            <aside className="lg:col-span-4 space-y-8 h-full">
              {/* Architecture Overview */}
              <Card className="shadow-md border-none overflow-hidden">
                <CardHeader className="bg-secondary/5 border-b border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Layers className="w-5 h-5 text-secondary" />
                    <CardTitle className="text-lg font-header">Architecture Overview</CardTitle>
                  </div>
                  <CardDescription className="line-clamp-2">Authority technical stack and flow description.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {data.architecture_info?.tech_stack?.map((tech, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="bg-muted text-secondary-foreground font-semibold px-3 py-1 rounded-md text-xs uppercase tracking-wider border-none"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Separator className="bg-border/50" />
                  <p className="text-sm leading-relaxed text-muted-foreground font-medium">
                    {data.architecture_info?.description}
                  </p>
                </CardContent>
              </Card>

              {/* Directory Structure */}
              <Card className="shadow-md border-none flex flex-col min-h-[500px]">
                <CardHeader className="bg-primary/5 border-b border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <FolderTree className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header">Directory Structure</CardTitle>
                  </div>
                  <CardDescription>Monorepo organizational hierarchy.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 flex-1">
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-1">
                      {data.directory_structure?.map((node, index) => (
                        <FileTreeItem key={`${node.node_name}-${index}`} node={node} />
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </aside>

            {/* RIGHT COLUMN: Setup & Config */}
            <article className="lg:col-span-8 space-y-8">
              {/* Shell Commands */}
              <Card className="shadow-md border-none overflow-hidden">
                <CardHeader className="bg-foreground text-card border-b border-foreground/10 py-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header text-white">Initialization Commands</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/10">
                    {[
                      { label: 'Environment Setup', cmd: data.shell_commands?.command_setup },
                      { label: 'Dependency Installation', cmd: data.shell_commands?.command_install },
                      { label: 'Initial Run', cmd: data.shell_commands?.command_run }
                    ].map((item, idx) => (
                      <div key={idx} className="p-6 bg-[#2B1B17]">
                        <h6 className="text-xs font-bold text-primary/70 uppercase tracking-widest mb-3">{item.label}</h6>
                        <div className="relative group">
                          <pre className="bg-black/40 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
                            <code>{item.cmd}</code>
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Database Checklist */}
              <Card className="shadow-md border-none">
                <CardHeader className="bg-accent/5 border-b border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="w-5 h-5 text-accent" />
                    <CardTitle className="text-lg font-header">Database Checklist</CardTitle>
                  </div>
                  <CardDescription>Prisma schema and service alignment tasks.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h6 className="font-header font-bold text-sm text-secondary flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      Prisma Schema Foundation
                    </h6>
                    <ul className="space-y-3">
                      {data.database_checklist?.task_prisma?.map((task, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h6 className="font-header font-bold text-sm text-secondary flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      API Service Alignment
                    </h6>
                    <ul className="space-y-3">
                      {data.database_checklist?.task_api?.map((task, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Starter Configurations */}
              <Card className="shadow-lg border-none overflow-hidden">
                <CardHeader className="bg-primary/10 border-b border-primary/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Code2 className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header">Starter Configurations</CardTitle>
                  </div>
                  <CardDescription>Boilerplate code snippets for core services.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-muted h-12 p-1 rounded-xl mb-6">
                      <TabsTrigger value="frontend" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight">Frontend</TabsTrigger>
                      <TabsTrigger value="backend" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight">Backend</TabsTrigger>
                      <TabsTrigger value="environment" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight">Env Vars</TabsTrigger>
                      <TabsTrigger value="docker" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-xs uppercase tracking-tight">Docker</TabsTrigger>
                    </TabsList>
                    
                    <div className="relative">
                      {[
                        { id: 'frontend', content: data.boilerplate_snippets?.snippet_frontend },
                        { id: 'backend', content: data.boilerplate_snippets?.snippet_backend },
                        { id: 'environment', content: data.boilerplate_snippets?.snippet_environment },
                        { id: 'docker', content: data.boilerplate_snippets?.snippet_docker }
                      ].map((tab) => (
                        <TabsContent key={tab.id} value={tab.id} className="mt-0 ring-offset-background focus-visible:outline-none">
                          <ScrollArea className="h-[350px] w-full rounded-xl border border-border bg-[#FCF9F2]">
                            <pre className="p-6 font-mono text-xs leading-relaxed text-secondary overflow-x-auto">
                              <code>{tab.content}</code>
                            </pre>
                          </ScrollArea>
                        </TabsContent>
                      ))}
                    </div>
                  </Tabs>
                </CardContent>
              </Card>
            </article>

          </div>
        </div>
      </section>

      {/* --- FOOTER DECORATION (Optional) --- */}
      <footer className="w-full py-12 bg-muted/30">
        <div className="container mx-auto px-8 flex flex-col items-center justify-center gap-2 opacity-50">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Jacket Potato POS Systems</p>
          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          </div>
        </div>
      </footer>
    </div>
  )
}
