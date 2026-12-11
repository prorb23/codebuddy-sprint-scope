import type { ProductBlueprint, ProductModule } from '../engine/types';

export const PRODUCT_BLUEPRINTS: ProductBlueprint[] = [
  {
    id: 'ai-saas-mvp',
    shortLabel: 'AI SaaS MVP',
    title: 'Multi-Tenant AI Copilot SaaS (Next.js + FastAPI + RAG)',
    targetLaunchLabel: '6–8 Weeks to Production',
    defaultModuleIds: ['oauth-rbac', 'rag-vector', 'stripe-billing', 'cicd-e2e'],
  },
  {
    id: 'b2b-marketplace',
    shortLabel: 'B2B Marketplace',
    title: 'Multi-Vendor B2B Ordering & Escrow Portal',
    targetLaunchLabel: '8–10 Weeks to Production',
    defaultModuleIds: ['oauth-rbac', 'realtime-ws', 'stripe-billing', 'analytics-admin'],
  },
  {
    id: 'fintech-mobile',
    shortLabel: 'FinTech Mobile',
    title: 'Cross-Platform FinTech App + Compliance Ledger',
    targetLaunchLabel: '8–12 Weeks to Production',
    defaultModuleIds: ['oauth-rbac', 'react-native-app', 'stripe-billing', 'cicd-e2e'],
  },
];

export const PRODUCT_MODULES: ProductModule[] = [
  {
    id: 'oauth-rbac',
    name: 'SSO / OAuth2 + Multi-Tenant RBAC',
    layer: 'Auth & Security',
    storyPoints: 13,
    techStack: 'Clerk / Auth0 + PostgreSQL RLS',
    deliverable: 'Org workspaces, role guards, and audit logs',
  },
  {
    id: 'rag-vector',
    name: 'AI RAG Pipeline & Streaming Copilot',
    layer: 'AI / ML',
    storyPoints: 21,
    techStack: 'LangGraph + pgvector + SSE Streaming',
    deliverable: 'Document ingestion, hybrid search, and citation UI',
  },
  {
    id: 'stripe-billing',
    name: 'Usage Metering & Stripe / Razorpay Billing',
    layer: 'Payments',
    storyPoints: 13,
    techStack: 'Stripe Webhooks + Idempotent Ledger',
    deliverable: 'Subscriptions, metered seats, and GST/VAT invoices',
  },
  {
    id: 'realtime-ws',
    name: 'Real-Time WebSockets & Notification Bus',
    layer: 'Core API & DB',
    storyPoints: 13,
    techStack: 'Redis Pub/Sub + WebSockets',
    deliverable: 'Live order/bid sync and email/WhatsApp alerts',
  },
  {
    id: 'react-native-app',
    name: 'iOS & Android Mobile App (React Native)',
    layer: 'Frontend / Mobile',
    storyPoints: 24,
    techStack: 'Expo + TypeScript + Biometric Auth',
    deliverable: 'Store-ready mobile builds with offline queue',
  },
  {
    id: 'analytics-admin',
    name: 'Executive Analytics & Admin Ops Console',
    layer: 'Frontend / Mobile',
    storyPoints: 13,
    techStack: 'React + TypeScript + Recharts/SVG',
    deliverable: 'Cohort retention, GMV, and dispute workflows',
  },
  {
    id: 'cicd-e2e',
    name: 'Docker CI/CD + Vitest / Playwright Suite',
    layer: 'DevOps & QA',
    storyPoints: 8,
    techStack: 'GitHub Actions + AWS ECS / Vercel',
    deliverable: 'Zero-downtime deploys & automated regression gate',
  },
];
