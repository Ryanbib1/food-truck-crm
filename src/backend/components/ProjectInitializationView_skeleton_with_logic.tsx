'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminDashboard, ProjectInitialization } from '@/backend/route-params';
import type { ProjectInitializationData, FileNodeType, FileTreeNode } from '@/backend/actions/ProjectInitialization';
import { getProjectInitializationData } from '@/backend/actions/ProjectInitialization';
import { toast } from 'sonner';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

// ===== 枚举映射 =====
const FILE_NODE_TYPE_LABELS: Record<FileNodeType, string> = {
  file: 'File',
  directory: 'Directory'
};

// ===== 辅助组件 =====
function FileTreeRenderer({
  nodes
}: {
  nodes?: FileTreeNode[];
}) {
  if (!nodes || nodes.length === 0) {
    return null;
  }
  return <ul data-api-unique-id='projectinitializationview-skeleton-with-logic-r2266d0e61ec1b786-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
      {nodes.map((node, index) => <li key={`${node.node_name}-${index}`} data-api-unique-id='projectinitializationview-skeleton-with-logic-r7d77344bfe26a852-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic' data-api-in-loop='1'>
          <span data-api-unique-id='projectinitializationview-skeleton-with-logic-rf09f5cc805bed3f8-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`nodes-${index}-node_name`} data-api-map-var-name='node'>
            {node.node_type === 'directory' ? '📁' : '📄'} {node.node_name}
          </span>
          {node.children && node.children.length > 0 && <FileTreeRenderer nodes={node.children} data-api-unique-id='projectinitializationview-skeleton-with-logic-r08b57ff9fd0f1a3e-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic' data-api-in-loop='1' />}
        </li>)}
    </ul>;
}
export default function ProjectInitializationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = ProjectInitialization.getParams(searchParams);

  // ===== State =====
  const [data, setData] = useState<ProjectInitializationData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('frontend');

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        setIsLoading(true);
        const result = await getProjectInitializationData({});
        if (isMounted) {
          setData(result.initialization_data);
        }
      } catch (error: any) {
        if (isMounted) {
          toast.error(error.message || 'Failed to load initialization data');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleReturnToDashboard = () => {
    AdminDashboard.navigateToDefault(router);
  };

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='projectinitializationview-skeleton-with-logic-rc41b9d49ad92b667-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
        <p data-api-unique-id='projectinitializationview-skeleton-with-logic-raaeca07e676e2252-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Loading project blueprint...</p>
      </main>;
  }
  if (!data) {
    return <main data-api-unique-id='projectinitializationview-skeleton-with-logic-rd3213b996210ec64-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
        <p data-api-unique-id='projectinitializationview-skeleton-with-logic-rd08fa1e3287fd72b-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>No project initialization data available.</p>
        <Button onClick={handleReturnToDashboard} data-api-unique-id='projectinitializationview-skeleton-with-logic-rba2694ebb5470f9b-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
          Return to Admin Dashboard
        </Button>
      </main>;
  }
  return <main data-api-unique-id='projectinitializationview-skeleton-with-logic-r2dbceaf8ec409e25-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
      <header data-api-unique-id='projectinitializationview-skeleton-with-logic-r4efe0372f7659f63-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
        <Button onClick={handleReturnToDashboard} variant="default" data-api-unique-id='projectinitializationview-skeleton-with-logic-r2672399472f3c73c-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
          Return to Admin Dashboard
        </Button>
      </header>

      <section data-api-unique-id='projectinitializationview-skeleton-with-logic-rb2ca5e7a00ad4262-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
        {/* Left Column Structure */}
        <aside data-api-unique-id='projectinitializationview-skeleton-with-logic-r69362660f4d4eacf-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
          <Card data-api-unique-id='projectinitializationview-skeleton-with-logic-r7717daeaa3f4f692-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='projectinitializationview-skeleton-with-logic-r6b3e9f8decff0b09-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='projectinitializationview-skeleton-with-logic-r9c64ab391c5d0cc7-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Architecture Overview</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='projectinitializationview-skeleton-with-logic-rf504b451a5aa9195-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <ul data-api-unique-id='projectinitializationview-skeleton-with-logic-rca363e20fe06aba5-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                {data.architecture_info?.tech_stack?.map((tech, index) => <li key={index} data-api-unique-id='projectinitializationview-skeleton-with-logic-r5d2ca6fdc3032522-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{tech}</li>)}
              </ul>
              <p data-api-unique-id='projectinitializationview-skeleton-with-logic-r17c98af0fd2345b7-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.architecture_info?.description}</p>
            </CardContent>
          </Card>

          <Card data-api-unique-id='projectinitializationview-skeleton-with-logic-rf3a02ce445c2f905-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='projectinitializationview-skeleton-with-logic-r635c8cc7aa2b4264-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='projectinitializationview-skeleton-with-logic-r248ef982e6894584-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Directory Structure</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='projectinitializationview-skeleton-with-logic-ra2f021c31bc1592f-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <FileTreeRenderer nodes={data.directory_structure} data-api-unique-id='projectinitializationview-skeleton-with-logic-rc68f82b8d1d20d5e-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic' />
            </CardContent>
          </Card>
        </aside>

        {/* Right Column Setup & Config */}
        <article data-api-unique-id='projectinitializationview-skeleton-with-logic-r1b9c5f3417ba7ef5-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
          <Card data-api-unique-id='projectinitializationview-skeleton-with-logic-rdebb115b8a76653d-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='projectinitializationview-skeleton-with-logic-ra60a05048e9cc127-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='projectinitializationview-skeleton-with-logic-r5700eafbea8f234e-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Initialization Commands</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='projectinitializationview-skeleton-with-logic-r2aeb8004a8fc80b5-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <h6 data-api-unique-id='projectinitializationview-skeleton-with-logic-re5c953937cf43024-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Environment Setup</h6>
              <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-rf0189e1462b03544-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.shell_commands?.command_setup}</pre>
              
              <h6 data-api-unique-id='projectinitializationview-skeleton-with-logic-rb9c96af087730d21-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Dependency Installation</h6>
              <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-rcf6d54304c9f9206-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.shell_commands?.command_install}</pre>
              
              <h6 data-api-unique-id='projectinitializationview-skeleton-with-logic-rd2e0b0dd171c531c-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Initial Run</h6>
              <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-r716c42bac4c0d79a-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.shell_commands?.command_run}</pre>
            </CardContent>
          </Card>

          <Card data-api-unique-id='projectinitializationview-skeleton-with-logic-r8996b22af4a2d258-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='projectinitializationview-skeleton-with-logic-rfbc183d8d0617602-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='projectinitializationview-skeleton-with-logic-ra46584f63c8dd211-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Database Checklist</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='projectinitializationview-skeleton-with-logic-r25b16bce65bd8ca9-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <h6 data-api-unique-id='projectinitializationview-skeleton-with-logic-ree9aff0dab2a1c79-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Prisma Schema Foundation Tasks</h6>
              <ul data-api-unique-id='projectinitializationview-skeleton-with-logic-rdf531121117d0f90-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                {data.database_checklist?.task_prisma?.map((task, index) => <li key={index} data-api-unique-id='projectinitializationview-skeleton-with-logic-r415bef72176fe53f-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{task}</li>)}
              </ul>

              <h6 data-api-unique-id='projectinitializationview-skeleton-with-logic-r617e4fcd3438eecc-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>API Service Alignment Tasks</h6>
              <ul data-api-unique-id='projectinitializationview-skeleton-with-logic-r1eb27d8d8f2afeb1-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                {data.database_checklist?.task_api?.map((task, index) => <li key={index} data-api-unique-id='projectinitializationview-skeleton-with-logic-rccce83a0ea2c9e00-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{task}</li>)}
              </ul>
            </CardContent>
          </Card>

          <Card data-api-unique-id='projectinitializationview-skeleton-with-logic-r5fd3e02533d93849-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='projectinitializationview-skeleton-with-logic-ra61c61284f62c2cc-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='projectinitializationview-skeleton-with-logic-rac731eb1b032f3b4-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Starter Configurations</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='projectinitializationview-skeleton-with-logic-r70e42e7f287ed5a4-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
              <Tabs value={activeTab} onValueChange={setActiveTab} data-api-unique-id='projectinitializationview-skeleton-with-logic-r5c1ef32356781ab5-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                <TabsList data-api-unique-id='projectinitializationview-skeleton-with-logic-r0502eb3e037a647f-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                  <TabsTrigger value="frontend" data-api-unique-id='projectinitializationview-skeleton-with-logic-r175d624adfa9e032-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Frontend</TabsTrigger>
                  <TabsTrigger value="backend" data-api-unique-id='projectinitializationview-skeleton-with-logic-rd7f43b8ec2ccd14e-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Backend</TabsTrigger>
                  <TabsTrigger value="environment" data-api-unique-id='projectinitializationview-skeleton-with-logic-rb5314b8048b419c5-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Environment Files</TabsTrigger>
                  <TabsTrigger value="docker" data-api-unique-id='projectinitializationview-skeleton-with-logic-r6ab207fe9af0ffd1-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>Docker Services</TabsTrigger>
                </TabsList>
                <TabsContent value="frontend" data-api-unique-id='projectinitializationview-skeleton-with-logic-r9cf534302abae9d2-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                  <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-r5ffc6b8cd67350cc-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.boilerplate_snippets?.snippet_frontend}</pre>
                </TabsContent>
                <TabsContent value="backend" data-api-unique-id='projectinitializationview-skeleton-with-logic-rce3612607555130f-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                  <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-rc0455d6097bd791b-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.boilerplate_snippets?.snippet_backend}</pre>
                </TabsContent>
                <TabsContent value="environment" data-api-unique-id='projectinitializationview-skeleton-with-logic-r56df978881579bd6-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                  <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-racf05069d96c3603-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.boilerplate_snippets?.snippet_environment}</pre>
                </TabsContent>
                <TabsContent value="docker" data-api-unique-id='projectinitializationview-skeleton-with-logic-re871dcc4d619b746-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>
                  <pre data-api-unique-id='projectinitializationview-skeleton-with-logic-ree1e1505660776d7-s3781757770' data-api-unique-page-name='src/backend/components/ProjectInitializationView_skeleton_with_logic'>{data.boilerplate_snippets?.snippet_docker}</pre>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </article>
      </section>
    </main>;
}