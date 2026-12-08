# n8n-nodes-lookout

[![npm version](https://img.shields.io/npm/v/n8n-nodes-lookout?logo=npm&color=CB3837)](https://www.npmjs.com/package/n8n-nodes-lookout)
[![npm downloads](https://img.shields.io/npm/dm/n8n-nodes-lookout)](https://www.npmjs.com/package/n8n-nodes-lookout)
[![npm license](https://img.shields.io/npm/l/n8n-nodes-lookout)](https://www.npmjs.com/package/n8n-nodes-lookout)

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
[Releasing](#releasing)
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

List operations page through results for you. Return All fetches every page, while Limit caps how many records are returned when Return All is off. The node sends the `page` and `per` query parameters itself, requesting up to 250 records per page, and returns the collected records in `data` alongside the `meta` pagination block of the last page it requested.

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

Select a resource, then an operation. List operations return up to Limit records, or every record when Return All is enabled, and accept any endpoint-specific filters in the Filters collection. Refer to the [Lookout API reference](https://developers.thelookoutway.com/reference) for the fields each endpoint accepts.

## Releasing

Publishing runs in GitHub Actions. Pushing a version tag starts `.github/workflows/publish.yml`, which checks that the tag matches the version in `package.json`, installs dependencies, and runs `npm run release`. That command lints, builds, and publishes to npm with provenance enabled.

npm records the provenance attestation against this repository, commit, and workflow. The publish job requests `id-token: write` so GitHub signs the attestation through its OIDC provider. Provenance requires a public repository and a public package.

One-time npm setup:

1. Publish the package once so it exists on npmjs.com. Use a granular access token stored as the `NPM_TOKEN` repository secret for this first publish.
2. In the package settings on npmjs.com, open Publish access, then Trusted Publishers, and add a GitHub Actions publisher for owner `cwancy`, repository `n8n-nodes-lookout`, and workflow `publish.yml`.
3. After the first trusted publishing run succeeds, revoke the temporary token and delete the `NPM_TOKEN` secret. The workflow falls back to OIDC when the secret is absent.

The workflow keeps the `NPM_TOKEN` path optional, so a token can still be used as a fallback. A token must be a granular access token with read and write access to this package; npm requires 2FA bypass or an automation token when the account enforces 2FA.

To publish a release:

```bash
npm run release
```

The command lints, builds, prompts for a version bump, updates `CHANGELOG.md`, commits, tags, pushes the tag, and creates a GitHub release. The tag push triggers the publish workflow. The GitHub release step needs either a `GITHUB_TOKEN` environment variable or an authenticated `gh` CLI.

Do not run `npm publish` directly. The `prepublishOnly` hook blocks direct publishing so releases go through the workflow and carry a provenance statement.

Verify a published version with:

```bash
npm audit signatures
```

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Lookout API overview](https://developers.thelookoutway.com/docs/overview)
- [Lookout API reference](https://developers.thelookoutway.com/reference)
