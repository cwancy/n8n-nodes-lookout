import type { INodeProperties } from "n8n-workflow";

import { description as adminAccess } from "./adminAccess";
import { description as billingFinance } from "./billingFinance";
import { description as carePlanningClinical } from "./carePlanningClinical";
import { description as clientsCareRecipients } from "./clientsCareRecipients";
import { description as configurationCustomFields } from "./configurationCustomFields";
import { description as fundingAgreements } from "./fundingAgreements";
import { description as platformSystem } from "./platformSystem";
import { description as schedulingServiceDelivery } from "./schedulingServiceDelivery";
import { description as workforceCompliance } from "./workforceCompliance";
import { description as workflows } from "./workflows";

export const descriptions: INodeProperties[] = [
  {
    displayName: "Resource",
    name: "resource",
    type: "options",
    noDataExpression: true,
    options: [
      {
        name: "Admin & Access",
        value: "adminAccess",
        description: "Access roles, communities, users and access control",
      },
      {
        name: "Billing & Finance",
        value: "billingFinance",
        description: "Invoices, rates, billing runs and financial transactions",
      },
      {
        name: "Care Planning & Clinical",
        value: "carePlanningClinical",
        description: "Care plans, clinical assessments and observations",
      },
      {
        name: "Client & Care Recipient",
        value: "clientsCareRecipients",
        description: "Client records, care recipients, notes and contacts",
      },
      {
        name: "Configuration & Custom Field",
        value: "configurationCustomFields",
        description: "Custom fields, award rules and account configuration",
      },
      {
        name: "Funding & Agreement",
        value: "fundingAgreements",
        description: "Funding agreements, packages and budgets",
      },
      {
        name: "Platform & System",
        value: "platformSystem",
        description:
          "System information, webhooks and platform level resources",
      },
      {
        name: "Scheduling & Service Delivery",
        value: "schedulingServiceDelivery",
        description: "Rosters, visits, events and service delivery",
      },
      {
        name: "Workflow",
        value: "workflows",
        description: "Workflow definitions, stages and transitions",
      },
      {
        name: "Workforce & Compliance",
        value: "workforceCompliance",
        description: "Workers, verifications, compliance and training records",
      },
    ],
    default: "adminAccess",
  },
  ...adminAccess,
  ...billingFinance,
  ...carePlanningClinical,
  ...clientsCareRecipients,
  ...configurationCustomFields,
  ...fundingAgreements,
  ...platformSystem,
  ...schedulingServiceDelivery,
  ...workforceCompliance,
  ...workflows,
];
