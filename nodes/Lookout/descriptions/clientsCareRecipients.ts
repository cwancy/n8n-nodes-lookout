import type { INodeProperties } from "n8n-workflow";

const resource = "clientsCareRecipients";

export const description: INodeProperties[] = [
  {
    displayName: "Operation",
    name: "operation",
    type: "options",
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: [resource],
      },
    },
    options: [
      {
        name: "Add The Client To A Cohort",
        value: "createclientcohort",
        action: "Add the client to a cohort",
      },
      {
        name: "Archive Client",
        value: "archiveclient",
        action: "Archive client",
      },
      {
        name: "Archive Cohort",
        value: "archivecohort",
        action: "Archive cohort",
      },
      {
        name: "Close Finance Account For A Client",
        value: "closefinanceaccount",
        action: "Close finance account for a client",
      },
      {
        name: "Create A Finance Transaction For A Finance Account",
        value: "createfinancetransaction",
        action: "Create a finance transaction for a finance account",
      },
      {
        name: "Create A Focal Assessment",
        value: "createfocalassessment",
        action: "Create a focal assessment",
      },
      {
        name: "Create A Funding Scheme For A Client",
        value: "createclientfundingscheme",
        action: "Create a funding scheme for a client",
      },
      {
        name: "Create A Help Plan (Care Plan) Risk",
        value: "createhelpplanrisk",
        action: "Create a help plan care plan risk",
      },
      {
        name: "Create Care Plan Custom Event For A Client",
        value: "createclientcareplancustomevent",
        action: "Create care plan custom event for a client",
      },
      {
        name: "Create Client",
        value: "createclient",
        action: "Create client",
      },
      {
        name: "Create Client Leave",
        value: "createclientleave",
        action: "Create client leave",
      },
      {
        name: "Create Client Note",
        value: "createnote",
        action: "Create client note",
      },
      {
        name: "Create Client Time Tracking Log",
        value: "createclienttimetrackinglog",
        action: "Create client time tracking log",
      },
      {
        name: "Create Cohort",
        value: "createcohort",
        action: "Create cohort",
      },
      {
        name: "Create External Activity Item",
        value: "createexternalactivityitem",
        action: "Create external activity item",
      },
      {
        name: "Create Funder For A Client",
        value: "createclientfunder",
        action: "Create funder for a client",
      },
      {
        name: "Create Help Plan (Care Plan)",
        value: "createhelpplan",
        action: "Create help plan care plan",
      },
      {
        name: "Create Help Plan (Care Plan) Entries",
        value: "createhelpplanentries",
        action: "Create help plan care plan entries",
      },
      {
        name: "Create Incompatibility For A Client",
        value: "createclientincompatibility",
        action: "Create incompatibility for a client",
      },
      {
        name: "Create Note Comment",
        value: "createnotecomment",
        action: "Create note comment",
      },
      {
        name: "Create Note For A Client",
        value: "createclientnote",
        action: "Create note for a client",
      },
      {
        name: "Create Observation",
        value: "createobservation",
        action: "Create observation",
      },
      {
        name: "Create Or Update A Role For A Client",
        value: "createorupdateclientroles",
        action: "Create or update a role for a client",
      },
      {
        name: "Create Survey",
        value: "createsurvey",
        action: "Create survey",
      },
      {
        name: "Create Survey Question",
        value: "createsurveyquestion",
        action: "Create survey question",
      },
      {
        name: "Create Ticket For A Client Note",
        value: "createnoteticket",
        action: "Create ticket for a client note",
      },
      {
        name: "Delete A Client Note",
        value: "deletenote",
        action: "Delete a client note",
      },
      {
        name: "Delete A Help Plan (Care Plan) Risk",
        value: "deletehelpplanrisk",
        action: "Delete a help plan care plan risk",
      },
      {
        name: "Delete Client Leave",
        value: "deleteclientleave",
        action: "Delete client leave",
      },
      {
        name: "Delete Client Time Tracking Log",
        value: "deleteclienttimetrackinglog",
        action: "Delete client time tracking log",
      },
      {
        name: "Delete Help Plan (Care Plan) Entry",
        value: "deletehelpplanentry",
        action: "Delete help plan care plan entry",
      },
      {
        name: "Delete Incompatibility From A Client",
        value: "deleteclientincompatibility",
        action: "Delete incompatibility from a client",
      },
      {
        name: "Delete Role From A Client",
        value: "deleteclientroles",
        action: "Delete role from a client",
      },
      {
        name: "Get Help Plan (Care Plan)",
        value: "gethelpplan",
        action: "Get help plan care plan",
      },
      {
        name: "List A Client's Care Team",
        value: "getclientcareteam",
        action: "List a clients care team",
      },
      {
        name: "List All Activity Feed Items",
        value: "getactivityfeeditems",
        action: "List all activity feed items",
      },
      {
        name: "List All Care Plan Custom Events For A Client",
        value: "getclientcareplancustomevents",
        action: "List all care plan custom events for a client",
      },
      {
        name: "List All Client Agreement Requests",
        value: "getclientagreementrequests",
        action: "List all client agreement requests",
      },
      {
        name: "List All Client Leave",
        value: "getclientleaves",
        action: "List all client leave",
      },
      {
        name: "List All Client Notes",
        value: "getnotes",
        action: "List all client notes",
      },
      {
        name: "List All Client Time Tracking Logs",
        value: "getclienttimetrackinglogs",
        action: "List all client time tracking logs",
      },
      {
        name: "List All Clients",
        value: "getclients",
        action: "List all clients",
      },
      {
        name: "List All Cohorts",
        value: "getcohorts",
        action: "List all cohorts",
      },
      {
        name: "List All External Activity Feed Items",
        value: "getexternalactivityitems",
        action: "List all external activity feed items",
      },
      {
        name: "List All Finance Accounts For The Client",
        value: "getfinanceaccounts",
        action: "List all finance accounts for the client",
      },
      {
        name: "List All Focal Assessments For A Client",
        value: "getfocalassessments",
        action: "List all focal assessments for a client",
      },
      {
        name: "List All Funding Schemes For A Client",
        value: "getclientfundingschemes",
        action: "List all funding schemes for a client",
      },
      {
        name: "List All Help Plan (Care Plan) Entries",
        value: "gethelpplanentries",
        action: "List all help plan care plan entries",
      },
      {
        name: "List All Help Plan (Care Plan) Risks",
        value: "gethelpplanrisks",
        action: "List all help plan care plan risks",
      },
      {
        name: "List All Incompatibilities From A Client",
        value: "getclientincompatibilities",
        action: "List all incompatibilities from a client",
      },
      {
        name: "List All Invoices For A Client",
        value: "getclientinvoices",
        action: "List all invoices for a client",
      },
      {
        name: "List All Notes From A Client",
        value: "getclientnotes",
        action: "List all notes from a client",
      },
      {
        name: "List All Observations",
        value: "getobservations",
        action: "List all observations",
      },
      {
        name: "List All SAH Funding Sources For A Client",
        value: "getclientsahfundingsources",
        action: "List all SAH funding sources for a client",
      },
      {
        name: "List All Surveys",
        value: "getsurveys",
        action: "List all surveys",
      },
      {
        name: "List All Tracked Expenses For A Client",
        value: "getclienttrackedexpenses",
        action: "List all tracked expenses for a client",
      },
      {
        name: "List All Transactions For The Finance Account",
        value: "getfinancetransactions",
        action: "List all transactions for the finance account",
      },
      {
        name: "List All Workers From A Client",
        value: "getclientworkers",
        action: "List all workers from a client",
      },
      {
        name: "List Balance Projections For A Client",
        value: "getclientbalances",
        action: "List balance projections for a client",
      },
      {
        name: "Open Finance Account For A Client",
        value: "openfinanceaccount",
        action: "Open finance account for a client",
      },
      {
        name: "Pin Client Note",
        value: "pinnote",
        action: "Pin client note",
      },
      {
        name: "Remove The Client From A Cohort",
        value: "deleteclientcohort",
        action: "Remove the client from a cohort",
      },
      {
        name: "Reopen Finance Account For A Client",
        value: "reopenfinanceaccount",
        action: "Reopen finance account for a client",
      },
      {
        name: "Retrieve A Funding Scheme For A Client",
        value: "getclientfundingscheme",
        action: "Retrieve a funding scheme for a client",
      },
      {
        name: "Retrieve An Activity Feed Item",
        value: "getactivityfeeditem",
        action: "Retrieve an activity feed item",
      },
      {
        name: "Retrieve An External Activity Item",
        value: "getexternalactivityitem",
        action: "Retrieve an external activity item",
      },
      {
        name: "Retrieve Client",
        value: "getclient",
        action: "Retrieve client",
      },
      {
        name: "Retrieve Client Note",
        value: "getnote",
        action: "Retrieve client note",
      },
      {
        name: "Retrieve Client Time Tracking Log",
        value: "getclienttimetrackinglog",
        action: "Retrieve client time tracking log",
      },
      {
        name: "Retrieve Cohort",
        value: "getcohort",
        action: "Retrieve cohort",
      },
      {
        name: "Retrieve Focal Assessment",
        value: "getfocalassessment",
        action: "Retrieve focal assessment",
      },
      {
        name: "Retrieve Referral",
        value: "getreferral",
        action: "Retrieve referral",
      },
      {
        name: "Retrieve Referral Invitation",
        value: "getreferralinvitation",
        action: "Retrieve referral invitation",
      },
      {
        name: "Retrieve Survey",
        value: "getsurvey",
        action: "Retrieve survey",
      },
      {
        name: "Show A Care Plan Custom Event",
        value: "getclientcareplancustomevent",
        action: "Show a care plan custom event",
      },
      {
        name: "Unarchive Client",
        value: "unarchiveclient",
        action: "Unarchive client",
      },
      {
        name: "Unarchive Cohort",
        value: "unarchivecohort",
        action: "Unarchive cohort",
      },
      {
        name: "Unpin Client Note",
        value: "unpinnote",
        action: "Unpin client note",
      },
      {
        name: "Update A Client's Funding Scheme",
        value: "updateclientfundingscheme",
        action: "Update a clients funding scheme",
      },
      {
        name: "Update A Focal Assessment",
        value: "updatefocalassessment",
        action: "Update a focal assessment",
      },
      {
        name: "Update A Help Plan (Care Plan) Risk",
        value: "updatehelpplanrisk",
        action: "Update a help plan care plan risk",
      },
      {
        name: "Update Client",
        value: "updateclient",
        action: "Update client",
      },
      {
        name: "Update Client Leave",
        value: "updateclientleave",
        action: "Update client leave",
      },
      {
        name: "Update Client Note",
        value: "updatenote",
        action: "Update client note",
      },
      {
        name: "Update Client Time Tracking Log",
        value: "updateclienttimetrackinglog",
        action: "Update client time tracking log",
      },
      {
        name: "Update Cohort",
        value: "updatecohort",
        action: "Update cohort",
      },
      {
        name: "Update Funder For A Client",
        value: "updateclientfunder",
        action: "Update funder for a client",
      },
      {
        name: "Update Help Plan (Care Plan) Entry",
        value: "updatehelpplanentry",
        action: "Update help plan care plan entry",
      },
    ],
    default: "createclientcohort",
  },

  {
    displayName: "Client ID",
    name: "archiveclient_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveclient"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveclient_b_archived_at",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveclient"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Archive Reason ID",
    name: "archiveclient_b_archive_reason_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveclient"],
      },
    },
    description: "Archive reason ID to associate to this visit",
  },

  {
    displayName: "Additional Fields",
    name: "fields_138",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveclient"],
      },
    },
    options: [
      {
        displayName: "Archive Reason",
        name: "archiveclient_b_archive_reason",
        type: "options",
        default: "cannot_afford_service",
        options: [
          {
            name: "Cannot Afford Service",
            value: "cannot_afford_service",
          },
          {
            name: "Deceased",
            value: "deceased",
          },
          {
            name: "Family Taking Over Care",
            value: "family_taking_over_care",
          },
          {
            name: "Health Improved",
            value: "health_improved",
          },
          {
            name: "Lost Lead Chose Competitor",
            value: "lost_lead_chose_competitor",
          },
          {
            name: "Lost Lead Financial",
            value: "lost_lead_financial",
          },
          {
            name: "Lost Lead Remaining With Existing Provider",
            value: "lost_lead_remaining_with_existing_provider",
          },
          {
            name: "No Helpers Found",
            value: "no_helpers_found",
          },
          {
            name: "On Hold",
            value: "on_hold",
          },
          {
            name: "Residential Aged Care",
            value: "residential_aged_care",
          },
          {
            name: "Switched To Competitor",
            value: "switched_to_competitor",
          },
          {
            name: "Switching To Home Care Package",
            value: "switching_to_home_care_package",
          },
          {
            name: "Uncontactable",
            value: "uncontactable",
          },
        ],
        description: "Use archive_reason_id",
      },
    ],
  },

  {
    displayName: "Cohort ID",
    name: "archivecohort_p_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecohort"],
      },
    },
    description: "The cohort ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivecohort_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecohort"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Client ID",
    name: "closefinanceaccount_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["closefinanceaccount"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Profile ID",
    name: "createclient_b_profile_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclient"],
      },
    },
    description:
      "Profile ID to associate to this client. It's the profile who will receive the services. In Lookout UI, it's displayed as a Member.",
  },

  {
    displayName: "Community IDs",
    name: "createclient_b_community_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclient"],
      },
    },
    description: "Community IDs to associate to this client",
  },

  {
    displayName: "Additional Fields",
    name: "fields_134",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclient"],
      },
    },
    options: [
      {
        displayName: "Auth Rep",
        name: "createclient_b_auth_rep",
        type: "json",
        default: "{}",
        description:
          "Use auth_reps. Reads and writes the client's first authorised representative, by the order they were added. Cannot be sent alongside a populated auth_reps.",
      },
      {
        displayName: "Auth Reps",
        name: "createclient_b_auth_reps",
        type: "json",
        default: "[]",
        description:
          "List of authorised representatives to associate to this client. Sending a profile already recorded as a representative updates that representative rather than adding another.",
      },
      {
        displayName: "Billing Recipients",
        name: "createclient_b_billing_recipients",
        type: "json",
        default: "[]",
        description: "List of billing recipients to associate to this client",
      },
      {
        displayName: "Care Management Price Cents",
        name: "createclient_b_care_management_price_cents",
        type: "number",
        default: 0,
        description:
          "(Optional) If not provided, it uses the default care management price cents",
      },
      {
        displayName: "Chsp Service IDs",
        name: "createclient_b_chsp_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the chsp Service IDs",
      },
      {
        displayName: "Commenced On",
        name: "createclient_b_commenced_on",
        type: "dateTime",
        default: "",
        description:
          "The date the client will start receiving services. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Community ID",
        name: "createclient_b_community_id",
        type: "number",
        default: 0,
        description: "Use community_ids",
      },
      {
        displayName: "Custom Attributes",
        name: "createclient_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this client",
      },
      {
        displayName: "Emergency Contact",
        name: "createclient_b_emergency_contact",
        type: "json",
        default: "{}",
        description:
          "Use emergency_contacts. Reads and writes the client's first emergency contact, by the order they were added. Cannot be sent alongside a populated emergency_contacts.",
      },
      {
        displayName: "Emergency Contacts",
        name: "createclient_b_emergency_contacts",
        type: "json",
        default: "[]",
        description:
          "List of emergency contacts to associate to this client. Sending a profile already recorded as an emergency contact updates that contact rather than adding another.",
      },
      {
        displayName: "Funder",
        name: "createclient_b_funder",
        type: "json",
        default: "{}",
        description:
          "The client's funder. funding_scheme can be left out when the client already has a funding scheme. For a client without one, send funding_scheme.scheme_type with the funder.",
      },
      {
        displayName: "Hcp Package Levels",
        name: "createclient_b_hcp_package_levels",
        type: "json",
        default: "[]",
        description:
          "Required if the client's funding scheme is HCP. Each entry must not overlap its dates (e.g. level 1 effective date to expiry date cannot overlap with level 2 effective date to expiry date).",
      },
      {
        displayName: "Matching Preference IDs",
        name: "createclient_b_matching_preference_ids",
        type: "json",
        default: "[]",
        description: "The matching preference IDs to associate to this client",
      },
      {
        displayName: "Next Review On",
        name: "createclient_b_next_review_on",
        type: "dateTime",
        default: "",
        description:
          "The date the client's care plan should be reviewed. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Package Management Price Cents",
        name: "createclient_b_package_management_price_cents",
        type: "number",
        default: 0,
        description:
          "If not provided, it uses the default package management price cents. If the client does not get charged package management fee, then send this field as null.",
      },
      {
        displayName: "Payment Frequency",
        name: "createclient_b_payment_frequency",
        type: "options",
        default: "annual",
        options: [
          {
            name: "Annual",
            value: "annual",
          },
          {
            name: "Daily",
            value: "daily",
          },
          {
            name: "Not Applicable",
            value: "not_applicable",
          },
          {
            name: "Twelve Weekly",
            value: "twelve_weekly",
          },
          {
            name: "Weekly",
            value: "weekly",
          },
        ],
        description:
          "(Optional) If not provided, it uses the default package management price cents",
      },
      {
        displayName: "Plan ID",
        name: "createclient_b_plan_id",
        type: "number",
        default: 0,
        description: "The plan ID to associate to this client",
      },
      {
        displayName: "Primary Contact",
        name: "createclient_b_primary_contact",
        type: "boolean",
        default: false,
        description:
          "Whether when set to true, will designate the client as their own primary contact, default is false. There can only be one primary contact set.",
      },
      {
        displayName: "Requisite IDs",
        name: "createclient_b_requisite_ids",
        type: "json",
        default: "[]",
        description: "Sets the requisite IDs",
      },
      {
        displayName: "Service IDs",
        name: "createclient_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Sharers",
        name: "createclient_b_sharers",
        type: "json",
        default: "[]",
        description: "List of sharers to associate to this client",
      },
      {
        displayName: "Signed Up On",
        name: "createclient_b_signed_up_on",
        type: "dateTime",
        default: "",
        description: "The date the client signed up. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Supplement And Fees",
        name: "createclient_b_supplement_and_fees",
        type: "json",
        default: "[]",
        description:
          "Supplement and fees are important for HCP clients. Right now it accepts ITFs only and will soon be extended to accept all types of supplement and fees provided by HCP. Entries for the same supplement or fee should not overlap dates with each other.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclientcareplancustomevent_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcareplancustomevent"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createclientcareplancustomevent_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcareplancustomevent"],
      },
    },
    description: "Human-readable display name for the custom event",
  },

  {
    displayName: "Prompt Summary",
    name: "createclientcareplancustomevent_b_prompt_summary",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcareplancustomevent"],
      },
    },
    description: "Summary text sent to LLM for care plan generation",
  },

  {
    displayName: "Additional Fields",
    name: "fields_180",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcareplancustomevent"],
      },
    },
    options: [
      {
        displayName: "Creator ID",
        name: "createclientcareplancustomevent_b_creator_id",
        type: "number",
        default: 0,
        description:
          "Profile ID to attribute as the event creator. Defaults to the authenticated profile.",
      },
      {
        displayName: "External ID",
        name: "createclientcareplancustomevent_b_external_id",
        type: "string",
        default: "",
        description: "Optional external identifier for idempotency",
      },
      {
        displayName: "Link",
        name: "createclientcareplancustomevent_b_link",
        type: "string",
        default: "",
        description:
          "Optional URL for UI redirect. Must include protocol (http:// or https://).",
      },
      {
        displayName: "Occurred At",
        name: "createclientcareplancustomevent_b_occurred_at",
        type: "dateTime",
        default: "",
        description:
          "When the custom event occurred. Defaults to current time if not provided.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclientcohort_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcohort"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Cohort ID",
    name: "createclientcohort_b_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcohort"],
      },
    },
    description: "The cohort",
  },

  {
    displayName: "Client ID",
    name: "createclientfunder_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfunder"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Profile ID",
    name: "createclientfunder_b_profile_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfunder"],
      },
    },
    description: "Profile ID to associate with this client as their funder",
  },

  {
    displayName: "Funding Scheme",
    name: "createclientfunder_b_funding_scheme",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfunder"],
      },
    },
    description: "Sets the funding Scheme",
  },

  {
    displayName: "Client ID",
    name: "createclientfundingscheme_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfundingscheme"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Scheme Type",
    name: "createclientfundingscheme_b_scheme_type",
    type: "options",
    required: true,
    default: "brokerage_chsp",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfundingscheme"],
      },
    },
    options: [
      {
        name: "Brokerage Chsp",
        value: "brokerage_chsp",
      },
      {
        name: "Brokerage Hcp",
        value: "brokerage_hcp",
      },
      {
        name: "Chsp",
        value: "chsp",
      },
      {
        name: "Custom",
        value: "custom",
      },
      {
        name: "Cvs",
        value: "cvs",
      },
      {
        name: "Dva",
        value: "dva",
      },
      {
        name: "Hcp",
        value: "hcp",
      },
      {
        name: "NDIS",
        value: "ndis",
      },
      {
        name: "Private Funding",
        value: "private_funding",
      },
      {
        name: "Sah",
        value: "sah",
      },
      {
        name: "Vhc",
        value: "vhc",
      },
    ],
    description:
      "The type of funding scheme for this funder. The 'custom' funding scheme_type is only enabled for organisations that have opted in. Fields tagged with a scheme type, such as [SAH], apply only to that scheme type. A field tagged [required] must be present when scheme_type matches its tag. The brokerage_hcp scheme type is the Brokerage (SAH) scheme; the name is kept for API compatibility.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_152",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientfundingscheme"],
      },
    },
    options: [
      {
        displayName: "Brokerage Hcp Approved Level",
        name: "createclientfundingscheme_b_brokerage_hcp_approved_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[Brokerage HCP] [optional] Deprecated: use brokerage_sah_approved_level instead",
      },
      {
        displayName: "Brokerage Hcp Assigned Level",
        name: "createclientfundingscheme_b_brokerage_hcp_assigned_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[Brokerage HCP] [optional] Deprecated: use brokerage_sah_assigned_level instead",
      },
      {
        displayName: "Brokerage Sah Approved Level",
        name: "createclientfundingscheme_b_brokerage_sah_approved_level",
        type: "options",
        default: "sah_classification_1",
        options: [
          {
            name: "Sah Classification 1",
            value: "sah_classification_1",
          },
          {
            name: "Sah Classification 2",
            value: "sah_classification_2",
          },
          {
            name: "Sah Classification 3",
            value: "sah_classification_3",
          },
          {
            name: "Sah Classification 4",
            value: "sah_classification_4",
          },
          {
            name: "Sah Classification 5",
            value: "sah_classification_5",
          },
          {
            name: "Sah Classification 6",
            value: "sah_classification_6",
          },
          {
            name: "Sah Classification 7",
            value: "sah_classification_7",
          },
          {
            name: "Sah Classification 8",
            value: "sah_classification_8",
          },
          {
            name: "Transitioned Hcp Level 1",
            value: "transitioned_hcp_level_1",
          },
          {
            name: "Transitioned Hcp Level 2",
            value: "transitioned_hcp_level_2",
          },
          {
            name: "Transitioned Hcp Level 3",
            value: "transitioned_hcp_level_3",
          },
          {
            name: "Transitioned Hcp Level 4",
            value: "transitioned_hcp_level_4",
          },
        ],
        description: "[Brokerage HCP] [optional]",
      },
      {
        displayName: "Brokerage Sah Assigned Level",
        name: "createclientfundingscheme_b_brokerage_sah_assigned_level",
        type: "options",
        default: "sah_classification_1",
        options: [
          {
            name: "Sah Classification 1",
            value: "sah_classification_1",
          },
          {
            name: "Sah Classification 2",
            value: "sah_classification_2",
          },
          {
            name: "Sah Classification 3",
            value: "sah_classification_3",
          },
          {
            name: "Sah Classification 4",
            value: "sah_classification_4",
          },
          {
            name: "Sah Classification 5",
            value: "sah_classification_5",
          },
          {
            name: "Sah Classification 6",
            value: "sah_classification_6",
          },
          {
            name: "Sah Classification 7",
            value: "sah_classification_7",
          },
          {
            name: "Sah Classification 8",
            value: "sah_classification_8",
          },
          {
            name: "Transitioned Hcp Level 1",
            value: "transitioned_hcp_level_1",
          },
          {
            name: "Transitioned Hcp Level 2",
            value: "transitioned_hcp_level_2",
          },
          {
            name: "Transitioned Hcp Level 3",
            value: "transitioned_hcp_level_3",
          },
          {
            name: "Transitioned Hcp Level 4",
            value: "transitioned_hcp_level_4",
          },
        ],
        description: "[Brokerage HCP] [optional]",
      },
      {
        displayName: "Chsp Aboriginal Or Torres Strait Islander Origin Code",
        name: "createclientfundingscheme_b_chsp_aboriginal_or_torres_strait_islander_origin_code",
        type: "options",
        default: "ABORIGINAL",
        options: [
          {
            name: "Aboriginal",
            value: "ABORIGINAL",
          },
          {
            name: "Both",
            value: "BOTH",
          },
          {
            name: "No",
            value: "NO",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Torres Strait Islander",
            value: "TSI",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Ac Number",
        name: "createclientfundingscheme_b_chsp_ac_number",
        type: "string",
        default: "",
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Accommodation Type Code",
        name: "createclientfundingscheme_b_chsp_accommodation_type_code",
        type: "options",
        default: "BOARDING",
        options: [
          {
            name: "Boarding",
            value: "BOARDING",
          },
          {
            name: "Client Owned",
            value: "CLIENTOWNED",
          },
          {
            name: "Community",
            value: "COMMUNITY",
          },
          {
            name: "Institution",
            value: "INSTITUTION",
          },
          {
            name: "Living Unit",
            value: "LIVINGUNIT",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Other",
            value: "OTHER",
          },
          {
            name: "Private Rental",
            value: "PRIVATERENTAL",
          },
          {
            name: "Public Rental",
            value: "PUBLICRENTAL",
          },
          {
            name: "Public Shelter",
            value: "PUBLICSHELTER",
          },
          {
            name: "Supported",
            value: "SUPPORTED",
          },
          {
            name: "Transition",
            value: "TRANSITION",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Client ID",
        name: "createclientfundingscheme_b_chsp_client_id",
        type: "string",
        default: "",
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Consent To Provide Details",
        name: "createclientfundingscheme_b_chsp_consent_to_provide_details",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Consented For Future Contacts",
        name: "createclientfundingscheme_b_chsp_consented_for_future_contacts",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Country Of Birth Code",
        name: "createclientfundingscheme_b_chsp_country_of_birth_code",
        type: "string",
        default: "0000",
        description: "[CHSP] [required] Four-digit CHSP country of birth code",
      },
      {
        displayName: "Chsp Disabilities",
        name: "createclientfundingscheme_b_chsp_disabilities",
        type: "json",
        default: "[]",
        description: "[CHSP] required if chsp_has_disabilities is true",
      },
      {
        displayName: "Chsp Dva Card Status Code",
        name: "createclientfundingscheme_b_chsp_dva_card_status_code",
        type: "options",
        default: "GOLD",
        options: [
          {
            name: "Gold",
            value: "GOLD",
          },
          {
            name: "No DVA Card",
            value: "NODVA",
          },
          {
            name: "Orange",
            value: "ORANGE",
          },
          {
            name: "White",
            value: "WHITE",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Family Name",
        name: "createclientfundingscheme_b_chsp_family_name",
        type: "string",
        default: "",
        description:
          "[CHSP] required if chsp_consent_to_provide_details is true",
      },
      {
        displayName: "Chsp Gender Code",
        name: "createclientfundingscheme_b_chsp_gender_code",
        type: "options",
        default: "FEMALE",
        options: [
          {
            name: "Female",
            value: "FEMALE",
          },
          {
            name: "Male",
            value: "MALE",
          },
          {
            name: "Non-Binary",
            value: "NONBINARY",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Other",
            value: "OTHER",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Given Name",
        name: "createclientfundingscheme_b_chsp_given_name",
        type: "string",
        default: "",
        description:
          "[CHSP] required if chsp_consent_to_provide_details is true",
      },
      {
        displayName: "Chsp Has Carer",
        name: "createclientfundingscheme_b_chsp_has_carer",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Has Disabilities",
        name: "createclientfundingscheme_b_chsp_has_disabilities",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Household Composition Code",
        name: "createclientfundingscheme_b_chsp_household_composition_code",
        type: "options",
        default: "COUPLE",
        options: [
          {
            name: "Couple",
            value: "COUPLE",
          },
          {
            name: "Family",
            value: "FAMILY",
          },
          {
            name: "Group",
            value: "GROUP",
          },
          {
            name: "Group 2",
            value: "GROUP2",
          },
          {
            name: "Homeless",
            value: "HOMELESS",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Single",
            value: "SINGLE",
          },
          {
            name: "Sole Parent",
            value: "SOLEPARENT",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Is Birth Date An Estimate",
        name: "createclientfundingscheme_b_chsp_is_birth_date_an_estimate",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Is Using Pseudonym",
        name: "createclientfundingscheme_b_chsp_is_using_pseudonym",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Language Spoken At Home Code",
        name: "createclientfundingscheme_b_chsp_language_spoken_at_home_code",
        type: "string",
        default: "0002",
        description: "[CHSP] [required] Four-digit CHSP language spoken at home code",
      },
      {
        displayName: "Custom Attributes",
        name: "createclientfundingscheme_b_custom_attributes",
        type: "json",
        default: "[]",
        description: "List of custom attribute values to associate",
      },
      {
        displayName: "Custom Funding Scheme Type ID",
        name: "createclientfundingscheme_b_custom_funding_scheme_type_id",
        type: "number",
        default: 0,
        description: "[Custom] [required]",
      },
      {
        displayName: "Dva Client File Number",
        name: "createclientfundingscheme_b_dva_client_file_number",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Family Name",
        name: "createclientfundingscheme_b_dva_family_name",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Gender",
        name: "createclientfundingscheme_b_dva_gender",
        type: "options",
        default: "female",
        options: [
          {
            name: "Female",
            value: "female",
          },
          {
            name: "Indeterminate",
            value: "indeterminate",
          },
          {
            name: "Male",
            value: "male",
          },
          {
            name: "Unknown",
            value: "unknown",
          },
        ],
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Given Name",
        name: "createclientfundingscheme_b_dva_given_name",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva White Card Condition",
        name: "createclientfundingscheme_b_dva_white_card_condition",
        type: "string",
        default: "",
        description: "[DVA] required if dva_white_card_holder is true",
      },
      {
        displayName: "Dva White Card Holder",
        name: "createclientfundingscheme_b_dva_white_card_holder",
        type: "boolean",
        default: false,
        description: "Whether [DVA] [optional]",
      },
      {
        displayName: "Funder ID",
        name: "createclientfundingscheme_b_funder_id",
        type: "number",
        default: 0,
        description:
          "Profile ID of who pays for this client. Leave it empty for the funder of the company's funding scheme to pay.",
      },
      {
        displayName: "Hcp Ac Number",
        name: "createclientfundingscheme_b_hcp_ac_number",
        type: "string",
        default: "",
        description:
          "[HCP] [required] Length is 10 digits and it starts with AC",
      },
      {
        displayName: "Hcp Approved Level",
        name: "createclientfundingscheme_b_hcp_approved_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[HCP] [required] Level that this client is approved for. Note: this can be different from the level that the client is currently assigned.",
      },
      {
        displayName: "Hcp Dhs Number",
        name: "createclientfundingscheme_b_hcp_dhs_number",
        type: "string",
        default: "",
        description:
          "[HCP] [required] Length is 10 digits and it starts with 0",
      },
      {
        displayName: "Hcp Exit Date",
        name: "createclientfundingscheme_b_hcp_exit_date",
        type: "dateTime",
        default: "",
        description:
          "[HCP] [optional] The package cessation date or the date the current provider stops providing care to a person. The current provider does not get a home care subsidy for the cessation day.",
      },
      {
        displayName: "Naps ID",
        name: "createclientfundingscheme_b_naps_id",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The National Approved Provider System identifier. It has to be registered in Lookout for it to persist over the API. Contact your account manager to add a new NAPS ID.",
      },
      {
        displayName: "NDIS Next Plan Review At",
        name: "createclientfundingscheme_b_ndis_next_plan_review_at",
        type: "dateTime",
        default: "",
        description: "[NDIS] [required]",
      },
      {
        displayName: "NDIS Number",
        name: "createclientfundingscheme_b_ndis_number",
        type: "string",
        default: "",
        description: "[NDIS] [optional]",
      },
      {
        displayName: "NDIS Plan Type",
        name: "createclientfundingscheme_b_ndis_plan_type",
        type: "options",
        default: "agency_managed",
        options: [
          {
            name: "Agency Managed",
            value: "agency_managed",
          },
          {
            name: "Plan Managed",
            value: "plan_managed",
          },
          {
            name: "Self Managed",
            value: "self_managed",
          },
        ],
        description: "[NDIS] [required]",
      },
      {
        displayName: "Sah Ac Number",
        name: "createclientfundingscheme_b_sah_ac_number",
        type: "string",
        default: "",
        description:
          "[SAH] [required] Aged Care reference number. Length is 10 digits and it starts with AC.",
      },
      {
        displayName: "Sah Departure Date",
        name: "createclientfundingscheme_b_sah_departure_date",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The date of the clients depature from care under Support at Home",
      },
      {
        displayName: "Sah Dhs Number",
        name: "createclientfundingscheme_b_sah_dhs_number",
        type: "string",
        default: "",
        description:
          "[SAH] [required] Department of Human Services reference number. Length is 10 digits and it starts with 0.",
      },
      {
        displayName: "Sah Entry Date",
        name: "createclientfundingscheme_b_sah_entry_date",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The date of the clients entry into care under Support at Home",
      },
      {
        displayName: "Vhc Client File Number",
        name: "createclientfundingscheme_b_vhc_client_file_number",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
      {
        displayName: "Vhc Family Name",
        name: "createclientfundingscheme_b_vhc_family_name",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
      {
        displayName: "Vhc Given Name",
        name: "createclientfundingscheme_b_vhc_given_name",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclientincompatibility_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientincompatibility"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Reason",
    name: "createclientincompatibility_b_reason",
    type: "options",
    required: true,
    default: "blocked",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientincompatibility"],
      },
    },
    options: [
      {
        name: "Blocked",
        value: "blocked",
      },
      {
        name: "Conflict Of Interest",
        value: "conflict_of_interest",
      },
      {
        name: "Helper Request",
        value: "helper_request",
      },
      {
        name: "Member Request",
        value: "member_request",
      },
      {
        name: "Other",
        value: "other",
      },
    ],
    description: "Sets the reason",
  },

  {
    displayName: "Worker ID",
    name: "createclientincompatibility_b_worker_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientincompatibility"],
      },
    },
    description: "Sets the worker ID",
  },

  {
    displayName: "Additional Fields",
    name: "fields_162",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientincompatibility"],
      },
    },
    options: [
      {
        displayName: "Details",
        name: "createclientincompatibility_b_details",
        type: "string",
        default: "",
        description:
          "(Optional) Add a description for what this incompatibility is being created",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclientleave_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientleave"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Start Date",
    name: "createclientleave_b_start_date",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientleave"],
      },
    },
    description: "The start date for the leave",
  },

  {
    displayName: "Leave Type",
    name: "createclientleave_b_leave_type",
    type: "options",
    required: true,
    default: "hospital",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientleave"],
      },
    },
    options: [
      {
        name: "Hospital",
        value: "hospital",
      },
      {
        name: "Other",
        value: "other",
      },
      {
        name: "Respite",
        value: "respite",
      },
      {
        name: "Transition Care",
        value: "transition_care",
      },
    ],
    description: "The type of leave being taken",
  },

  {
    displayName: "Additional Fields",
    name: "fields_165",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientleave"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createclientleave_b_description",
        type: "string",
        default: "",
        description: "A note about the reason for the leave",
      },
      {
        displayName: "End Date",
        name: "createclientleave_b_end_date",
        type: "dateTime",
        default: "",
        description:
          "The end date for the leave (leave blank for ongoing leave)",
      },
      {
        displayName: "Other Type",
        name: "createclientleave_b_other_type",
        type: "string",
        default: "",
        description: "If leave type is 'other', the type is specified here",
      },
      {
        displayName: "Suspend Package",
        name: "createclientleave_b_suspend_package",
        type: "boolean",
        default: false,
        description:
          "Whether to suspend the member's care package during the leave period",
      },
      {
        displayName: "Suspend Recurring Visits",
        name: "createclientleave_b_suspend_recurring_visits",
        type: "boolean",
        default: false,
        description:
          "Whether to suspend recurring visits during the leave period",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclientnote_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientnote"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createclientnote_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientnote"],
      },
    },
    description: "The title for the note",
  },

  {
    displayName: "Note Type",
    name: "createclientnote_b_note_type",
    type: "options",
    required: true,
    default: "condition_report",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientnote"],
      },
    },
    options: [
      {
        name: "Condition Report",
        value: "condition_report",
      },
      {
        name: "Incident",
        value: "incident",
      },
      {
        name: "Progress",
        value: "progress",
      },
    ],
    description: "The type of note to be created",
  },

  {
    displayName: "Client ID",
    name: "createclientnote_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientnote"],
      },
    },
    description: "The ID or UUID of the client this note belongs to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_169",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientnote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "createclientnote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "createclientnote_b_content",
        type: "string",
        default: "",
        description: "The body content for the note. HTML markup is accepted.",
      },
      {
        displayName: "Creator ID",
        name: "createclientnote_b_creator_id",
        type: "number",
        default: 0,
        description:
          "The profile to be used as the creator of this note. This field uses a profile_id. If left blank the Lookout Bot profile will be used.",
      },
      {
        displayName: "Pinned",
        name: "createclientnote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the client's notebook in lookout",
      },
      {
        displayName: "Shared",
        name: "createclientnote_b_shared",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be visible to the Member, their loved ones (with an account), and their current Helpers",
      },
      {
        displayName: "Subscriber IDs",
        name: "createclientnote_b_subscriber_ids",
        type: "json",
        default: "[]",
        description:
          "Profile IDs related to this membership that should be notified when this note is created or updated",
      },
      {
        displayName: "Tag IDs",
        name: "createclientnote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
      {
        displayName: "Ticket ID",
        name: "createclientnote_b_ticket_id",
        type: "number",
        default: 0,
        description: "The ID of the ticket this note relates to",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createclienttimetrackinglog_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclienttimetrackinglog"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Duration In Minutes",
    name: "createclienttimetrackinglog_b_duration_in_minutes",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclienttimetrackinglog"],
      },
    },
    description:
      "The duration tracked in minutes (must be 15 minute increments)",
  },

  {
    displayName: "Took Place On",
    name: "createclienttimetrackinglog_b_took_place_on",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclienttimetrackinglog"],
      },
    },
    description: "The date the tracked time took place on",
  },

  {
    displayName: "Additional Fields",
    name: "fields_173",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclienttimetrackinglog"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createclienttimetrackinglog_b_description",
        type: "string",
        default: "",
        description: "A description",
      },
      {
        displayName: "External System ID",
        name: "createclienttimetrackinglog_b_external_system_id",
        type: "string",
        default: "",
        description:
          "Optional identifier to match this time tracking with another system",
      },
      {
        displayName: "No Charge",
        name: "createclienttimetrackinglog_b_no_charge",
        type: "boolean",
        default: false,
        description:
          "Whether when true, the time is recorded but not billed, so no rate is required. Support at Home and NDIS only.",
      },
      {
        displayName: "Person Involved ID",
        name: "createclienttimetrackinglog_b_person_involved_id",
        type: "number",
        default: 0,
        description:
          "The ID of the person involved (Member) in this time tracking. Generally the primary_member, but may other people who have roles.",
      },
      {
        displayName: "Rate ID",
        name: "createclienttimetrackinglog_b_rate_id",
        type: "number",
        default: 0,
        description:
          "The ID of the rate (product) used to invoice this care management (Support at Home and NDIS only)",
      },
      {
        displayName: "Sah Funding Source",
        name: "createclienttimetrackinglog_b_sah_funding_source",
        type: "string",
        default: "",
        description: "The Support at Home care management funding source",
      },
      {
        displayName: "Sah Service Type",
        name: "createclienttimetrackinglog_b_sah_service_type",
        type: "string",
        default: "",
        description:
          "The Support at Home service type. Permitted values are care_management and nursing.",
      },
      {
        displayName: "Source ID",
        name: "createclienttimetrackinglog_b_source_id",
        type: "number",
        default: 0,
        description: "The ID of the item you want to track time against",
      },
      {
        displayName: "Source Type",
        name: "createclienttimetrackinglog_b_source_type",
        type: "options",
        default: "external_activity_item",
        options: [
          {
            name: "External Activity Item",
            value: "external_activity_item",
          },
          {
            name: "Focal Assessment",
            value: "focal_assessment",
          },
          {
            name: "Help Plan",
            value: "help_plan",
          },
          {
            name: "Membership Note",
            value: "membership_note",
          },
          {
            name: "Observation",
            value: "observation",
          },
          {
            name: "Ticket",
            value: "ticket",
          },
          {
            name: "Visit",
            value: "visit",
          },
        ],
        description: "The type of item you want to track time against",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createcohort_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcohort"],
      },
    },
    description: "The name of the cohort",
  },

  {
    displayName: "Category",
    name: "createexternalactivityitem_b_category",
    type: "options",
    required: true,
    default: "agreement",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexternalactivityitem"],
      },
    },
    options: [
      {
        name: "Agreement",
        value: "agreement",
      },
      {
        name: "Budget",
        value: "budget",
      },
      {
        name: "Chat",
        value: "chat",
      },
      {
        name: "Email",
        value: "email",
      },
      {
        name: "Phone Call",
        value: "phone_call",
      },
      {
        name: "Postal Letter",
        value: "postal_letter",
      },
      {
        name: "Sms",
        value: "sms",
      },
    ],
    description: "The type of external activity",
  },

  {
    displayName: "Subject ID",
    name: "createexternalactivityitem_b_subject_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexternalactivityitem"],
      },
    },
    description: "The ID of the subject the activity was in relation to",
  },

  {
    displayName: "Subject Type",
    name: "createexternalactivityitem_b_subject_type",
    type: "options",
    required: true,
    default: "client",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexternalactivityitem"],
      },
    },
    options: [
      {
        name: "Client",
        value: "client",
      },
      {
        name: "Worker",
        value: "worker",
      },
    ],
    description: "The type of the subject the activity was in relation to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_122",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexternalactivityitem"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createexternalactivityitem_b_description",
        type: "string",
        default: "",
        description: "An optional note about the external activity",
      },
    ],
  },

  {
    displayName: "Finance Account ID",
    name: "createfinancetransaction_p_finance_account_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfinancetransaction"],
      },
    },
    description: "The finance Account ID to use in the request path",
  },

  {
    displayName: "Label",
    name: "createfinancetransaction_b_label",
    type: "options",
    required: true,
    default: "deposit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfinancetransaction"],
      },
    },
    options: [
      {
        name: "Deposit",
        value: "deposit",
      },
      {
        name: "Withdrawal",
        value: "withdrawal",
      },
    ],
    description:
      "Withdrawal deducts a negative amount from the account balance, while deposit adds a positive amount",
  },

  {
    displayName: "Amount Cents",
    name: "createfinancetransaction_b_amount_cents",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfinancetransaction"],
      },
    },
    description:
      "The total amount in cents for this transaction. Use correct label and a non-negative amount.",
  },

  {
    displayName: "Description",
    name: "createfinancetransaction_b_description",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfinancetransaction"],
      },
    },
    description: "The description displayed for the transaction",
  },

  {
    displayName: "Additional Fields",
    name: "fields_147",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfinancetransaction"],
      },
    },
    options: [
      {
        displayName: "Category",
        name: "createfinancetransaction_b_category",
        type: "options",
        default: "amount_waived",
        options: [
          {
            name: "Amount Waived",
            value: "amount_waived",
          },
          {
            name: "Basic Daily Fee",
            value: "basic_daily_fee",
          },
          {
            name: "Brokerage Service",
            value: "brokerage_service",
          },
          {
            name: "Cab Charge",
            value: "cab_charge",
          },
          {
            name: "Care Management Fee",
            value: "care_management_fee",
          },
          {
            name: "Client Contribution",
            value: "client_contribution",
          },
          {
            name: "Client Reimbursement",
            value: "client_reimbursement",
          },
          {
            name: "Client Transport Fee",
            value: "client_transport_fee",
          },
          {
            name: "Client Transport Platform Fee",
            value: "client_transport_platform_fee",
          },
          {
            name: "Group Visit Fee",
            value: "group_visit_fee",
          },
          {
            name: "Hcp Claim Settlement",
            value: "hcp_claim_settlement",
          },
          {
            name: "Income Tested Fee",
            value: "income_tested_fee",
          },
          {
            name: "Manual Adjustment",
            value: "manual_adjustment",
          },
          {
            name: "Nursing Fee",
            value: "nursing_fee",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "Overspend Contribution",
            value: "overspend_contribution",
          },
          {
            name: "Package Management Fee",
            value: "package_management_fee",
          },
          {
            name: "Payment",
            value: "payment",
          },
          {
            name: "Platform Fee",
            value: "platform_fee",
          },
          {
            name: "Provider Travel Distance Fee",
            value: "provider_travel_distance_fee",
          },
          {
            name: "Provider Travel Distance Platform Fee",
            value: "provider_travel_distance_platform_fee",
          },
          {
            name: "Provider Travel Time Fee",
            value: "provider_travel_time_fee",
          },
          {
            name: "Provider Travel Time Platform Fee",
            value: "provider_travel_time_platform_fee",
          },
          {
            name: "Sah Claim Adjustment",
            value: "sah_claim_adjustment",
          },
          {
            name: "Sah Opening Balance Transfer",
            value: "sah_opening_balance_transfer",
          },
          {
            name: "Sah Other Provider Usage Transfer",
            value: "sah_other_provider_usage_transfer",
          },
          {
            name: "Sah Prior To Sah Commenced Transfer",
            value: "sah_prior_to_sah_commenced_transfer",
          },
          {
            name: "Third Party Invoice",
            value: "third_party_invoice",
          },
          {
            name: "Time Tracking Fee",
            value: "time_tracking_fee",
          },
          {
            name: "Visit Fee",
            value: "visit_fee",
          },
        ],
        description: "The category for the transaction",
      },
      {
        displayName: "Transacted At",
        name: "createfinancetransaction_b_transacted_at",
        type: "dateTime",
        default: "",
        description:
          "If no time is specified, the current time is used by default. If transacted_at is provided, the transaction is recorded at the specified time, and all subsequent transactions are reprocessed to update balances accordingly.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createfocalassessment_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfocalassessment"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Assessable Type",
    name: "createfocalassessment_b_assessable_type",
    type: "options",
    required: true,
    default: "FocalAssessments::AbbeyPainScale",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfocalassessment"],
      },
    },
    options: [
      {
        name: "Abbey Pain Scale",
        value: "FocalAssessments::AbbeyPainScale",
      },
      {
        name: "Braden Scale",
        value: "FocalAssessments::BradenScale",
      },
      {
        name: "CAM",
        value: "FocalAssessments::CAM",
      },
      {
        name: "Caregiver Strain Index",
        value: "FocalAssessments::CaregiverStrainIndex",
      },
      {
        name: "FRAT",
        value: "FocalAssessments::FRAT",
      },
      {
        name: "FROP-Com",
        value: "FocalAssessments::FROPCom",
      },
      {
        name: "Kessler",
        value: "FocalAssessments::Kessler",
      },
      {
        name: "Mini Nutritional Assessment",
        value: "FocalAssessments::MiniNutritional",
      },
      {
        name: "Norton Scale",
        value: "FocalAssessments::NortonScale",
      },
      {
        name: "PAS-C/D",
        value: "FocalAssessments::PASCD",
      },
    ],
    description: "The type of assessment",
  },

  {
    displayName: "Assessable",
    name: "createfocalassessment_b_assessable",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfocalassessment"],
      },
    },
    description: "The attributes specific to this type of assessment",
  },

  {
    displayName: "Additional Fields",
    name: "fields_196",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfocalassessment"],
      },
    },
    options: [
      {
        displayName: "Assessed At",
        name: "createfocalassessment_b_assessed_at",
        type: "dateTime",
        default: "",
        description: "The date and time the assessment was completed",
      },
      {
        displayName: "Assessor ID",
        name: "createfocalassessment_b_assessor_id",
        type: "number",
        default: 0,
        description:
          "The profile ID of the staff member who completed the assessment",
      },
      {
        displayName: "Help Plan Entry ID",
        name: "createfocalassessment_b_help_plan_entry_id",
        type: "number",
        default: 0,
        description:
          "The ID of the help plan (care plan) entry to be associated with the assessment",
      },
      {
        displayName: "Incident ID",
        name: "createfocalassessment_b_incident_id",
        type: "number",
        default: 0,
        description:
          "The ID of the incident to be associated with the assessment",
      },
      {
        displayName: "Review At",
        name: "createfocalassessment_b_review_at",
        type: "dateTime",
        default: "",
        description: "The date and time the assessment will be due for review",
      },
      {
        displayName: "Ticket ID",
        name: "createfocalassessment_b_ticket_id",
        type: "number",
        default: 0,
        description:
          "The ID of the ticket to be associated with the assessment",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createhelpplan_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplan"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Template ID",
    name: "createhelpplan_b_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplan"],
      },
    },
    description:
      "The template library to use with this help plan (care plan). Provides a library of templates when interacting with this help plan (care plan) through the Lookout UI.",
  },

  {
    displayName: "Client ID",
    name: "createhelpplanentries_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplanentries"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Data",
    name: "createhelpplanentries_b_data",
    type: "json",
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplanentries"],
      },
    },
    description: "Sets the data",
  },

  {
    displayName: "Client ID",
    name: "createhelpplanrisk_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplanrisk"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Data",
    name: "createhelpplanrisk_b_data",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createhelpplanrisk"],
      },
    },
    description: "Sets the data",
  },

  {
    displayName: "Title",
    name: "createnote_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnote"],
      },
    },
    description: "The title for the note",
  },

  {
    displayName: "Note Type",
    name: "createnote_b_note_type",
    type: "options",
    required: true,
    default: "condition_report",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnote"],
      },
    },
    options: [
      {
        name: "Condition Report",
        value: "condition_report",
      },
      {
        name: "Incident",
        value: "incident",
      },
      {
        name: "Progress",
        value: "progress",
      },
    ],
    description: "The type of note to be created",
  },

  {
    displayName: "Client ID",
    name: "createnote_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnote"],
      },
    },
    description: "The ID or UUID of the client this note belongs to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_126",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "createnote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "createnote_b_content",
        type: "string",
        default: "",
        description: "The body content for the note. HTML markup is accepted.",
      },
      {
        displayName: "Creator ID",
        name: "createnote_b_creator_id",
        type: "number",
        default: 0,
        description:
          "The profile to be used as the creator of this note. This field uses a profile_id. If left blank the Lookout Bot profile will be used.",
      },
      {
        displayName: "Pinned",
        name: "createnote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the client's notebook in lookout",
      },
      {
        displayName: "Shared",
        name: "createnote_b_shared",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be visible to the Member, their loved ones (with an account), and their current Helpers",
      },
      {
        displayName: "Subscriber IDs",
        name: "createnote_b_subscriber_ids",
        type: "json",
        default: "[]",
        description:
          "Profile IDs related to this membership that should be notified when this note is created or updated",
      },
      {
        displayName: "Tag IDs",
        name: "createnote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
      {
        displayName: "Ticket ID",
        name: "createnote_b_ticket_id",
        type: "number",
        default: 0,
        description: "The ID of the ticket this note relates to",
      },
    ],
  },

  {
    displayName: "Note ID",
    name: "createnotecomment_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnotecomment"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Content",
    name: "createnotecomment_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnotecomment"],
      },
    },
    description: "The body content of the comment. HTML markup is accepted.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_124",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnotecomment"],
      },
    },
    options: [
      {
        displayName: "Author ID",
        name: "createnotecomment_b_author_id",
        type: "number",
        default: 0,
        description:
          "The profile to author this comment. This field uses a profile_id. If left blank the Lookout Bot profile will be used.",
      },
    ],
  },

  {
    displayName: "Note ID",
    name: "createnoteticket_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnoteticket"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "createobservation_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    description: "Sets the client ID",
  },

  {
    displayName: "Observed At",
    name: "createobservation_b_observed_at",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    description: "Sets the observed At",
  },

  {
    displayName: "Note",
    name: "createobservation_b_note",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    description: "Sets the note",
  },

  {
    displayName: "Reporter Source",
    name: "createobservation_b_reporter_source",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    description:
      "Make and model of device, name of integration, or name of person",
  },

  {
    displayName: "Reporter Kind",
    name: "createobservation_b_reporter_kind",
    type: "options",
    required: true,
    default: "device",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    options: [
      {
        name: "Device",
        value: "device",
      },
      {
        name: "External",
        value: "external",
      },
    ],
    description: "Sets the reporter Kind",
  },

  {
    displayName: "Categories",
    name: "createobservation_b_categories",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createobservation"],
      },
    },
    description: "Sets the categories",
  },

  {
    displayName: "Client ID",
    name: "createorupdateclientroles_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createorupdateclientroles"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Additional Fields",
    name: "fields_170",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createorupdateclientroles"],
      },
    },
    options: [
      {
        displayName: "Appointed Decision Makers",
        name: "createorupdateclientroles_b_appointed_decision_makers",
        type: "json",
        default: "[]",
        description:
          'List of appointed decision makers to associate to this client. An appointed decision maker holds legal authority (e.g. guardianship or enduring power of attorney) to make certain decisions on the client\'s behalf, within the scope of their appointment; they appear in the admin UI as contacts with the "Appointed decision maker" role. A profile already recorded as an appointed decision maker is updated rather than added again. Requires the new membership contacts feature to be enabled for the company.',
      },
      {
        displayName: "Auth Rep",
        name: "createorupdateclientroles_b_auth_rep",
        type: "json",
        default: "{}",
        description:
          "Use auth_reps. Acts on the client's first authorised representative, by the order they were added. Cannot be sent alongside a populated auth_reps.",
      },
      {
        displayName: "Auth Reps",
        name: "createorupdateclientroles_b_auth_reps",
        type: "json",
        default: "[]",
        description:
          'List of authorised representatives to associate to this client. An authorised representative can manage services on the client\'s behalf: view and sign agreements, view and manage visits, and view billing summaries and statements. With the new membership contacts feature enabled, they appear in the admin UI as contacts with the "Full access" permission. A profile already recorded as an authorised representative is updated rather than added again.',
      },
      {
        displayName: "Billing Recipients",
        name: "createorupdateclientroles_b_billing_recipients",
        type: "json",
        default: "[]",
        description:
          'List of billing recipients to associate to this client. A billing recipient receives and can view the client\'s billing summaries and statements. With the new membership contacts feature enabled, they appear in the admin UI as contacts with the "Receives statements" permission.',
      },
      {
        displayName: "Emergency Contact",
        name: "createorupdateclientroles_b_emergency_contact",
        type: "json",
        default: "{}",
        description:
          "Use emergency_contacts. Acts on the client's first emergency contact, by the order they were added. Cannot be sent alongside a populated emergency_contacts.",
      },
      {
        displayName: "Emergency Contacts",
        name: "createorupdateclientroles_b_emergency_contacts",
        type: "json",
        default: "[]",
        description:
          'List of emergency contacts to associate to this client. An emergency contact is the person the client\'s care team contacts if something happens to the client; they appear in the admin UI as contacts with the "Emergency contact" role. A profile already recorded as an emergency contact is updated rather than added again.',
      },
      {
        displayName: "Registered Supporters",
        name: "createorupdateclientroles_b_registered_supporters",
        type: "json",
        default: "[]",
        description:
          'List of registered supporters to associate to this client. A registered supporter, a role aligned with the Aged Care Act, supports the client to make and communicate their own decisions but does not make decisions on the client\'s behalf; they appear in the admin UI as contacts with the "Registered supporter" role. A profile already recorded as a registered supporter is updated rather than added again. Requires the new membership contacts feature to be enabled for the company.',
      },
      {
        displayName: "Sharers",
        name: "createorupdateclientroles_b_sharers",
        type: "json",
        default: "[]",
        description:
          'List of sharers to associate to this client. A sharer can only view the client\'s visit schedule, with no access to contact or financial information. With the new membership contacts feature enabled, they appear in the admin UI as contacts with the "Can view visits" permission.',
      },
    ],
  },

  {
    displayName: "Name",
    name: "createsurvey_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    description: "The name of the survey",
  },

  {
    displayName: "Recurrence Limit",
    name: "createsurvey_b_recurrence_limit",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    description:
      "The number of times the survey should be sent to one recipient. If set to 0, the survey will be sent indefinitely.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_203",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurvey"],
      },
    },
    options: [
      {
        displayName: "Instructions",
        name: "createsurvey_b_instructions",
        type: "string",
        default: "",
        description:
          "Instructions for how to complete the survey, presented before the survey questions",
      },
      {
        displayName: "Recipient Types",
        name: "createsurvey_b_recipient_types",
        type: "json",
        default: "[]",
        description: "The recipients of notifications about this survey",
      },
      {
        displayName: "Recurrence Frequency",
        name: "createsurvey_b_recurrence_frequency",
        type: "options",
        default: "days",
        options: [
          {
            name: "Days",
            value: "days",
          },
          {
            name: "Months",
            value: "months",
          },
          {
            name: "Weeks",
            value: "weeks",
          },
          {
            name: "Years",
            value: "years",
          },
        ],
        description:
          "The unit of time for how frequently the survey should be sent",
      },
      {
        displayName: "Recurrence Interval",
        name: "createsurvey_b_recurrence_interval",
        type: "number",
        default: 0,
        description:
          "The number of recurrence frequencies that pass between each survey",
      },
      {
        displayName: "Respondent Types",
        name: "createsurvey_b_respondent_types",
        type: "json",
        default: "[]",
        description: "The roles that can respond to this survey",
      },
      {
        displayName: "Subject Roles",
        name: "createsurvey_b_subject_roles",
        type: "json",
        default: "[]",
        description:
          "The default subject roles for this survey, used when assigning surveys in bulk",
      },
    ],
  },

  {
    displayName: "Survey ID",
    name: "createsurveyquestion_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveyquestion"],
      },
    },
    description: "The survey ID to use in the request path",
  },

  {
    displayName: "Question Type",
    name: "createsurveyquestion_b_question_type",
    type: "options",
    required: true,
    default: "analog_scale",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveyquestion"],
      },
    },
    options: [
      {
        name: "Analog Scale",
        value: "analog_scale",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Multiple Choice",
        value: "multiple_choice",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Text",
        value: "text",
      },
    ],
    description: "The type of response given to the question",
  },

  {
    displayName: "Name",
    name: "createsurveyquestion_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveyquestion"],
      },
    },
    description: "The question text",
  },

  {
    displayName: "Order",
    name: "createsurveyquestion_b_order",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveyquestion"],
      },
    },
    description: "The order of the question in the survey",
  },

  {
    displayName: "Additional Fields",
    name: "fields_204",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsurveyquestion"],
      },
    },
    options: [
      {
        displayName: "Accept Multiple",
        name: "createsurveyquestion_b_accept_multiple",
        type: "boolean",
        default: false,
        description:
          "Whether the question allows multiple choices to be selected",
      },
      {
        displayName: "Instructions",
        name: "createsurveyquestion_b_instructions",
        type: "string",
        default: "",
        description: "Instructions for how to complete the question",
      },
      {
        displayName: "Key",
        name: "createsurveyquestion_b_key",
        type: "string",
        default: "",
        description:
          "A short code for identifying the question in the data export",
      },
      {
        displayName: "Number Maximum",
        name: "createsurveyquestion_b_number_maximum",
        type: "number",
        default: 0,
        description: "[Number questions] The maximum numeric value accepted",
      },
      {
        displayName: "Number Minimum",
        name: "createsurveyquestion_b_number_minimum",
        type: "number",
        default: 0,
        description: "[Number questions] The minimum numeric value accepted",
      },
      {
        displayName: "Options",
        name: "createsurveyquestion_b_options",
        type: "json",
        default: "[]",
        description: "[Multiple choice questions] The choices for the question",
      },
      {
        displayName: "Required",
        name: "createsurveyquestion_b_required",
        type: "boolean",
        default: false,
        description: "Whether an answer to the question is required",
      },
      {
        displayName: "Scale Lower Threshold",
        name: "createsurveyquestion_b_scale_lower_threshold",
        type: "number",
        default: 0,
        description:
          "[Analog scale questions] The lower threshold for triggering observations in survey responses",
      },
      {
        displayName: "Scale Maximum",
        name: "createsurveyquestion_b_scale_maximum",
        type: "number",
        default: 0,
        description: "[Analog scale questions] The maximum value of the scale",
      },
      {
        displayName: "Scale Maximum Label",
        name: "createsurveyquestion_b_scale_maximum_label",
        type: "string",
        default: "",
        description:
          "[Analog scale questions] The label for the maximum end of the scale",
      },
      {
        displayName: "Scale Minimum",
        name: "createsurveyquestion_b_scale_minimum",
        type: "number",
        default: 0,
        description: "[Analog scale questions] The minimum value of the scale",
      },
      {
        displayName: "Scale Minimum Label",
        name: "createsurveyquestion_b_scale_minimum_label",
        type: "string",
        default: "",
        description:
          "[Analog scale questions] The label for the minimum end of the scale",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "deleteclientcohort_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientcohort"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Cohort ID",
    name: "deleteclientcohort_b_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientcohort"],
      },
    },
    description: "The cohort",
  },

  {
    displayName: "Client ID",
    name: "deleteclientincompatibility_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientincompatibility"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteclientincompatibility_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientincompatibility"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "deleteclientleave_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientleave"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Leave ID",
    name: "deleteclientleave_p_leave_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientleave"],
      },
    },
    description: "The leave ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "deleteclientroles_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientroles"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Additional Fields",
    name: "fields_171",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclientroles"],
      },
    },
    options: [
      {
        displayName: "Appointed Decision Makers",
        name: "deleteclientroles_b_appointed_decision_makers",
        type: "json",
        default: "[]",
        description:
          'List of appointed decision makers to disassociate from this client, removing the "Appointed decision maker" role from their contact. Removing one also removes their appointment details. Requires the new membership contacts feature to be enabled for the company.',
      },
      {
        displayName: "Auth Rep",
        name: "deleteclientroles_b_auth_rep",
        type: "json",
        default: "{}",
        description:
          "Use auth_reps. Acts on the client's first authorised representative, by the order they were added. Cannot be sent alongside a populated auth_reps.",
      },
      {
        displayName: "Auth Reps",
        name: "deleteclientroles_b_auth_reps",
        type: "json",
        default: "[]",
        description:
          'List of authorised representatives to disassociate from this client. With the new membership contacts feature enabled, this removes the "Full access" permission from their contact.',
      },
      {
        displayName: "Billing Recipients",
        name: "deleteclientroles_b_billing_recipients",
        type: "json",
        default: "[]",
        description:
          'List of billing recipients to disassociate from this client. With the new membership contacts feature enabled, this removes the "Receives statements" permission from their contact.',
      },
      {
        displayName: "Emergency Contact",
        name: "deleteclientroles_b_emergency_contact",
        type: "json",
        default: "{}",
        description:
          "Use emergency_contacts. Acts on the client's first emergency contact, by the order they were added. Cannot be sent alongside a populated emergency_contacts.",
      },
      {
        displayName: "Emergency Contacts",
        name: "deleteclientroles_b_emergency_contacts",
        type: "json",
        default: "[]",
        description:
          'List of emergency contacts to disassociate from this client. With the new membership contacts feature enabled, this removes the "Emergency contact" role from their contact.',
      },
      {
        displayName: "Registered Supporters",
        name: "deleteclientroles_b_registered_supporters",
        type: "json",
        default: "[]",
        description:
          'List of registered supporters to disassociate from this client, removing the "Registered supporter" role from their contact. Removing one also removes their registration details. Requires the new membership contacts feature to be enabled for the company.',
      },
      {
        displayName: "Sharers",
        name: "deleteclientroles_b_sharers",
        type: "json",
        default: "[]",
        description:
          'List of sharers to disassociate from this client. With the new membership contacts feature enabled, this removes the "Can view visits" permission from their contact.',
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "deleteclienttimetrackinglog_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclienttimetrackinglog"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Time Tracking Log ID",
    name: "deleteclienttimetrackinglog_p_time_tracking_log_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteclienttimetrackinglog"],
      },
    },
    description: "The time Tracking Log ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "deletehelpplanentry_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletehelpplanentry"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Entry ID",
    name: "deletehelpplanentry_p_entry_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletehelpplanentry"],
      },
    },
    description: "The entry ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "deletehelpplanrisk_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletehelpplanrisk"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Risk ID",
    name: "deletehelpplanrisk_p_risk_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletehelpplanrisk"],
      },
    },
    description: "The risk ID to use in the request path",
  },

  {
    displayName: "Note ID",
    name: "deletenote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletenote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Activity Feed Item ID",
    name: "getactivityfeeditem_p_activity_feed_item_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getactivityfeeditem"],
      },
    },
    description: "The activity Feed Item ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getactivityfeeditems_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getactivityfeeditems"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getactivityfeeditems_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getactivityfeeditems"],
        getactivityfeeditems_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_119",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getactivityfeeditems"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getactivityfeeditems_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Item Action",
        name: "getactivityfeeditems_q_item_action",
        type: "json",
        default: "{}",
        description:
          "Filter by Item Action. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Subject ID",
        name: "getactivityfeeditems_q_subject_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Subject ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Subject Type",
        name: "getactivityfeeditems_q_subject_type",
        type: "string",
        default: "",
        description: "Filter by subject_type value. Read more.",
      },
      {
        displayName: "Updated At",
        name: "getactivityfeeditems_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getclient_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclient"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "getclientagreementrequests_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientagreementrequests"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientagreementrequests_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientagreementrequests"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientagreementrequests_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientagreementrequests"],
        getclientagreementrequests_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclientbalances_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientbalances"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_187",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientbalances"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getclientbalances_q_end_date",
        type: "dateTime",
        default: "",
        description: "Filter results by end Date",
      },
      {
        displayName: "Start Date",
        name: "getclientbalances_q_start_date",
        type: "dateTime",
        default: "",
        description: "Filter results by start Date",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getclientcareplancustomevent_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareplancustomevent"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getclientcareplancustomevent_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareplancustomevent"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "getclientcareplancustomevents_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareplancustomevents"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientcareplancustomevents_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareplancustomevents"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientcareplancustomevents_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareplancustomevents"],
        getclientcareplancustomevents_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclientcareteam_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareteam"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientcareteam_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareteam"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientcareteam_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcareteam"],
        getclientcareteam_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclientfundingscheme_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientfundingscheme"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Funding Scheme ID",
    name: "getclientfundingscheme_p_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientfundingscheme"],
      },
    },
    description: "The funding Scheme ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "getclientfundingschemes_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientfundingschemes"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientfundingschemes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientfundingschemes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientfundingschemes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientfundingschemes"],
        getclientfundingschemes_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclientincompatibilities_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientincompatibilities"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientincompatibilities_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientincompatibilities"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientincompatibilities_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientincompatibilities"],
        getclientincompatibilities_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclientinvoices_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientinvoices"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientinvoices_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientinvoices"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientinvoices_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientinvoices"],
        getclientinvoices_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_178",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientinvoices"],
      },
    },
    options: [
      {
        displayName: "Billing Run ID",
        name: "getclientinvoices_q_billing_run_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Billing Run ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getclientinvoices_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "External ID",
        name: "getclientinvoices_q_external_id",
        type: "json",
        default: "{}",
        description:
          "Filter by External ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Issued On",
        name: "getclientinvoices_q_issued_on",
        type: "json",
        default: "{}",
        description:
          "Filter by Issued On. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Issuer ID",
        name: "getclientinvoices_q_issuer_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Issuer ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Recipient ID",
        name: "getclientinvoices_q_recipient_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Recipient ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Service Delivered At",
        name: "getclientinvoices_q_service_delivered_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Service Delivered At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Type",
        name: "getclientinvoices_q_type",
        type: "json",
        default: "{}",
        description:
          "Filter by Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getclientinvoices_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getclientleaves_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientleaves"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientleaves_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientleaves"],
        getclientleaves_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_164",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientleaves"],
      },
    },
    options: [
      {
        displayName: "Client ID",
        name: "getclientleaves_q_client_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getclientleaves_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "End Date",
        name: "getclientleaves_q_end_date",
        type: "json",
        default: "{}",
        description:
          "Filter by End Date. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Start Date",
        name: "getclientleaves_q_start_date",
        type: "json",
        default: "{}",
        description:
          "Filter by Start Date. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getclientleaves_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getclientnotes_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientnotes"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientnotes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientnotes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientnotes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientnotes"],
        getclientnotes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_168",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientnotes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getclientnotes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys body, full_name, title.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getclients_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclients"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclients_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclients"],
        getclients_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_135",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclients"],
      },
    },
    options: [
      {
        displayName: "Archive Reason",
        name: "getclients_q_archive_reason",
        type: "json",
        default: "{}",
        description:
          "Filter by Archive Reason. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Archived",
        name: "getclients_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getclients_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Commenced On",
        name: "getclients_q_commenced_on",
        type: "json",
        default: "{}",
        description:
          "Filter by Commenced On. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Community ID",
        name: "getclients_q_community_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Community ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getclients_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Email",
        name: "getclients_q_email",
        type: "json",
        default: "{}",
        description:
          "Filter by Email. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Funding Scheme",
        name: "getclients_q_funding_scheme",
        type: "json",
        default: "{}",
        description:
          "Filter by Funding Scheme. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Next Review On",
        name: "getclients_q_next_review_on",
        type: "json",
        default: "{}",
        description:
          "Filter by Next Review On. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Plan ID",
        name: "getclients_q_plan_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Plan ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Primary Member Profile ID",
        name: "getclients_q_primary_member_profile_id",
        type: "number",
        default: 0,
        description: "Filter by primary_member_profile_id value. Read more.",
      },
      {
        displayName: "Search",
        name: "getclients_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys email, full_name.",
      },
      {
        displayName: "Signed Up On",
        name: "getclients_q_signed_up_on",
        type: "json",
        default: "{}",
        description:
          "Filter by Signed Up On. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Telephone",
        name: "getclients_q_telephone",
        type: "string",
        default: "",
        description: "Filter by telephone value. Read more.",
      },
      {
        displayName: "Updated At",
        name: "getclients_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getclientsahfundingsources_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientsahfundingsources"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientsahfundingsources_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientsahfundingsources"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientsahfundingsources_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientsahfundingsources"],
        getclientsahfundingsources_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclienttimetrackinglog_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttimetrackinglog"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Time Tracking Log ID",
    name: "getclienttimetrackinglog_p_time_tracking_log_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttimetrackinglog"],
      },
    },
    description: "The time Tracking Log ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "getclienttimetrackinglogs_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttimetrackinglogs"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclienttimetrackinglogs_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttimetrackinglogs"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclienttimetrackinglogs_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttimetrackinglogs"],
        getclienttimetrackinglogs_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getclienttrackedexpenses_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttrackedexpenses"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclienttrackedexpenses_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttrackedexpenses"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclienttrackedexpenses_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttrackedexpenses"],
        getclienttrackedexpenses_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_188",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclienttrackedexpenses"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getclienttrackedexpenses_q_end_date",
        type: "dateTime",
        default: "",
        description: "Filter results by end Date",
      },
      {
        displayName: "Except Service Codes",
        name: "getclienttrackedexpenses_q_except_service_codes",
        type: "json",
        default: "[]",
        description:
          "Filter by Except Service Codes. Provide a JSON array of values.",
      },
      {
        displayName: "Invoiced",
        name: "getclienttrackedexpenses_q_invoiced",
        type: "boolean",
        default: false,
        description: "Whether to filter by invoiced",
      },
      {
        displayName: "Sah Funding Source Code",
        name: "getclienttrackedexpenses_q_sah_funding_source_code",
        type: "string",
        default: "AS",
        description: "Filter results by SAH funding source code",
      },
      {
        displayName: "Sah Service Group Code",
        name: "getclienttrackedexpenses_q_sah_service_group_code",
        type: "options",
        default: "SERG-0001",
        options: [
          {
            name: "SERG 0001",
            value: "SERG-0001",
          },
          {
            name: "SERG 0002",
            value: "SERG-0002",
          },
          {
            name: "SERG 0003",
            value: "SERG-0003",
          },
        ],
        description: "Filter results by sah Service Group Code",
      },
      {
        displayName: "Service Codes",
        name: "getclienttrackedexpenses_q_service_codes",
        type: "json",
        default: "[]",
        description: "Filter by Service Codes. Provide a JSON array of values.",
      },
      {
        displayName: "Service IDs",
        name: "getclienttrackedexpenses_q_service_ids",
        type: "json",
        default: "[]",
        description: "Filter by Service IDs. Provide a JSON array of values.",
      },
      {
        displayName: "Start Date",
        name: "getclienttrackedexpenses_q_start_date",
        type: "dateTime",
        default: "",
        description: "Filter results by start Date",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getclientworkers_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientworkers"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientworkers_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientworkers"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientworkers_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientworkers"],
        getclientworkers_return_all: [false],
      },
    },
  },

  {
    displayName: "Cohort ID",
    name: "getcohort_p_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcohort"],
      },
    },
    description: "The cohort ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcohorts_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcohorts"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcohorts_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcohorts"],
        getcohorts_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_189",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcohorts"],
      },
    },
    options: [
      {
        displayName: "Archived At",
        name: "getcohorts_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Client ID",
        name: "getcohorts_q_client_id",
        type: "string",
        default: "",
        description: "Filter results by client ID",
      },
      {
        displayName: "Created At",
        name: "getcohorts_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getcohorts_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys name.",
      },
      {
        displayName: "Updated At",
        name: "getcohorts_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "External Activity Item ID",
    name: "getexternalactivityitem_p_external_activity_item_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexternalactivityitem"],
      },
    },
    description: "The external Activity Item ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getexternalactivityitems_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexternalactivityitems"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getexternalactivityitems_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexternalactivityitems"],
        getexternalactivityitems_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_121",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexternalactivityitems"],
      },
    },
    options: [
      {
        displayName: "Category",
        name: "getexternalactivityitems_q_category",
        type: "json",
        default: "{}",
        description:
          "Filter by Category. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getexternalactivityitems_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Subject ID",
        name: "getexternalactivityitems_q_subject_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Subject ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Subject Type",
        name: "getexternalactivityitems_q_subject_type",
        type: "string",
        default: "",
        description: "Filter by subject_type value. Read more.",
      },
      {
        displayName: "Updated At",
        name: "getexternalactivityitems_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "getfinanceaccounts_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinanceaccounts"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getfinanceaccounts_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinanceaccounts"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getfinanceaccounts_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinanceaccounts"],
        getfinanceaccounts_return_all: [false],
      },
    },
  },

  {
    displayName: "Finance Account ID",
    name: "getfinancetransactions_p_finance_account_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinancetransactions"],
      },
    },
    description: "The finance Account ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getfinancetransactions_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinancetransactions"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getfinancetransactions_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfinancetransactions"],
        getfinancetransactions_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "getfocalassessment_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfocalassessment"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Focal Assessment ID",
    name: "getfocalassessment_p_focal_assessment_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfocalassessment"],
      },
    },
    description: "The focal Assessment ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "getfocalassessments_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfocalassessments"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getfocalassessments_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfocalassessments"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getfocalassessments_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfocalassessments"],
        getfocalassessments_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "gethelpplan_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplan"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "gethelpplanentries_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanentries"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "gethelpplanentries_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanentries"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gethelpplanentries_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanentries"],
        gethelpplanentries_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_158",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanentries"],
      },
    },
    options: [
      {
        displayName: "Category",
        name: "gethelpplanentries_q_category",
        type: "json",
        default: "{}",
        description:
          "Filter by Category. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "gethelpplanentries_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "gethelpplanentries_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys title.",
      },
      {
        displayName: "Updated At",
        name: "gethelpplanentries_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "gethelpplanrisks_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanrisks"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "gethelpplanrisks_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanrisks"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gethelpplanrisks_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gethelpplanrisks"],
        gethelpplanrisks_return_all: [false],
      },
    },
  },

  {
    displayName: "Note ID",
    name: "getnote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getnotes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getnotes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotes"],
        getnotes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_125",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotes"],
      },
    },
    options: [
      {
        displayName: "Client IDs",
        name: "getnotes_q_client_ids",
        type: "json",
        default: "[]",
        description: "Filter by Client IDs. Provide a JSON array of values.",
      },
      {
        displayName: "Created At",
        name: "getnotes_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getnotes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys body, full_name, title.",
      },
      {
        displayName: "Updated At",
        name: "getnotes_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getobservations_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getobservations"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getobservations_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getobservations"],
        getobservations_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_199",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getobservations"],
      },
    },
    options: [
      {
        displayName: "Client ID",
        name: "getobservations_q_client_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getobservations_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "State",
        name: "getobservations_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getobservations_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Referral ID",
    name: "getreferral_p_referral_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getreferral"],
      },
    },
    description: "The referral ID to use in the request path",
  },

  {
    displayName: "Referral ID",
    name: "getreferralinvitation_p_referral_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getreferralinvitation"],
      },
    },
    description: "The referral ID to use in the request path",
  },

  {
    displayName: "Invitation ID",
    name: "getreferralinvitation_p_invitation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getreferralinvitation"],
      },
    },
    description: "The invitation ID to use in the request path",
  },

  {
    displayName: "Survey ID",
    name: "getsurvey_p_survey_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurvey"],
      },
    },
    description: "The survey ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getsurveys_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveys"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getsurveys_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsurveys"],
        getsurveys_return_all: [false],
      },
    },
  },

  {
    displayName: "Client ID",
    name: "openfinanceaccount_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["openfinanceaccount"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Note ID",
    name: "pinnote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["pinnote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "reopenfinanceaccount_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["reopenfinanceaccount"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "unarchiveclient_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveclient"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Cohort ID",
    name: "unarchivecohort_p_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivecohort"],
      },
    },
    description: "The cohort ID to use in the request path",
  },

  {
    displayName: "Note ID",
    name: "unpinnote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unpinnote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "updateclient_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclient"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_137",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclient"],
      },
    },
    options: [
      {
        displayName: "Auth Rep",
        name: "updateclient_b_auth_rep",
        type: "json",
        default: "{}",
        description:
          "Use auth_reps. Reads and writes the client's first authorised representative, by the order they were added. Cannot be sent alongside a populated auth_reps.",
      },
      {
        displayName: "Auth Reps",
        name: "updateclient_b_auth_reps",
        type: "json",
        default: "[]",
        description:
          "List of authorised representatives to associate to this client. Sending a profile already recorded as a representative updates that representative rather than adding another.",
      },
      {
        displayName: "Billing Recipients",
        name: "updateclient_b_billing_recipients",
        type: "json",
        default: "[]",
        description: "List of billing recipients to associate to this client",
      },
      {
        displayName: "Care Management Price Cents",
        name: "updateclient_b_care_management_price_cents",
        type: "number",
        default: 0,
        description:
          "(Optional) If not provided, it uses the default care management price cents",
      },
      {
        displayName: "Chsp Service IDs",
        name: "updateclient_b_chsp_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the chsp Service IDs",
      },
      {
        displayName: "Commenced On",
        name: "updateclient_b_commenced_on",
        type: "dateTime",
        default: "",
        description:
          "The date the client will start receiving services. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Community ID",
        name: "updateclient_b_community_id",
        type: "number",
        default: 0,
        description: "Use community_ids",
      },
      {
        displayName: "Community IDs",
        name: "updateclient_b_community_ids",
        type: "json",
        default: "[]",
        description: "Community IDs to associate to this client",
      },
      {
        displayName: "Custom Attributes",
        name: "updateclient_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this client",
      },
      {
        displayName: "Emergency Contact",
        name: "updateclient_b_emergency_contact",
        type: "json",
        default: "{}",
        description:
          "Use emergency_contacts. Reads and writes the client's first emergency contact, by the order they were added. Cannot be sent alongside a populated emergency_contacts.",
      },
      {
        displayName: "Emergency Contacts",
        name: "updateclient_b_emergency_contacts",
        type: "json",
        default: "[]",
        description:
          "List of emergency contacts to associate to this client. Sending a profile already recorded as an emergency contact updates that contact rather than adding another.",
      },
      {
        displayName: "Funder",
        name: "updateclient_b_funder",
        type: "json",
        default: "{}",
        description:
          "The client's funder. funding_scheme can be left out when the client already has a funding scheme. For a client without one, send funding_scheme.scheme_type with the funder.",
      },
      {
        displayName: "Hcp Package Levels",
        name: "updateclient_b_hcp_package_levels",
        type: "json",
        default: "[]",
        description:
          "Required if the client's funding scheme is HCP. Each entry must not overlap its dates (e.g. level 1 effective date to expiry date cannot overlap with level 2 effective date to expiry date).",
      },
      {
        displayName: "Matching Preference IDs",
        name: "updateclient_b_matching_preference_ids",
        type: "json",
        default: "[]",
        description: "The matching preference IDs to associate to this client",
      },
      {
        displayName: "Next Review On",
        name: "updateclient_b_next_review_on",
        type: "dateTime",
        default: "",
        description:
          "The date the client's care plan should be reviewed. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Package Management Price Cents",
        name: "updateclient_b_package_management_price_cents",
        type: "number",
        default: 0,
        description:
          "If not provided, it uses the default package management price cents. If the client does not get charged package management fee, then send this field as null.",
      },
      {
        displayName: "Payment Frequency",
        name: "updateclient_b_payment_frequency",
        type: "options",
        default: "annual",
        options: [
          {
            name: "Annual",
            value: "annual",
          },
          {
            name: "Daily",
            value: "daily",
          },
          {
            name: "Not Applicable",
            value: "not_applicable",
          },
          {
            name: "Twelve Weekly",
            value: "twelve_weekly",
          },
          {
            name: "Weekly",
            value: "weekly",
          },
        ],
        description:
          "(Optional) If not provided, it uses the default package management price cents",
      },
      {
        displayName: "Plan ID",
        name: "updateclient_b_plan_id",
        type: "number",
        default: 0,
        description: "The plan ID to associate to this client",
      },
      {
        displayName: "Primary Contact",
        name: "updateclient_b_primary_contact",
        type: "boolean",
        default: false,
        description:
          "Whether when set to true, will designate the client as their own primary contact, default is false. There can only be one primary contact set.",
      },
      {
        displayName: "Profile ID",
        name: "updateclient_b_profile_id",
        type: "number",
        default: 0,
        description:
          "Allows attaching a profile to the client if the client was created through the UI without one. If there is an existing profile, this field is ignored.",
      },
      {
        displayName: "Requisite IDs",
        name: "updateclient_b_requisite_ids",
        type: "json",
        default: "[]",
        description: "Sets the requisite IDs",
      },
      {
        displayName: "Service IDs",
        name: "updateclient_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Sharers",
        name: "updateclient_b_sharers",
        type: "json",
        default: "[]",
        description: "List of sharers to associate to this client",
      },
      {
        displayName: "Signed Up On",
        name: "updateclient_b_signed_up_on",
        type: "dateTime",
        default: "",
        description: "The date the client signed up. Format: YYYY-MM-DD.",
      },
      {
        displayName: "Supplement And Fees",
        name: "updateclient_b_supplement_and_fees",
        type: "json",
        default: "[]",
        description:
          "Supplement and fees are important for HCP clients. Right now it accepts ITFs only and will soon be extended to accept all types of supplement and fees provided by HCP. Entries for the same supplement or fee should not overlap dates with each other.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updateclientfunder_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfunder"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Funder ID",
    name: "updateclientfunder_p_funder_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfunder"],
      },
    },
    description: "The funder ID to use in the request path",
  },

  {
    displayName: "Funding Scheme",
    name: "updateclientfunder_b_funding_scheme",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfunder"],
      },
    },
    description: "Sets the funding Scheme",
  },

  {
    displayName: "Client ID",
    name: "updateclientfundingscheme_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfundingscheme"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Funding Scheme ID",
    name: "updateclientfundingscheme_p_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfundingscheme"],
      },
    },
    description: "The funding Scheme ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_154",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientfundingscheme"],
      },
    },
    options: [
      {
        displayName: "Brokerage Hcp Approved Level",
        name: "updateclientfundingscheme_b_brokerage_hcp_approved_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[Brokerage HCP] [optional] Deprecated: use brokerage_sah_approved_level instead",
      },
      {
        displayName: "Brokerage Hcp Assigned Level",
        name: "updateclientfundingscheme_b_brokerage_hcp_assigned_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[Brokerage HCP] [optional] Deprecated: use brokerage_sah_assigned_level instead",
      },
      {
        displayName: "Brokerage Sah Approved Level",
        name: "updateclientfundingscheme_b_brokerage_sah_approved_level",
        type: "options",
        default: "sah_classification_1",
        options: [
          {
            name: "Sah Classification 1",
            value: "sah_classification_1",
          },
          {
            name: "Sah Classification 2",
            value: "sah_classification_2",
          },
          {
            name: "Sah Classification 3",
            value: "sah_classification_3",
          },
          {
            name: "Sah Classification 4",
            value: "sah_classification_4",
          },
          {
            name: "Sah Classification 5",
            value: "sah_classification_5",
          },
          {
            name: "Sah Classification 6",
            value: "sah_classification_6",
          },
          {
            name: "Sah Classification 7",
            value: "sah_classification_7",
          },
          {
            name: "Sah Classification 8",
            value: "sah_classification_8",
          },
          {
            name: "Transitioned Hcp Level 1",
            value: "transitioned_hcp_level_1",
          },
          {
            name: "Transitioned Hcp Level 2",
            value: "transitioned_hcp_level_2",
          },
          {
            name: "Transitioned Hcp Level 3",
            value: "transitioned_hcp_level_3",
          },
          {
            name: "Transitioned Hcp Level 4",
            value: "transitioned_hcp_level_4",
          },
        ],
        description: "[Brokerage HCP] [optional]",
      },
      {
        displayName: "Brokerage Sah Assigned Level",
        name: "updateclientfundingscheme_b_brokerage_sah_assigned_level",
        type: "options",
        default: "sah_classification_1",
        options: [
          {
            name: "Sah Classification 1",
            value: "sah_classification_1",
          },
          {
            name: "Sah Classification 2",
            value: "sah_classification_2",
          },
          {
            name: "Sah Classification 3",
            value: "sah_classification_3",
          },
          {
            name: "Sah Classification 4",
            value: "sah_classification_4",
          },
          {
            name: "Sah Classification 5",
            value: "sah_classification_5",
          },
          {
            name: "Sah Classification 6",
            value: "sah_classification_6",
          },
          {
            name: "Sah Classification 7",
            value: "sah_classification_7",
          },
          {
            name: "Sah Classification 8",
            value: "sah_classification_8",
          },
          {
            name: "Transitioned Hcp Level 1",
            value: "transitioned_hcp_level_1",
          },
          {
            name: "Transitioned Hcp Level 2",
            value: "transitioned_hcp_level_2",
          },
          {
            name: "Transitioned Hcp Level 3",
            value: "transitioned_hcp_level_3",
          },
          {
            name: "Transitioned Hcp Level 4",
            value: "transitioned_hcp_level_4",
          },
        ],
        description: "[Brokerage HCP] [optional]",
      },
      {
        displayName: "Chsp Aboriginal Or Torres Strait Islander Origin Code",
        name: "updateclientfundingscheme_b_chsp_aboriginal_or_torres_strait_islander_origin_code",
        type: "options",
        default: "ABORIGINAL",
        options: [
          {
            name: "Aboriginal",
            value: "ABORIGINAL",
          },
          {
            name: "Both",
            value: "BOTH",
          },
          {
            name: "No",
            value: "NO",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Torres Strait Islander",
            value: "TSI",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Ac Number",
        name: "updateclientfundingscheme_b_chsp_ac_number",
        type: "string",
        default: "",
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Accommodation Type Code",
        name: "updateclientfundingscheme_b_chsp_accommodation_type_code",
        type: "options",
        default: "BOARDING",
        options: [
          {
            name: "Boarding",
            value: "BOARDING",
          },
          {
            name: "Client Owned",
            value: "CLIENTOWNED",
          },
          {
            name: "Community",
            value: "COMMUNITY",
          },
          {
            name: "Institution",
            value: "INSTITUTION",
          },
          {
            name: "Living Unit",
            value: "LIVINGUNIT",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Other",
            value: "OTHER",
          },
          {
            name: "Private Rental",
            value: "PRIVATERENTAL",
          },
          {
            name: "Public Rental",
            value: "PUBLICRENTAL",
          },
          {
            name: "Public Shelter",
            value: "PUBLICSHELTER",
          },
          {
            name: "Supported",
            value: "SUPPORTED",
          },
          {
            name: "Transition",
            value: "TRANSITION",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Client ID",
        name: "updateclientfundingscheme_b_chsp_client_id",
        type: "string",
        default: "",
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Consent To Provide Details",
        name: "updateclientfundingscheme_b_chsp_consent_to_provide_details",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Consented For Future Contacts",
        name: "updateclientfundingscheme_b_chsp_consented_for_future_contacts",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Country Of Birth Code",
        name: "updateclientfundingscheme_b_chsp_country_of_birth_code",
        type: "string",
        default: "0000",
        description: "[CHSP] [required] Four-digit CHSP country of birth code",
      },
      {
        displayName: "Chsp Disabilities",
        name: "updateclientfundingscheme_b_chsp_disabilities",
        type: "json",
        default: "[]",
        description: "[CHSP] required if chsp_has_disabilities is true",
      },
      {
        displayName: "Chsp Dva Card Status Code",
        name: "updateclientfundingscheme_b_chsp_dva_card_status_code",
        type: "options",
        default: "GOLD",
        options: [
          {
            name: "Gold",
            value: "GOLD",
          },
          {
            name: "No DVA Card",
            value: "NODVA",
          },
          {
            name: "Orange",
            value: "ORANGE",
          },
          {
            name: "White",
            value: "WHITE",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Family Name",
        name: "updateclientfundingscheme_b_chsp_family_name",
        type: "string",
        default: "",
        description:
          "[CHSP] required if chsp_consent_to_provide_details is true",
      },
      {
        displayName: "Chsp Gender Code",
        name: "updateclientfundingscheme_b_chsp_gender_code",
        type: "options",
        default: "FEMALE",
        options: [
          {
            name: "Female",
            value: "FEMALE",
          },
          {
            name: "Male",
            value: "MALE",
          },
          {
            name: "Non-Binary",
            value: "NONBINARY",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Other",
            value: "OTHER",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Given Name",
        name: "updateclientfundingscheme_b_chsp_given_name",
        type: "string",
        default: "",
        description:
          "[CHSP] required if chsp_consent_to_provide_details is true",
      },
      {
        displayName: "Chsp Has Carer",
        name: "updateclientfundingscheme_b_chsp_has_carer",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Has Disabilities",
        name: "updateclientfundingscheme_b_chsp_has_disabilities",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Household Composition Code",
        name: "updateclientfundingscheme_b_chsp_household_composition_code",
        type: "options",
        default: "COUPLE",
        options: [
          {
            name: "Couple",
            value: "COUPLE",
          },
          {
            name: "Family",
            value: "FAMILY",
          },
          {
            name: "Group",
            value: "GROUP",
          },
          {
            name: "Group 2",
            value: "GROUP2",
          },
          {
            name: "Homeless",
            value: "HOMELESS",
          },
          {
            name: "Not Stated",
            value: "NOTSTATED",
          },
          {
            name: "Single",
            value: "SINGLE",
          },
          {
            name: "Sole Parent",
            value: "SOLEPARENT",
          },
        ],
        description: "[CHSP] [required]",
      },
      {
        displayName: "Chsp Is Birth Date An Estimate",
        name: "updateclientfundingscheme_b_chsp_is_birth_date_an_estimate",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Is Using Pseudonym",
        name: "updateclientfundingscheme_b_chsp_is_using_pseudonym",
        type: "boolean",
        default: false,
        description: "Whether [CHSP] [required]",
      },
      {
        displayName: "Chsp Language Spoken At Home Code",
        name: "updateclientfundingscheme_b_chsp_language_spoken_at_home_code",
        type: "string",
        default: "0002",
        description: "[CHSP] [required] Four-digit CHSP language spoken at home code",
      },
      {
        displayName: "Custom Attributes",
        name: "updateclientfundingscheme_b_custom_attributes",
        type: "json",
        default: "[]",
        description: "List of custom attribute values to associate",
      },
      {
        displayName: "Custom Funding Scheme Type ID",
        name: "updateclientfundingscheme_b_custom_funding_scheme_type_id",
        type: "number",
        default: 0,
        description: "[Custom] [required]",
      },
      {
        displayName: "Dva Client File Number",
        name: "updateclientfundingscheme_b_dva_client_file_number",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Family Name",
        name: "updateclientfundingscheme_b_dva_family_name",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Gender",
        name: "updateclientfundingscheme_b_dva_gender",
        type: "options",
        default: "female",
        options: [
          {
            name: "Female",
            value: "female",
          },
          {
            name: "Indeterminate",
            value: "indeterminate",
          },
          {
            name: "Male",
            value: "male",
          },
          {
            name: "Unknown",
            value: "unknown",
          },
        ],
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva Given Name",
        name: "updateclientfundingscheme_b_dva_given_name",
        type: "string",
        default: "",
        description: "[DVA] [required]",
      },
      {
        displayName: "Dva White Card Condition",
        name: "updateclientfundingscheme_b_dva_white_card_condition",
        type: "string",
        default: "",
        description: "[DVA] required if dva_white_card_holder is true",
      },
      {
        displayName: "Dva White Card Holder",
        name: "updateclientfundingscheme_b_dva_white_card_holder",
        type: "boolean",
        default: false,
        description: "Whether [DVA] [optional]",
      },
      {
        displayName: "Funder ID",
        name: "updateclientfundingscheme_b_funder_id",
        type: "number",
        default: 0,
        description:
          "Profile ID of who pays for this client. Leave it empty for the funder of the company's funding scheme to pay.",
      },
      {
        displayName: "Hcp Ac Number",
        name: "updateclientfundingscheme_b_hcp_ac_number",
        type: "string",
        default: "",
        description:
          "[HCP] [required] Length is 10 digits and it starts with AC",
      },
      {
        displayName: "Hcp Approved Level",
        name: "updateclientfundingscheme_b_hcp_approved_level",
        type: "options",
        default: "1",
        options: [
          {
            name: "1",
            value: "1",
          },
          {
            name: "2",
            value: "2",
          },
          {
            name: "3",
            value: "3",
          },
          {
            name: "4",
            value: "4",
          },
        ],
        description:
          "[HCP] [required] Level that this client is approved for. Note: this can be different from the level that the client is currently assigned.",
      },
      {
        displayName: "Hcp Dhs Number",
        name: "updateclientfundingscheme_b_hcp_dhs_number",
        type: "string",
        default: "",
        description:
          "[HCP] [required] Length is 10 digits and it starts with 0",
      },
      {
        displayName: "Hcp Exit Date",
        name: "updateclientfundingscheme_b_hcp_exit_date",
        type: "dateTime",
        default: "",
        description:
          "[HCP] [optional] The package cessation date or the date the current provider stops providing care to a person. The current provider does not get a home care subsidy for the cessation day.",
      },
      {
        displayName: "Naps ID",
        name: "updateclientfundingscheme_b_naps_id",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The National Approved Provider System identifier. It has to be registered in Lookout for it to persist over the API. Contact your account manager to add a new NAPS ID.",
      },
      {
        displayName: "NDIS Next Plan Review At",
        name: "updateclientfundingscheme_b_ndis_next_plan_review_at",
        type: "dateTime",
        default: "",
        description: "[NDIS] [required]",
      },
      {
        displayName: "NDIS Number",
        name: "updateclientfundingscheme_b_ndis_number",
        type: "string",
        default: "",
        description: "[NDIS] [optional]",
      },
      {
        displayName: "NDIS Plan Type",
        name: "updateclientfundingscheme_b_ndis_plan_type",
        type: "options",
        default: "agency_managed",
        options: [
          {
            name: "Agency Managed",
            value: "agency_managed",
          },
          {
            name: "Plan Managed",
            value: "plan_managed",
          },
          {
            name: "Self Managed",
            value: "self_managed",
          },
        ],
        description: "[NDIS] [required]",
      },
      {
        displayName: "Sah Ac Number",
        name: "updateclientfundingscheme_b_sah_ac_number",
        type: "string",
        default: "",
        description:
          "[SAH] [required] Aged Care reference number. Length is 10 digits and it starts with AC.",
      },
      {
        displayName: "Sah Departure Date",
        name: "updateclientfundingscheme_b_sah_departure_date",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The date of the clients depature from care under Support at Home",
      },
      {
        displayName: "Sah Dhs Number",
        name: "updateclientfundingscheme_b_sah_dhs_number",
        type: "string",
        default: "",
        description:
          "[SAH] [required] Department of Human Services reference number. Length is 10 digits and it starts with 0.",
      },
      {
        displayName: "Sah Entry Date",
        name: "updateclientfundingscheme_b_sah_entry_date",
        type: "string",
        default: "",
        description:
          "[SAH] [optional] The date of the clients entry into care under Support at Home",
      },
      {
        displayName: "Scheme Type",
        name: "updateclientfundingscheme_b_scheme_type",
        type: "options",
        default: "brokerage_chsp",
        options: [
          {
            name: "Brokerage Chsp",
            value: "brokerage_chsp",
          },
          {
            name: "Brokerage Hcp",
            value: "brokerage_hcp",
          },
          {
            name: "Chsp",
            value: "chsp",
          },
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Cvs",
            value: "cvs",
          },
          {
            name: "Dva",
            value: "dva",
          },
          {
            name: "Hcp",
            value: "hcp",
          },
          {
            name: "NDIS",
            value: "ndis",
          },
          {
            name: "Private Funding",
            value: "private_funding",
          },
          {
            name: "Sah",
            value: "sah",
          },
          {
            name: "Vhc",
            value: "vhc",
          },
        ],
        description:
          "The type of funding scheme for this funder. The 'custom' funding scheme_type is only enabled for organisations that have opted in. Fields tagged with a scheme type, such as [SAH], apply only to that scheme type. A field tagged [required] must be present when scheme_type matches its tag. The brokerage_hcp scheme type is the Brokerage (SAH) scheme; the name is kept for API compatibility.",
      },
      {
        displayName: "Vhc Client File Number",
        name: "updateclientfundingscheme_b_vhc_client_file_number",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
      {
        displayName: "Vhc Family Name",
        name: "updateclientfundingscheme_b_vhc_family_name",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
      {
        displayName: "Vhc Given Name",
        name: "updateclientfundingscheme_b_vhc_given_name",
        type: "string",
        default: "",
        description: "[VHC] [required]",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updateclientleave_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientleave"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Leave ID",
    name: "updateclientleave_p_leave_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientleave"],
      },
    },
    description: "The leave ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_166",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientleave"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "updateclientleave_b_description",
        type: "string",
        default: "",
        description: "A note about the reason for the leave",
      },
      {
        displayName: "End Date",
        name: "updateclientleave_b_end_date",
        type: "dateTime",
        default: "",
        description:
          "The end date for the leave (leave blank for ongoing leave)",
      },
      {
        displayName: "Leave Type",
        name: "updateclientleave_b_leave_type",
        type: "options",
        default: "hospital",
        options: [
          {
            name: "Hospital",
            value: "hospital",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "Respite",
            value: "respite",
          },
          {
            name: "Transition Care",
            value: "transition_care",
          },
        ],
        description: "The type of leave being taken",
      },
      {
        displayName: "Other Type",
        name: "updateclientleave_b_other_type",
        type: "string",
        default: "",
        description: "If leave type is 'other', the type is specified here",
      },
      {
        displayName: "Start Date",
        name: "updateclientleave_b_start_date",
        type: "dateTime",
        default: "",
        description: "The start date for the leave",
      },
      {
        displayName: "Suspend Package",
        name: "updateclientleave_b_suspend_package",
        type: "boolean",
        default: false,
        description:
          "Whether to suspend the member's care package during the leave period",
      },
      {
        displayName: "Suspend Recurring Visits",
        name: "updateclientleave_b_suspend_recurring_visits",
        type: "boolean",
        default: false,
        description:
          "Whether to suspend recurring visits during the leave period",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updateclienttimetrackinglog_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclienttimetrackinglog"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Time Tracking Log ID",
    name: "updateclienttimetrackinglog_p_time_tracking_log_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclienttimetrackinglog"],
      },
    },
    description: "The time Tracking Log ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_175",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclienttimetrackinglog"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "updateclienttimetrackinglog_b_description",
        type: "string",
        default: "",
        description: "A description",
      },
      {
        displayName: "Duration In Minutes",
        name: "updateclienttimetrackinglog_b_duration_in_minutes",
        type: "number",
        default: 0,
        description:
          "The duration tracked in minutes (must be 15 minute increments)",
      },
      {
        displayName: "External System ID",
        name: "updateclienttimetrackinglog_b_external_system_id",
        type: "string",
        default: "",
        description:
          "Optional identifier to match this time tracking with another system",
      },
      {
        displayName: "No Charge",
        name: "updateclienttimetrackinglog_b_no_charge",
        type: "boolean",
        default: false,
        description:
          "Whether when true, the time is recorded but not billed, so no rate is required. Support at Home and NDIS only.",
      },
      {
        displayName: "Person Involved ID",
        name: "updateclienttimetrackinglog_b_person_involved_id",
        type: "number",
        default: 0,
        description:
          "The ID of the person involved (Member) in this time tracking. Generally the primary_member, but may other people who have roles.",
      },
      {
        displayName: "Rate ID",
        name: "updateclienttimetrackinglog_b_rate_id",
        type: "number",
        default: 0,
        description:
          "The ID of the rate (product) used to invoice this care management (Support at Home and NDIS only)",
      },
      {
        displayName: "Sah Funding Source",
        name: "updateclienttimetrackinglog_b_sah_funding_source",
        type: "string",
        default: "",
        description: "The Support at Home care management funding source",
      },
      {
        displayName: "Sah Service Type",
        name: "updateclienttimetrackinglog_b_sah_service_type",
        type: "string",
        default: "",
        description:
          "The Support at Home service type. Permitted values are care_management and nursing.",
      },
      {
        displayName: "Source ID",
        name: "updateclienttimetrackinglog_b_source_id",
        type: "number",
        default: 0,
        description: "The ID of the item you want to track time against",
      },
      {
        displayName: "Source Type",
        name: "updateclienttimetrackinglog_b_source_type",
        type: "options",
        default: "external_activity_item",
        options: [
          {
            name: "External Activity Item",
            value: "external_activity_item",
          },
          {
            name: "Focal Assessment",
            value: "focal_assessment",
          },
          {
            name: "Help Plan",
            value: "help_plan",
          },
          {
            name: "Membership Note",
            value: "membership_note",
          },
          {
            name: "Observation",
            value: "observation",
          },
          {
            name: "Ticket",
            value: "ticket",
          },
          {
            name: "Visit",
            value: "visit",
          },
        ],
        description: "The type of item you want to track time against",
      },
      {
        displayName: "Took Place On",
        name: "updateclienttimetrackinglog_b_took_place_on",
        type: "dateTime",
        default: "",
        description: "The date the tracked time took place on",
      },
    ],
  },

  {
    displayName: "Cohort ID",
    name: "updatecohort_p_cohort_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecohort"],
      },
    },
    description: "The cohort ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_192",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecohort"],
      },
    },
    options: [
      {
        displayName: "Name",
        name: "updatecohort_b_name",
        type: "string",
        default: "",
        description: "The name of the cohort",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updatefocalassessment_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatefocalassessment"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Focal Assessment ID",
    name: "updatefocalassessment_p_focal_assessment_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatefocalassessment"],
      },
    },
    description: "The focal Assessment ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_198",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatefocalassessment"],
      },
    },
    options: [
      {
        displayName: "Assessable",
        name: "updatefocalassessment_b_assessable",
        type: "json",
        default: "{}",
        description: "The attributes specific to this type of assessment",
      },
      {
        displayName: "Assessable Type",
        name: "updatefocalassessment_b_assessable_type",
        type: "options",
        default: "FocalAssessments::AbbeyPainScale",
        options: [
          {
            name: "Abbey Pain Scale",
            value: "FocalAssessments::AbbeyPainScale",
          },
          {
            name: "Braden Scale",
            value: "FocalAssessments::BradenScale",
          },
          {
            name: "CAM",
            value: "FocalAssessments::CAM",
          },
          {
            name: "Caregiver Strain Index",
            value: "FocalAssessments::CaregiverStrainIndex",
          },
          {
            name: "FRAT",
            value: "FocalAssessments::FRAT",
          },
          {
            name: "FROP-Com",
            value: "FocalAssessments::FROPCom",
          },
          {
            name: "Kessler",
            value: "FocalAssessments::Kessler",
          },
          {
            name: "Mini Nutritional Assessment",
            value: "FocalAssessments::MiniNutritional",
          },
          {
            name: "Norton Scale",
            value: "FocalAssessments::NortonScale",
          },
          {
            name: "PAS-C/D",
            value: "FocalAssessments::PASCD",
          },
        ],
        description: "The type of assessment",
      },
      {
        displayName: "Assessed At",
        name: "updatefocalassessment_b_assessed_at",
        type: "dateTime",
        default: "",
        description: "The date and time the assessment was completed",
      },
      {
        displayName: "Assessor ID",
        name: "updatefocalassessment_b_assessor_id",
        type: "number",
        default: 0,
        description:
          "The profile ID of the staff member who completed the assessment",
      },
      {
        displayName: "Help Plan Entry ID",
        name: "updatefocalassessment_b_help_plan_entry_id",
        type: "number",
        default: 0,
        description:
          "The ID of the help plan (care plan) entry to be associated with the assessment",
      },
      {
        displayName: "Incident ID",
        name: "updatefocalassessment_b_incident_id",
        type: "number",
        default: 0,
        description:
          "The ID of the incident to be associated with the assessment",
      },
      {
        displayName: "Review At",
        name: "updatefocalassessment_b_review_at",
        type: "dateTime",
        default: "",
        description: "The date and time the assessment will be due for review",
      },
      {
        displayName: "Ticket ID",
        name: "updatefocalassessment_b_ticket_id",
        type: "number",
        default: 0,
        description:
          "The ID of the ticket to be associated with the assessment",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updatehelpplanentry_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanentry"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Entry ID",
    name: "updatehelpplanentry_p_entry_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanentry"],
      },
    },
    description: "The entry ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_160",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanentry"],
      },
    },
    options: [
      {
        displayName: "Content",
        name: "updatehelpplanentry_b_content",
        type: "string",
        default: "",
        description: "The main content of the entry",
      },
      {
        displayName: "Position",
        name: "updatehelpplanentry_b_position",
        type: "number",
        default: 0,
        description:
          "The entries in a category will be ordered using this field. This is currently reflected in the UI only.",
      },
      {
        displayName: "Title",
        name: "updatehelpplanentry_b_title",
        type: "string",
        default: "",
        description: "The title of the entry",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "updatehelpplanrisk_p_client_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanrisk"],
      },
    },
    description: "The client ID to use in the request path",
  },

  {
    displayName: "Risk ID",
    name: "updatehelpplanrisk_p_risk_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanrisk"],
      },
    },
    description: "The risk ID to use in the request path",
  },

  {
    displayName: "Data",
    name: "updatehelpplanrisk_b_data",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatehelpplanrisk"],
      },
    },
    description:
      "Risk category cannot be changed after creation. risk_category_id is ignored on update.",
  },

  {
    displayName: "Note ID",
    name: "updatenote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatenote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_128",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatenote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "updatenote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "updatenote_b_content",
        type: "string",
        default: "",
        description: "The body content for the note. HTML markup is accepted.",
      },
      {
        displayName: "Pinned",
        name: "updatenote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the client's notebook in lookout",
      },
      {
        displayName: "Shared",
        name: "updatenote_b_shared",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be visible to the Member, their loved ones (with an account), and their current Helpers",
      },
      {
        displayName: "Subscriber IDs",
        name: "updatenote_b_subscriber_ids",
        type: "json",
        default: "[]",
        description:
          "Profile IDs related to this membership that should be notified when this note is created or updated",
      },
      {
        displayName: "Tag IDs",
        name: "updatenote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
      {
        displayName: "Ticket ID",
        name: "updatenote_b_ticket_id",
        type: "number",
        default: 0,
        description: "The ID of the ticket this note relates to",
      },
      {
        displayName: "Title",
        name: "updatenote_b_title",
        type: "string",
        default: "",
        description: "The title for the note",
      },
    ],
  },
];
