'use server'

// ===== Enums =====
/** File Node Type: File(file) | Directory(directory) */
export type FileNodeType = 'file' | 'directory'

// ===== Data Structures =====
export interface FileTreeNode {
  node_name: string         // aggregated
  node_type: FileNodeType   // aggregated
  children?: FileTreeNode[] // aggregated
}

export interface ShellCommands {
  command_setup: string     // aggregated
  command_install: string   // aggregated
  command_run: string       // aggregated
}

export interface DatabaseChecklist {
  task_prisma: string[]     // aggregated
  task_api: string[]        // aggregated
}

export interface BoilerplateSnippets {
  snippet_frontend: string    // aggregated
  snippet_backend: string     // aggregated
  snippet_environment: string // aggregated
  snippet_docker: string      // aggregated
}

export interface ArchitectureInfo {
  tech_stack: string[]      // aggregated
  description: string       // aggregated
}

export interface ProjectInitializationData {
  architecture_info: ArchitectureInfo           // aggregated
  directory_structure: FileTreeNode[]           // aggregated
  shell_commands: ShellCommands                 // aggregated
  database_checklist: DatabaseChecklist         // aggregated
  boilerplate_snippets: BoilerplateSnippets     // aggregated
}

// ===== Input / Output =====
export interface GetProjectInitializationDataInput {}

export interface GetProjectInitializationDataOutput {
  initialization_data: ProjectInitializationData
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireAuth, requireRole, getAuthContext, tryGetAuthContext,
  withResult, hashPassword, signToken, UserRole
} from '@/backend/action_utils'

// ===== Actions =====
export const getProjectInitializationData = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetProjectInitializationDataInput): Promise<GetProjectInitializationDataOutput> => {
    // Role is validated by requireRole decorator
    const { userId, role } = getAuthContext()

    // Returning static initialization reference data as required by Phase 1 blueprint
    const initialization_data: ProjectInitializationData = {
      architecture_info: {
        tech_stack: ['Next.js Frontend', 'FastAPI Backend', 'Prisma Database'],
        description: 'The Next.js frontend handles the tablet POS UI and web admin dashboard, consuming the FastAPI backend for business logic. The FastAPI backend serves as the core API layer, connecting to the MySQL database via the Prisma ORM for data persistence and integrity.'
      },
      directory_structure: [
        {
          node_name: 'frontend',
          node_type: 'directory',
          children: [
            { node_name: 'app', node_type: 'directory' },
            { node_name: 'components', node_type: 'directory' },
            { node_name: 'lib', node_type: 'directory' },
            { node_name: 'package.json', node_type: 'file' }
          ]
        },
        {
          node_name: 'backend',
          node_type: 'directory',
          children: [
            {
              node_name: 'app', node_type: 'directory', children: [
                { node_name: 'api', node_type: 'directory' },
                { node_name: 'core', node_type: 'directory' },
                { node_name: 'models', node_type: 'directory' },
                { node_name: 'main.py', node_type: 'file' }
              ]
            },
            { node_name: 'requirements.txt', node_type: 'file' }
          ]
        },
        {
          node_name: 'prisma',
          node_type: 'directory',
          children: [
            { node_name: 'schema.prisma', node_type: 'file' }
          ]
        }
      ],
      shell_commands: {
        command_setup: '# Create .env files and configure local variables\ncp .env.example .env',
        command_install: '# Frontend Installation\ncd frontend && npm install\n\n# Backend Installation\ncd backend && pip install -r requirements.txt',
        command_run: '# Run Frontend\nnpm run dev\n\n# Run Backend\nuvicorn app.main:app --reload'
      },
      database_checklist: {
        task_prisma: [
          'Verify Customers, Orders, Menu Toppings, and Loyalty models in schema.prisma',
          'Run `prisma generate` to update Prisma Client',
          'Run `prisma db push` to synchronize schema with the MySQL database'
        ],
        task_api: [
          'Generate CRUD endpoints for core entities (Menus, Orders, Customers)',
          'Implement explicit database transaction blocks for order processing',
          'Validate snapshot JSON structures (e.g., pricingSnapshot) in database models'
        ]
      },
      boilerplate_snippets: {
        snippet_frontend: 'export default function AdminDashboardPage() {\n  return (\n    <div className="p-6">\n      <h1 className="text-2xl font-bold">Admin Dashboard</h1>\n    </div>\n  )\n}',
        snippet_backend: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/")\ndef read_root():\n    return {"message": "Jacket Potato API is running"}',
        snippet_environment: 'DATABASE_URL="mysql://user:password@localhost:3306/jacket_potato_db"\nJWT_SECRET="your_super_secret_key"\nNEXT_PUBLIC_API_URL="http://localhost:8000"',
        snippet_docker: 'version: "3.8"\nservices:\n  db:\n    image: mysql:8.0\n    ports:\n      - "3306:3306"\n    environment:\n      MYSQL_ROOT_PASSWORD: password\n      MYSQL_DATABASE: jacket_potato_db'
      }
    }

    return { initialization_data }
  })
)
