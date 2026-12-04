# n8n-nodes-lookout

This is an n8n community node for the Lookout care management API. It exposes the REST operations documented at [developers.thelookoutway.com](https://developers.thelookoutway.com/docs/overview) as n8n operations.

All logos, trademarks and marketing material relating to Lookout belong solely to The Lookout Way.

> [!WARNING]
> Some features may lack functionality before the release of version 1.0.0. Please be mindful that there may be breaking changes between now and version 1.0.0. Various enum fields may have inconsistencies or errors when compared to Lookout docs. Please create an issue if you spot anything.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

Operations are grouped by the same categories used in the Lookout API reference. The resource list contains:

- Admin & Access: access roles, communities, community roles, staffers
- Billing & Finance: billing runs, budgets, invoices, purchase orders, rates and supplier invoices
- Care Planning & Clinical: care plans, assessments, observations and clinical records
- Client & Care Recipient: clients, care recipients, notes, contacts and related records
- Configuration & Custom Field: custom fields, award rules and account configuration
- Funding & Agreement: funding agreements, packages and budgets
- Platform & System: system information, webhooks and platform resources
- Scheduling & Service Delivery: rosters, visits, events and service delivery
- Workflow: workflow definitions, stages and transitions
- Workforce & Compliance: workers, verifications, compliance and training records

Each operation maps to one endpoint. List operations expose the endpoint filters in a Filters collection. Filters that use Lookout's operators (`eq`, `ne`, `gt`, `gte`, `lt`, `lte`) take a JSON object, for example `{"gte":"2024-01-01"}`, which is sent as `created_at[gte]=2024-01-01`. Array filters take a JSON array, for example `[1,2]`, which is sent as repeated `ids[]` parameters.

Create and update operations send required fields as individual parameters and remaining fields in an Additional Fields or Update Fields collection. Request bodies are wrapped in the `data` object that the Lookout API expects.

## Credentials

Create a platform API key in Lookout under Settings > Manage API keys > New Platform API Auth. The user creating the key needs the Technical role. The credential requires:

- Base URL: shown in the API Details panel, in the form `https://api.thelookoutapp.com/api/<company_id>/`
- API Identifier: the identifier of the API key
- API Secret: the secret of the API key

The node sends `Authorization: Bearer <identifier>:<secret>` on every request. The credential test calls `GET /me` on the base URL, which returns the API key details for any valid key.

## Compatibility

Requires n8n with community node support and `n8nNodesApiVersion` 1.

## Usage

Select a resource, then an operation. List operations accept pagination filters (`page`, `per`) and any endpoint-specific filters. Refer to the [Lookout API reference](https://developers.thelookoutway.com/reference) for the fields each endpoint accepts.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Lookout API overview](https://developers.thelookoutway.com/docs/overview)
- [Lookout API reference](https://developers.thelookoutway.com/reference)
