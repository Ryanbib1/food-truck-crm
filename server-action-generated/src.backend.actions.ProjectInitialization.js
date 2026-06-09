"use server";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// common-redirect:@/backend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/backend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").backendAuth;
  }
});

// src/backend/actions/ProjectInitialization.ts
var ProjectInitialization_exports = {};
__export(ProjectInitialization_exports, {
  getProjectInitializationData: () => getProjectInitializationData
});
module.exports = __toCommonJS(ProjectInitialization_exports);
var import_action_utils = __toESM(require_action_utils());
var getProjectInitializationData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId, role } = (0, import_action_utils.getAuthContext)();
    const initialization_data = {
      architecture_info: {
        tech_stack: ["Next.js Frontend", "FastAPI Backend", "Prisma Database"],
        description: "The Next.js frontend handles the tablet POS UI and web admin dashboard, consuming the FastAPI backend for business logic. The FastAPI backend serves as the core API layer, connecting to the MySQL database via the Prisma ORM for data persistence and integrity."
      },
      directory_structure: [
        {
          node_name: "frontend",
          node_type: "directory",
          children: [
            { node_name: "app", node_type: "directory" },
            { node_name: "components", node_type: "directory" },
            { node_name: "lib", node_type: "directory" },
            { node_name: "package.json", node_type: "file" }
          ]
        },
        {
          node_name: "backend",
          node_type: "directory",
          children: [
            {
              node_name: "app",
              node_type: "directory",
              children: [
                { node_name: "api", node_type: "directory" },
                { node_name: "core", node_type: "directory" },
                { node_name: "models", node_type: "directory" },
                { node_name: "main.py", node_type: "file" }
              ]
            },
            { node_name: "requirements.txt", node_type: "file" }
          ]
        },
        {
          node_name: "prisma",
          node_type: "directory",
          children: [
            { node_name: "schema.prisma", node_type: "file" }
          ]
        }
      ],
      shell_commands: {
        command_setup: "# Create .env files and configure local variables\ncp .env.example .env",
        command_install: "# Frontend Installation\ncd frontend && npm install\n\n# Backend Installation\ncd backend && pip install -r requirements.txt",
        command_run: "# Run Frontend\nnpm run dev\n\n# Run Backend\nuvicorn app.main:app --reload"
      },
      database_checklist: {
        task_prisma: [
          "Verify Customers, Orders, Menu Toppings, and Loyalty models in schema.prisma",
          "Run `prisma generate` to update Prisma Client",
          "Run `prisma db push` to synchronize schema with the MySQL database"
        ],
        task_api: [
          "Generate CRUD endpoints for core entities (Menus, Orders, Customers)",
          "Implement explicit database transaction blocks for order processing",
          "Validate snapshot JSON structures (e.g., pricingSnapshot) in database models"
        ]
      },
      boilerplate_snippets: {
        snippet_frontend: 'export default function AdminDashboardPage() {\n  return (\n    <div className="p-6">\n      <h1 className="text-2xl font-bold">Admin Dashboard</h1>\n    </div>\n  )\n}',
        snippet_backend: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/")\ndef read_root():\n    return {"message": "Jacket Potato API is running"}',
        snippet_environment: 'DATABASE_URL="mysql://user:password@localhost:3306/jacket_potato_db"\nJWT_SECRET="your_super_secret_key"\nNEXT_PUBLIC_API_URL="http://localhost:8000"',
        snippet_docker: 'version: "3.8"\nservices:\n  db:\n    image: mysql:8.0\n    ports:\n      - "3306:3306"\n    environment:\n      MYSQL_ROOT_PASSWORD: password\n      MYSQL_DATABASE: jacket_potato_db'
      }
    };
    return { initialization_data };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getProjectInitializationData
});
