import type { INodeProperties } from "n8n-workflow";

const resource = "workforceCompliance";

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
        name: "Archive Requisite",
        value: "archiverequisite",
        action: "Archive requisite",
      },
      {
        name: "Archive Third Party Provider Rate",
        value: "archivethirdpartyproviderrate",
        action: "Archive third party provider rate",
      },
      {
        name: "Archive Verification",
        value: "archiveverification",
        action: "Archive verification",
      },
      {
        name: "Archive Verification File Type",
        value: "archiveverificationfiletype",
        action: "Archive verification file type",
      },
      {
        name: "Archive Worker",
        value: "archiveworker",
        action: "Archive worker",
      },
      {
        name: "Create A New Award Agreement",
        value: "createawardagreement",
        action: "Create a new award agreement",
      },
      {
        name: "Create A Shift",
        value: "createshift",
        action: "Create a shift",
      },
      {
        name: "Create Availability For A Worker",
        value: "createworkeravailability",
        action: "Create availability for a worker",
      },
      {
        name: "Create Award Break",
        value: "createawardbreak",
        action: "Create award break",
      },
      {
        name: "Create Award Classification",
        value: "createawardclassification",
        action: "Create award classification",
      },
      {
        name: "Create Award Rule",
        value: "createawardrule",
        action: "Create award rule",
      },
      {
        name: "Create Break",
        value: "createbreak",
        action: "Create break",
      },
      {
        name: "Create Matching Preference",
        value: "creatematchingpreference",
        action: "Create matching preference",
      },
      {
        name: "Create Matching Preference Category",
        value: "creatematchingpreferencecategory",
        action: "Create matching preference category",
      },
      {
        name: "Create New Award",
        value: "createaward",
        action: "Create new award",
      },
      {
        name: "Create New Award Stream",
        value: "createawardstream",
        action: "Create new award stream",
      },
      {
        name: "Create New Award Version",
        value: "createawardversion",
        action: "Create new award version",
      },
      {
        name: "Create Note For A Worker",
        value: "createworkernote",
        action: "Create note for a worker",
      },
      {
        name: "Create Rates For A Worker",
        value: "createworkerrate",
        action: "Create rates for a worker",
      },
      {
        name: "Create Requisite",
        value: "createrequisite",
        action: "Create requisite",
      },
      {
        name: "Create Roster Item",
        value: "createrosteritem",
        action: "Create roster item",
      },
      {
        name: "Create Third Party Provider Rate",
        value: "createthirdpartyproviderrate",
        action: "Create third party provider rate",
      },
      {
        name: "Create Verification",
        value: "createverification",
        action: "Create verification",
      },
      {
        name: "Create Verification File Type",
        value: "createverificationfiletype",
        action: "Create verification file type",
      },
      {
        name: "Create Verifications For A Worker",
        value: "createworkerverification",
        action: "Create verifications for a worker",
      },
      {
        name: "Create Worker",
        value: "createworker",
        action: "Create worker",
      },
      {
        name: "Create Worker Leave",
        value: "createworkerleave",
        action: "Create worker leave",
      },
      {
        name: "Create Worker Note",
        value: "createworkersnote",
        action: "Create worker note",
      },
      {
        name: "Create Worker Verification File",
        value: "createverificationfile",
        action: "Create worker verification file",
      },
      {
        name: "Delete Award Break",
        value: "deleteawardbreak",
        action: "Delete award break",
      },
      {
        name: "Delete Award Stream",
        value: "deleteawardstream",
        action: "Delete award stream",
      },
      {
        name: "Delete Break",
        value: "deletebreak",
        action: "Delete break",
      },
      {
        name: "Delete Matching Preference",
        value: "deletematchingpreference",
        action: "Delete matching preference",
      },
      {
        name: "Delete Roster Item",
        value: "deleterosteritem",
        action: "Delete roster item",
      },
      {
        name: "Delete Shift",
        value: "deleteshift",
        action: "Delete shift",
      },
      {
        name: "Delete Third Party Provider Rate",
        value: "deletethirdpartyproviderrate",
        action: "Delete third party provider rate",
      },
      {
        name: "Delete Worker Leave",
        value: "deleteworkerleave",
        action: "Delete worker leave",
      },
      {
        name: "Delete Worker Note",
        value: "deleteworkernote",
        action: "Delete worker note",
      },
      {
        name: "Delete Worker Verification",
        value: "deleteworkerverification",
        action: "Delete worker verification",
      },
      {
        name: "Invite Worker To The Supplier Portal",
        value: "inviteworkertosupplierportal",
        action: "Invite worker to the supplier portal",
      },
      {
        name: "List All Matching Preference Categories",
        value: "getmatchingpreferencecategories",
        action: "List all matching preference categories",
      },
      {
        name: "List All Matching Preferences",
        value: "getmatchingpreferences",
        action: "List all matching preferences",
      },
      {
        name: "List All Notes From A Worker",
        value: "getworkernotes",
        action: "List all notes from a worker",
      },
      {
        name: "List All Requisites",
        value: "getrequisites",
        action: "List all requisites",
      },
      {
        name: "List All Verification File Types",
        value: "getverificationfiletypes",
        action: "List all verification file types",
      },
      {
        name: "List All Verifications",
        value: "getverifications",
        action: "List all verifications",
      },
      {
        name: "List All Verifications From A Worker",
        value: "getworkerverifications",
        action: "List all verifications from a worker",
      },
      {
        name: "List All Worker Leave",
        value: "getworkerleaves",
        action: "List all worker leave",
      },
      {
        name: "List All Workers",
        value: "getworkers",
        action: "List all workers",
      },
      {
        name: "List Award Agreements",
        value: "getawardagreements",
        action: "List award agreements",
      },
      {
        name: "List Award Breaks",
        value: "getawardbreaks",
        action: "List award breaks",
      },
      {
        name: "List Award Classifications",
        value: "getawardclassifications",
        action: "List award classifications",
      },
      {
        name: "List Award Rules",
        value: "getawardrules",
        action: "List award rules",
      },
      {
        name: "List Award Streams",
        value: "getawardstreams",
        action: "List award streams",
      },
      {
        name: "List Award Versions",
        value: "getawardversions",
        action: "List award versions",
      },
      {
        name: "List Awards",
        value: "getawards",
        action: "List awards",
      },
      {
        name: "List Worker Verifications",
        value: "getallworkerverifications",
        action: "List worker verifications",
      },
      {
        name: "List Workers Notes",
        value: "getworkersnotes",
        action: "List workers notes",
      },
      {
        name: "Retrieve Award",
        value: "showaward",
        action: "Retrieve award",
      },
      {
        name: "Retrieve Award Agreement",
        value: "showawardagreement",
        action: "Retrieve award agreement",
      },
      {
        name: "Retrieve Award Break",
        value: "showawardbreak",
        action: "Retrieve award break",
      },
      {
        name: "Retrieve Award Classification",
        value: "showawardclassification",
        action: "Retrieve award classification",
      },
      {
        name: "Retrieve Award Rule",
        value: "showawardrule",
        action: "Retrieve award rule",
      },
      {
        name: "Retrieve Award Version",
        value: "showawardversion",
        action: "Retrieve award version",
      },
      {
        name: "Retrieve Break",
        value: "getbreak",
        action: "Retrieve break",
      },
      {
        name: "Retrieve Breaks For A Worker",
        value: "getworkerbreaks",
        action: "Retrieve breaks for a worker",
      },
      {
        name: "Retrieve Clients From A Worker",
        value: "getworkerclients",
        action: "Retrieve clients from a worker",
      },
      {
        name: "Retrieve Matching Preference Category",
        value: "getmatchingpreferencecategory",
        action: "Retrieve matching preference category",
      },
      {
        name: "Retrieve Roster Item",
        value: "getrosteritem",
        action: "Retrieve roster item",
      },
      {
        name: "Retrieve Roster Items For A Worker",
        value: "getworkerrosteritems",
        action: "Retrieve roster items for a worker",
      },
      {
        name: "Retrieve Shift",
        value: "getshift",
        action: "Retrieve shift",
      },
      {
        name: "Retrieve Shifts For A Worker",
        value: "getworkershifts",
        action: "Retrieve shifts for a worker",
      },
      {
        name: "Retrieve Third Party Provider Rate",
        value: "getthirdpartyproviderrate",
        action: "Retrieve third party provider rate",
      },
      {
        name: "Retrieve Third Party Provider Rates For A Worker",
        value: "getworkerthirdpartyproviderrates",
        action: "Retrieve third party provider rates for a worker",
      },
      {
        name: "Retrieve Worker",
        value: "getworker",
        action: "Retrieve worker",
      },
      {
        name: "Retrieve Worker Availability",
        value: "getworkeravailability",
        action: "Retrieve worker availability",
      },
      {
        name: "Retrieve Worker Note",
        value: "getworkernote",
        action: "Retrieve worker note",
      },
      {
        name: "Retrieve Worker Verification",
        value: "getworkerverification",
        action: "Retrieve worker verification",
      },
      {
        name: "Show Award Stream",
        value: "showawardstream",
        action: "Show award stream",
      },
      {
        name: "Unarchive Requisite",
        value: "unarchiverequisite",
        action: "Unarchive requisite",
      },
      {
        name: "Unarchive Third Party Provider Rate",
        value: "unarchivethirdpartyproviderrate",
        action: "Unarchive third party provider rate",
      },
      {
        name: "Unarchive Verification",
        value: "unarchiveverification",
        action: "Unarchive verification",
      },
      {
        name: "Unarchive Verification File Type",
        value: "unarchiveverificationfiletype",
        action: "Unarchive verification file type",
      },
      {
        name: "Unarchive Worker",
        value: "unarchiveworker",
        action: "Unarchive worker",
      },
      {
        name: "Update A Rate For A Worker",
        value: "updateworkerrate",
        action: "Update a rate for a worker",
      },
      {
        name: "Update Award",
        value: "updateaward",
        action: "Update award",
      },
      {
        name: "Update Award Break",
        value: "updateawardbreak",
        action: "Update award break",
      },
      {
        name: "Update Award Classification",
        value: "updateawardclassification",
        action: "Update award classification",
      },
      {
        name: "Update Award Rule",
        value: "updateawardrule",
        action: "Update award rule",
      },
      {
        name: "Update Award Stream",
        value: "updateawardstream",
        action: "Update award stream",
      },
      {
        name: "Update Award Version",
        value: "updateawardversion",
        action: "Update award version",
      },
      {
        name: "Update Break",
        value: "updatebreak",
        action: "Update break",
      },
      {
        name: "Update Requisite",
        value: "updaterequisite",
        action: "Update requisite",
      },
      {
        name: "Update Roster Item",
        value: "updaterosteritem",
        action: "Update roster item",
      },
      {
        name: "Update Shift",
        value: "updateshift",
        action: "Update shift",
      },
      {
        name: "Update Third Party Provider Rate",
        value: "updatethirdpartyproviderrate",
        action: "Update third party provider rate",
      },
      {
        name: "Update Verification",
        value: "updateverification",
        action: "Update verification",
      },
      {
        name: "Update Verification File Type",
        value: "updateverificationfiletype",
        action: "Update verification file type",
      },
      {
        name: "Update Worker",
        value: "updateworker",
        action: "Update worker",
      },
      {
        name: "Update Worker Leave",
        value: "updateworkerleave",
        action: "Update worker leave",
      },
      {
        name: "Update Worker Note",
        value: "updateworkernote",
        action: "Update worker note",
      },
      {
        name: "Update Worker Verification",
        value: "updateworkerverification",
        action: "Update worker verification",
      },
    ],
    default: "archiverequisite",
  },

  {
    displayName: "Requisite ID",
    name: "archiverequisite_p_requisite_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiverequisite"],
      },
    },
    description: "The requisite ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiverequisite_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiverequisite"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Worker ID",
    name: "archivethirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivethirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Third Party Provider Rate ID",
    name: "archivethirdpartyproviderrate_p_third_party_provider_rate_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivethirdpartyproviderrate"],
      },
    },
    description: "The third Party Provider Rate ID to use in the request path",
  },

  {
    displayName: "Verification ID",
    name: "archiveverification_p_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveverification"],
      },
    },
    description: "The verification ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveverification_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveverification"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Verification File Type ID",
    name: "archiveverificationfiletype_p_verification_file_type_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveverificationfiletype"],
      },
    },
    description: "The verification File Type ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveverificationfiletype_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveverificationfiletype"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Worker ID",
    name: "archiveworker_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveworker"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveworker_b_archived_at",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveworker"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Archive Reason ID",
    name: "archiveworker_b_archive_reason_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveworker"],
      },
    },
    description: "Archive reason ID to associate to this visit",
  },

  {
    displayName: "Additional Fields",
    name: "fields_549",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveworker"],
      },
    },
    options: [
      {
        displayName: "Archive Reason",
        name: "archiveworker_b_archive_reason",
        type: "options",
        default: "resigned_completed_study",
        options: [
          {
            name: "Resigned Completed Study",
            value: "resigned_completed_study",
          },
          {
            name: "Resigned Extended Leave",
            value: "resigned_extended_leave",
          },
          {
            name: "Resigned Found Full Time",
            value: "resigned_found_full_time",
          },
          {
            name: "Resigned Found Higher Paid Job",
            value: "resigned_found_higher_paid_job",
          },
          {
            name: "Resigned Industry Change",
            value: "resigned_industry_change",
          },
          {
            name: "Resigned Maternity Leave",
            value: "resigned_maternity_leave",
          },
          {
            name: "Resigned Not Contractor",
            value: "resigned_not_contractor",
          },
          {
            name: "Resigned Other",
            value: "resigned_other",
          },
          {
            name: "Resigned Paternity Leave",
            value: "resigned_paternity_leave",
          },
          {
            name: "Resigned Platform Problems",
            value: "resigned_platform_problems",
          },
          {
            name: "Resigned Relocating",
            value: "resigned_relocating",
          },
          {
            name: "Resigned Retiring",
            value: "resigned_retiring",
          },
          {
            name: "Resigned Wants Career Advancement",
            value: "resigned_wants_career_advancement",
          },
          {
            name: "Resigned Wants Full Time",
            value: "resigned_wants_full_time",
          },
          {
            name: "Resigned Wants More Hours",
            value: "resigned_wants_more_hours",
          },
          {
            name: "Resigned Wants More Money",
            value: "resigned_wants_more_money",
          },
          {
            name: "Resigned Wants Regular Hours",
            value: "resigned_wants_regular_hours",
          },
          {
            name: "Scim Group Staffers Disabled",
            value: "scim_group_staffers_disabled",
          },
          {
            name: "Terminated Breach Of Terms",
            value: "terminated_breach_of_terms",
          },
          {
            name: "Terminated Didnt Meet Standards",
            value: "terminated_didnt_meet_standards",
          },
          {
            name: "Terminated Other",
            value: "terminated_other",
          },
          {
            name: "Terminated Related Ciminal Offence",
            value: "terminated_related_ciminal_offence",
          },
          {
            name: "Terminated Unreasonable Expectations",
            value: "terminated_unreasonable_expectations",
          },
          {
            name: "Terminated Unrelated Ciminal Offence",
            value: "terminated_unrelated_ciminal_offence",
          },
        ],
        description: "Use archive_reason_id",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createaward_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createaward"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Additional Fields",
    name: "fields_451",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createaward"],
      },
    },
    options: [
      {
        displayName: "Period Frequency",
        name: "createaward_b_period_frequency",
        type: "options",
        default: "fortnightly",
        options: [
          {
            name: "Fortnightly",
            value: "fortnightly",
          },
          {
            name: "Four Weekly",
            value: "four_weekly",
          },
          {
            name: "Weekly",
            value: "weekly",
          },
        ],
        description: "Sets the period Frequency",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "createawardagreement_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardagreement"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "createawardagreement_b_worker_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardagreement"],
      },
    },
    description: "Sets the worker ID",
  },

  {
    displayName: "Level",
    name: "createawardagreement_b_level",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardagreement"],
      },
    },
    description: "Sets the level",
  },

  {
    displayName: "Begins On",
    name: "createawardagreement_b_begins_on",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardagreement"],
      },
    },
    description: "Sets the begins On",
  },

  {
    displayName: "Additional Fields",
    name: "fields_455",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardagreement"],
      },
    },
    options: [
      {
        displayName: "Award Stream ID",
        name: "createawardagreement_b_award_stream_id",
        type: "number",
        default: 0,
        description: "Sets the award Stream ID",
      },
      {
        displayName: "Higher Duties",
        name: "createawardagreement_b_higher_duties",
        type: "json",
        default: "[]",
        description: "Sets the higher Duties",
      },
      {
        displayName: "Pay Point",
        name: "createawardagreement_b_pay_point",
        type: "number",
        default: 0,
        description: "Sets the pay Point",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "createawardbreak_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "createawardbreak_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Description",
    name: "createawardbreak_b_description",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    description: "Sets the description",
  },

  {
    displayName: "Duration In Minutes",
    name: "createawardbreak_b_duration_in_minutes",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    description: "Sets the duration In Minutes",
  },

  {
    displayName: "Applies After In Minutes",
    name: "createawardbreak_b_applies_after_in_minutes",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    description: "Sets the applies After In Minutes",
  },

  {
    displayName: "Additional Fields",
    name: "fields_458",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardbreak"],
      },
    },
    options: [
      {
        displayName: "Employee Types",
        name: "createawardbreak_b_employee_types",
        type: "json",
        default: "[]",
        description: "Sets the employee Types",
      },
      {
        displayName: "Paid",
        name: "createawardbreak_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "createawardclassification_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardclassification"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "createawardclassification_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardclassification"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Level",
    name: "createawardclassification_b_level",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardclassification"],
      },
    },
    description: "Sets the level",
  },

  {
    displayName: "Hourly Rate Cents",
    name: "createawardclassification_b_hourly_rate_cents",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardclassification"],
      },
    },
    description: "Sets the hourly Rate Cents",
  },

  {
    displayName: "Additional Fields",
    name: "fields_463",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardclassification"],
      },
    },
    options: [
      {
        displayName: "Award Stream ID",
        name: "createawardclassification_b_award_stream_id",
        type: "number",
        default: 0,
        description: "Sets the award Stream ID",
      },
      {
        displayName: "Name",
        name: "createawardclassification_b_name",
        type: "string",
        default: "",
        description: "Sets the name",
      },
      {
        displayName: "Pay Point",
        name: "createawardclassification_b_pay_point",
        type: "number",
        default: 0,
        description: "Sets the pay Point",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "createawardrule_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrule"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "createawardrule_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrule"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "createawardrule_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrule"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Additional Fields",
    name: "fields_467",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrule"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "createawardrule_b_created_at",
        type: "string",
        default: "",
        description: "Sets the created At",
      },
      {
        displayName: "Description",
        name: "createawardrule_b_description",
        type: "string",
        default: "",
        description: "Sets the description",
      },
      {
        displayName: "Employee Types",
        name: "createawardrule_b_employee_types",
        type: "json",
        default: "[]",
        description: "Sets the employee Types",
      },
      {
        displayName: "Inputs",
        name: "createawardrule_b_inputs",
        type: "json",
        default: "[]",
        description: "Sets the inputs",
      },
      {
        displayName: "Output Type",
        name: "createawardrule_b_output_type",
        type: "options",
        default: "adjustment",
        options: [
          {
            name: "Adjustment",
            value: "adjustment",
          },
          {
            name: "Allowance",
            value: "allowance",
          },
          {
            name: "Loading",
            value: "loading",
          },
          {
            name: "Penalty",
            value: "penalty",
          },
        ],
        description: "Sets the output Type",
      },
      {
        displayName: "Output Unit",
        name: "createawardrule_b_output_unit",
        type: "string",
        default: "",
        description: "Sets the output Unit",
      },
      {
        displayName: "Output Value",
        name: "createawardrule_b_output_value",
        type: "number",
        default: 0,
        description: "Sets the output Value",
      },
      {
        displayName: "Updated At",
        name: "createawardrule_b_updated_at",
        type: "string",
        default: "",
        description: "Sets the updated At",
      },
      {
        displayName: "Warning",
        name: "createawardrule_b_warning",
        type: "options",
        default: "adjustment",
        options: [
          {
            name: "Adjustment",
            value: "adjustment",
          },
          {
            name: "Afternoon",
            value: "afternoon",
          },
          {
            name: "Allowance",
            value: "allowance",
          },
          {
            name: "Broken Shift",
            value: "broken_shift",
          },
          {
            name: "Loading",
            value: "loading",
          },
          {
            name: "Minimum Shift Length",
            value: "minimum_shift_length",
          },
          {
            name: "Night",
            value: "night",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "Overtime",
            value: "overtime",
          },
          {
            name: "Paid Break",
            value: "paid_break",
          },
          {
            name: "Penalty",
            value: "penalty",
          },
          {
            name: "Public Holiday",
            value: "public_holiday",
          },
          {
            name: "Rest Before Shift",
            value: "rest_before_shift",
          },
          {
            name: "Saturday",
            value: "saturday",
          },
          {
            name: "Sunday",
            value: "sunday",
          },
          {
            name: "Travel",
            value: "travel",
          },
          {
            name: "Unpaid Break",
            value: "unpaid_break",
          },
        ],
        description: "Sets the warning",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "createawardstream_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardstream"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "createawardstream_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardstream"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Award ID",
    name: "createawardversion_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardversion"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "createawardversion_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardversion"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Additional Fields",
    name: "fields_476",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardversion"],
      },
    },
    options: [
      {
        displayName: "Begins On",
        name: "createawardversion_b_begins_on",
        type: "string",
        default: "",
        description: "Sets the begins On",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createbreak_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createbreak"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Additional Fields",
    name: "fields_503",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createbreak"],
      },
    },
    options: [
      {
        displayName: "Minutes",
        name: "createbreak_b_minutes",
        type: "number",
        default: 0,
        description: "How long is the break in minutes",
      },
      {
        displayName: "Paid",
        name: "createbreak_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
      {
        displayName: "Repeat",
        name: "createbreak_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Start Time",
        name: "createbreak_b_start_time",
        type: "dateTime",
        default: "",
        description: "Sets the start Time",
      },
      {
        displayName: "Taken",
        name: "createbreak_b_taken",
        type: "boolean",
        default: false,
        description: "Whether to set the taken",
      },
      {
        displayName: "Update Future Repeats",
        name: "createbreak_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and break is repeating, will update future repeats",
      },
      {
        displayName: "Worker ID",
        name: "createbreak_b_worker_id",
        type: "number",
        default: 0,
        description: "Sets the worker ID",
      },
    ],
  },

  {
    displayName: "Name",
    name: "creatematchingpreference_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreference"],
      },
    },
    description: "The name of the matching preference",
  },

  {
    displayName: "Category ID",
    name: "creatematchingpreference_b_category_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreference"],
      },
    },
    description: "The ID of the category for this matching preference",
  },

  {
    displayName: "Name",
    name: "creatematchingpreferencecategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreferencecategory"],
      },
    },
    description: "The name of the matching preference category",
  },

  {
    displayName: "Icon Label",
    name: "creatematchingpreferencecategory_b_icon_label",
    type: "options",
    required: true,
    default: "arts_and_crafts",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreferencecategory"],
      },
    },
    options: [
      {
        name: "Arts And Crafts",
        value: "arts_and_crafts",
      },
      {
        name: "Background Check",
        value: "background_check",
      },
      {
        name: "Competency",
        value: "competency",
      },
      {
        name: "Diamond",
        value: "diamond",
      },
      {
        name: "Environment",
        value: "environment",
      },
      {
        name: "Experience",
        value: "experience",
      },
      {
        name: "Gender",
        value: "gender",
      },
      {
        name: "Hobbies",
        value: "hobbies",
      },
      {
        name: "Language",
        value: "language",
      },
      {
        name: "Music",
        value: "music",
      },
      {
        name: "Qualification",
        value: "qualification",
      },
      {
        name: "Sports",
        value: "sports",
      },
      {
        name: "Strength",
        value: "strength",
      },
      {
        name: "Transport",
        value: "transport",
      },
      {
        name: "Trophy",
        value: "trophy",
      },
    ],
    description: "The icon to represent the matching preference category",
  },

  {
    displayName: "Public To Members",
    name: "creatematchingpreferencecategory_b_public_to_members",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreferencecategory"],
      },
    },
    description:
      "Whether matching preferences in this category are able to be selected as a preference by users in the app",
  },

  {
    displayName: "Recommendable",
    name: "creatematchingpreferencecategory_b_recommendable",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creatematchingpreferencecategory"],
      },
    },
    description:
      "Whether helpers are able to be recommended for preferences in this category",
  },

  {
    displayName: "Title",
    name: "createrequisite_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrequisite"],
      },
    },
    description: "The name of the requisite",
  },

  {
    displayName: "Additional Fields",
    name: "fields_486",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrequisite"],
      },
    },
    options: [
      {
        displayName: "Verification IDs",
        name: "createrequisite_b_verification_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the verifications that satisfy this requisite. Replaces the full set on each request.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createrosteritem_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Start Time",
    name: "createrosteritem_b_start_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "End Time",
    name: "createrosteritem_b_end_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Title",
    name: "createrosteritem_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    description: "Sets the title",
  },

  {
    displayName: "Category",
    name: "createrosteritem_b_category",
    type: "options",
    required: true,
    default: "admin",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    options: [
      {
        name: "Admin",
        value: "admin",
      },
      {
        name: "Training",
        value: "training",
      },
    ],
    description: "Sets the category",
  },

  {
    displayName: "Additional Fields",
    name: "fields_513",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritem"],
      },
    },
    options: [
      {
        displayName: "Custom Attributes",
        name: "createrosteritem_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this roster item",
      },
      {
        displayName: "Notes",
        name: "createrosteritem_b_notes",
        type: "string",
        default: "",
        description: "Sets the notes",
      },
      {
        displayName: "Paid",
        name: "createrosteritem_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
      {
        displayName: "Repeat",
        name: "createrosteritem_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Update Future Repeats",
        name: "createrosteritem_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and roster item is repeating, will update future repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createshift_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshift"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Start Time",
    name: "createshift_b_start_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshift"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "End Time",
    name: "createshift_b_end_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshift"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Additional Fields",
    name: "fields_518",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshift"],
      },
    },
    options: [
      {
        displayName: "Locked",
        name: "createshift_b_locked",
        type: "boolean",
        default: false,
        description:
          "Whether lock the shift so it is ignored by automatic shift adjustment. Useful for shifts synced from a master roster.",
      },
      {
        displayName: "Repeat",
        name: "createshift_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Update Future Repeats",
        name: "createshift_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and shift is repeating, will update future repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createthirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "createthirdpartyproviderrate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartyproviderrate"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Additional Fields",
    name: "fields_523",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartyproviderrate"],
      },
    },
    options: [
      {
        displayName: "Custom Attributes",
        name: "createthirdpartyproviderrate_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this rate",
      },
      {
        displayName: "Description",
        name: "createthirdpartyproviderrate_b_description",
        type: "string",
        default: "",
        description: "Sets the description",
      },
      {
        displayName: "External ID",
        name: "createthirdpartyproviderrate_b_external_id",
        type: "string",
        default: "",
        description:
          "For support at home, set to the claiming code. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files. Non-support at home rates can use this field as an external identifier.",
      },
      {
        displayName: "Price Cents",
        name: "createthirdpartyproviderrate_b_price_cents",
        type: "number",
        default: 0,
        description: "Sets the price Cents",
      },
      {
        displayName: "Service IDs",
        name: "createthirdpartyproviderrate_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Tax ID",
        name: "createthirdpartyproviderrate_b_tax_id",
        type: "number",
        default: 0,
        description: "Sets the tax ID",
      },
      {
        displayName: "Unit Type",
        name: "createthirdpartyproviderrate_b_unit_type",
        type: "options",
        default: "cost",
        options: [
          {
            name: "Cost",
            value: "cost",
          },
          {
            name: "Hours",
            value: "hours",
          },
          {
            name: "Item",
            value: "item",
          },
        ],
        description: "Sets the unit Type",
      },
    ],
  },

  {
    displayName: "Title",
    name: "createverification_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverification"],
      },
    },
    description: "The name of the verification",
  },

  {
    displayName: "Document Number Requirement",
    name: "createverification_b_document_number_requirement",
    type: "options",
    required: true,
    default: "disabled",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverification"],
      },
    },
    options: [
      {
        name: "Disabled",
        value: "disabled",
      },
      {
        name: "Optional",
        value: "optional",
      },
      {
        name: "Required",
        value: "required",
      },
    ],
    description:
      "Whether a document number is required, optional, or disabled for this verification",
  },

  {
    displayName: "Additional Fields",
    name: "fields_536",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverification"],
      },
    },
    options: [
      {
        displayName: "Verification File Type IDs",
        name: "createverification_b_verification_file_type_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the verification file types accepted for this verification. Replaces the full set on each request.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createverificationfile_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverificationfile"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Verification File Type ID",
    name: "createverificationfile_p_verification_file_type_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverificationfile"],
      },
    },
    description: "The verification File Type ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createverificationfiletype_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createverificationfiletype"],
      },
    },
    description: "The name of the verification file type",
  },

  {
    displayName: "Community IDs",
    name: "createworker_b_community_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworker"],
      },
    },
    description: "Sets the community IDs",
  },

  {
    displayName: "Engagement Type",
    name: "createworker_b_engagement_type",
    type: "options",
    required: true,
    default: "contractor",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworker"],
      },
    },
    options: [
      {
        name: "Contractor",
        value: "contractor",
      },
      {
        name: "Employee",
        value: "employee",
      },
      {
        name: "Volunteer",
        value: "volunteer",
      },
    ],
    description:
      "Third-party providers (workers with a 'supplier' or 'clinician' role) are always contractors; any other value supplied for them is coerced to 'contractor'",
  },

  {
    displayName: "Roles",
    name: "createworker_b_roles",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworker"],
      },
    },
    description:
      "Roles can't be mixed across families: the 'carer' role can't be combined with 'supplier' or 'clinician'",
  },

  {
    displayName: "Profile ID",
    name: "createworker_b_profile_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworker"],
      },
    },
    description: "Sets the profile ID",
  },

  {
    displayName: "Additional Fields",
    name: "fields_545",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworker"],
      },
    },
    options: [
      {
        displayName: "Agreement Template ID",
        name: "createworker_b_agreement_template_id",
        type: "number",
        default: 0,
        description:
          "Conditionally required if worker has 'carer' role and employment type 'contractor'",
      },
      {
        displayName: "Availability Note",
        name: "createworker_b_availability_note",
        type: "string",
        default: "",
        description: "Any notes related to worker availability",
      },
      {
        displayName: "Bio Prompts",
        name: "createworker_b_bio_prompts",
        type: "string",
        default: "",
        description:
          "Bio prompts contain answers to a standard set of questions, used to help clients get to know the worker by learning about their skills, experience and connection to aged and disability care",
      },
      {
        displayName: "Business Tax Number",
        name: "createworker_b_business_tax_number",
        type: "string",
        default: "",
        description:
          "Conditionally required if the worker is a contractor. Employee workers fallback to the corporate helper's tax number when the instance was setup.",
      },
      {
        displayName: "Capacity",
        name: "createworker_b_capacity",
        type: "number",
        default: 0,
        description:
          "The total hours per week the worker is allowed/hired to work. Default: 0.",
      },
      {
        displayName: "Client Transport Chargeable",
        name: "createworker_b_client_transport_chargeable",
        type: "boolean",
        default: false,
        description: "Whether to set the client Transport Chargeable",
      },
      {
        displayName: "Company Name",
        name: "createworker_b_company_name",
        type: "string",
        default: "",
        description:
          "Conditionally required if the worker is a contractor. Employee workers fallback to the corporate helper's company name when the instance was setup.",
      },
      {
        displayName: "Custom Attributes",
        name: "createworker_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this worker",
      },
      {
        displayName: "Employee Type",
        name: "createworker_b_employee_type",
        type: "options",
        default: "casual",
        options: [
          {
            name: "Casual",
            value: "casual",
          },
          {
            name: "Full Time",
            value: "full_time",
          },
          {
            name: "Part Time",
            value: "part_time",
          },
        ],
        description: "Conditionally required if worker is an employee",
      },
      {
        displayName: "Flagged By Admin",
        name: "createworker_b_flagged_by_admin",
        type: "boolean",
        default: false,
        description:
          "Whether this flag overrides the worker's opportunity_filter and stops showing such worker in worker's searches",
      },
      {
        displayName: "GST Registered",
        name: "createworker_b_gst_registered",
        type: "boolean",
        default: false,
        description:
          "Whether only important if the worker is a contractor. Default: false.",
      },
      {
        displayName: "Hide Product Prices",
        name: "createworker_b_hide_product_prices",
        type: "boolean",
        default: false,
        description:
          "Whether only important if the worker is a contractor. Default: false.",
      },
      {
        displayName: "Matching Preference IDs",
        name: "createworker_b_matching_preference_ids",
        type: "json",
        default: "[]",
        description: "Sets the matching Preference IDs",
      },
      {
        displayName: "Note",
        name: "createworker_b_note",
        type: "string",
        default: "",
        description: "Sets the note",
      },
      {
        displayName: "Opportunity Filter",
        name: "createworker_b_opportunity_filter",
        type: "options",
        default: "all",
        options: [
          {
            name: "All",
            value: "all",
          },
          {
            name: "Contracted Members",
            value: "contracted_members",
          },
          {
            name: "None",
            value: "none",
          },
          {
            name: "Verified Memberships",
            value: "verified_memberships",
          },
        ],
        description: "Sets the opportunity Filter",
      },
      {
        displayName: "Pending",
        name: "createworker_b_pending",
        type: "boolean",
        default: false,
        description:
          "Whether this flag sets the worker as pending. They still show up in searches but they can't be scheduled for visits.",
      },
      {
        displayName: "Pending Reason",
        name: "createworker_b_pending_reason",
        type: "string",
        default: "",
        description: "The reason why the worker is pending",
      },
      {
        displayName: "Provider Travel Chargeable",
        name: "createworker_b_provider_travel_chargeable",
        type: "boolean",
        default: false,
        description: "Whether to set the provider Travel Chargeable",
      },
      {
        displayName: "Service IDs",
        name: "createworker_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createworkeravailability_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkeravailability"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Weeks Count",
    name: "createworkeravailability_b_weeks_count",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkeravailability"],
      },
    },
    description: "The number of weeks the regular hours of work repeats",
  },

  {
    displayName: "Effective At",
    name: "createworkeravailability_b_effective_at",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkeravailability"],
      },
    },
    description: "The date the regular hours of work should begin",
  },

  {
    displayName: "Rules",
    name: "createworkeravailability_b_rules",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkeravailability"],
      },
    },
    description: "Sets the rules",
  },

  {
    displayName: "Additional Fields",
    name: "fields_501",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkeravailability"],
      },
    },
    options: [
      {
        displayName: "Expired At",
        name: "createworkeravailability_b_expired_at",
        type: "string",
        default: "",
        description: "The date the regular hours of work end",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createworkerleave_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "State",
    name: "createworkerleave_b_state",
    type: "options",
    required: true,
    default: "approved",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    options: [
      {
        name: "Approved",
        value: "approved",
      },
      {
        name: "Cancelled",
        value: "cancelled",
      },
      {
        name: "Pending",
        value: "pending",
      },
    ],
    description: "The state the worker leave is currently in",
  },

  {
    displayName: "Reason ID",
    name: "createworkerleave_b_reason_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    description: "The ID of the leave_reason record",
  },

  {
    displayName: "Beginning At",
    name: "createworkerleave_b_beginning_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    description: "The datetime the worker leave starts on",
  },

  {
    displayName: "Ending At",
    name: "createworkerleave_b_ending_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    description: "The datetime the worker leave ends on",
  },

  {
    displayName: "Additional Fields",
    name: "fields_541",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerleave"],
      },
    },
    options: [
      {
        displayName: "Note",
        name: "createworkerleave_b_note",
        type: "string",
        default: "",
        description: "A note about the reason for taking leave",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createworkernote_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkernote"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createworkernote_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkernote"],
      },
    },
    description: "The title for the worker note",
  },

  {
    displayName: "Worker ID",
    name: "createworkernote_b_worker_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkernote"],
      },
    },
    description: "The ID of the worker this note belongs to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_509",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkernote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "createworkernote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "createworkernote_b_content",
        type: "string",
        default: "",
        description:
          "The body content for the worker note. HTML markup is accepted.",
      },
      {
        displayName: "Creator ID",
        name: "createworkernote_b_creator_id",
        type: "number",
        default: 0,
        description:
          "The profile to be used as the creator of this note. This field uses a profile_id. If left blank the Lookout Bot profile will be used.",
      },
      {
        displayName: "Pinned",
        name: "createworkernote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the worker's notebook",
      },
      {
        displayName: "Tag IDs",
        name: "createworkernote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createworkerrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Data",
    name: "createworkerrate_b_data",
    type: "json",
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerrate"],
      },
    },
    description: "Takes one or many rates at once",
  },

  {
    displayName: "Title",
    name: "createworkersnote_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkersnote"],
      },
    },
    description: "The title for the worker note",
  },

  {
    displayName: "Worker ID",
    name: "createworkersnote_b_worker_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkersnote"],
      },
    },
    description: "The ID of the worker this note belongs to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_499",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkersnote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "createworkersnote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "createworkersnote_b_content",
        type: "string",
        default: "",
        description:
          "The body content for the worker note. HTML markup is accepted.",
      },
      {
        displayName: "Creator ID",
        name: "createworkersnote_b_creator_id",
        type: "number",
        default: 0,
        description:
          "The profile to be used as the creator of this note. This field uses a profile_id. If left blank the Lookout Bot profile will be used.",
      },
      {
        displayName: "Pinned",
        name: "createworkersnote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the worker's notebook",
      },
      {
        displayName: "Tag IDs",
        name: "createworkersnote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "createworkerverification_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerverification"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Data",
    name: "createworkerverification_b_data",
    type: "json",
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkerverification"],
      },
    },
    description: "Sets the data",
  },

  {
    displayName: "Award ID",
    name: "deleteawardbreak_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteawardbreak"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "deleteawardbreak_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteawardbreak"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteawardbreak_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteawardbreak"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "deleteawardstream_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteawardstream"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Stream ID",
    name: "deleteawardstream_p_stream_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteawardstream"],
      },
    },
    description: "The stream ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "deletebreak_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebreak"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Break ID",
    name: "deletebreak_p_break_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebreak"],
      },
    },
    description: "The break ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_506",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletebreak"],
      },
    },
    options: [
      {
        displayName: "Delete Future Repeats",
        name: "deletebreak_q_delete_future_repeats",
        type: "boolean",
        default: false,
        description: "Whether to filter by delete Future Repeats",
      },
    ],
  },

  {
    displayName: "Matching Preference ID",
    name: "deletematchingpreference_p_matching_preference_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletematchingpreference"],
      },
    },
    description: "The matching Preference ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "deleterosteritem_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleterosteritem"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Roster Item ID",
    name: "deleterosteritem_p_roster_item_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleterosteritem"],
      },
    },
    description: "The roster Item ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_516",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleterosteritem"],
      },
    },
    options: [
      {
        displayName: "Delete Future Repeats",
        name: "deleterosteritem_q_delete_future_repeats",
        type: "boolean",
        default: false,
        description: "Whether to filter by delete Future Repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "deleteshift_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteshift"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Shift ID",
    name: "deleteshift_p_shift_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteshift"],
      },
    },
    description: "The shift ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_521",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteshift"],
      },
    },
    options: [
      {
        displayName: "Delete Future Repeats",
        name: "deleteshift_q_delete_future_repeats",
        type: "boolean",
        default: false,
        description: "Whether to filter by delete Future Repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "deletethirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletethirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Third Party Provider Rate ID",
    name: "deletethirdpartyproviderrate_p_third_party_provider_rate_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletethirdpartyproviderrate"],
      },
    },
    description: "The third Party Provider Rate ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "deleteworkerleave_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkerleave"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Leave ID",
    name: "deleteworkerleave_p_leave_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkerleave"],
      },
    },
    description: "The leave ID to use in the request path",
  },

  {
    displayName: "Note ID",
    name: "deleteworkernote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkernote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Worker Verification ID",
    name: "deleteworkerverification_p_worker_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkerverification"],
      },
    },
    description: "The worker Verification ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getallworkerverifications_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getallworkerverifications"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getallworkerverifications_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getallworkerverifications"],
        getallworkerverifications_return_all: [false],
      },
    },
  },

  {
    displayName: "Award ID",
    name: "getawardagreements_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardagreements"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardagreements_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardagreements"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardagreements_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardagreements"],
        getawardagreements_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_454",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardagreements"],
      },
    },
    options: [
      {
        displayName: "Award Version ID",
        name: "getawardagreements_q_award_version_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Award Version ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getawardagreements_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Current On",
        name: "getawardagreements_q_current_on",
        type: "dateTime",
        default: "",
        description: "Filter by current_on value. Read more.",
      },
      {
        displayName: "Level",
        name: "getawardagreements_q_level",
        type: "json",
        default: "{}",
        description:
          "Filter by Level. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Pay Point",
        name: "getawardagreements_q_pay_point",
        type: "json",
        default: "{}",
        description:
          "Filter by Pay Point. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getawardagreements_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker ID",
        name: "getawardagreements_q_worker_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "getawardbreaks_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardbreaks"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "getawardbreaks_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardbreaks"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardbreaks_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardbreaks"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardbreaks_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardbreaks"],
        getawardbreaks_return_all: [false],
      },
    },
  },

  {
    displayName: "Award ID",
    name: "getawardclassifications_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardclassifications"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "getawardclassifications_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardclassifications"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardclassifications_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardclassifications"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardclassifications_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardclassifications"],
        getawardclassifications_return_all: [false],
      },
    },
  },

  {
    displayName: "Award ID",
    name: "getawardrules_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrules"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "getawardrules_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrules"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardrules_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrules"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardrules_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrules"],
        getawardrules_return_all: [false],
      },
    },
  },

  {
    displayName: "Return All",
    name: "getawards_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawards"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawards_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawards"],
        getawards_return_all: [false],
      },
    },
  },

  {
    displayName: "Award ID",
    name: "getawardstreams_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardstreams"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardstreams_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardstreams"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardstreams_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardstreams"],
        getawardstreams_return_all: [false],
      },
    },
  },

  {
    displayName: "Award ID",
    name: "getawardversions_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardversions"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardversions_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardversions"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardversions_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardversions"],
        getawardversions_return_all: [false],
      },
    },
  },

  {
    displayName: "Worker ID",
    name: "getbreak_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbreak"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Break ID",
    name: "getbreak_p_break_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbreak"],
      },
    },
    description: "The break ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getmatchingpreferencecategories_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmatchingpreferencecategories"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getmatchingpreferencecategories_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmatchingpreferencecategories"],
        getmatchingpreferencecategories_return_all: [false],
      },
    },
  },

  {
    displayName: "Category ID",
    name: "getmatchingpreferencecategory_p_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmatchingpreferencecategory"],
      },
    },
    description: "The category ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getrequisites_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrequisites"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getrequisites_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrequisites"],
        getrequisites_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_485",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrequisites"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getrequisites_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getrequisites_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getrequisites_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getrequisites_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getrosteritem_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritem"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Roster Item ID",
    name: "getrosteritem_p_roster_item_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritem"],
      },
    },
    description: "The roster Item ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "getshift_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getshift"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Shift ID",
    name: "getshift_p_shift_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getshift"],
      },
    },
    description: "The shift ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "getthirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getthirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Third Party Provider Rate ID",
    name: "getthirdpartyproviderrate_p_third_party_provider_rate_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getthirdpartyproviderrate"],
      },
    },
    description: "The third Party Provider Rate ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getverificationfiletypes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverificationfiletypes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getverificationfiletypes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverificationfiletypes"],
        getverificationfiletypes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_490",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverificationfiletypes"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getverificationfiletypes_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getverificationfiletypes_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getverificationfiletypes_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getverificationfiletypes_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getverifications_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverifications"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getverifications_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverifications"],
        getverifications_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_535",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getverifications"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getverifications_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getverifications_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getverifications_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getverifications_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworker_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworker"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "getworkeravailability_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkeravailability"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_500",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkeravailability"],
      },
    },
    options: [
      {
        displayName: "Applicable At",
        name: "getworkeravailability_q_applicable_at",
        type: "dateTime",
        default: "",
        description: "Filter by applicable_at value. Read more.",
      },
      {
        displayName: "Created At",
        name: "getworkeravailability_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkeravailability_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworkerbreaks_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerbreaks"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkerbreaks_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerbreaks"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkerbreaks_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerbreaks"],
        getworkerbreaks_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_502",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerbreaks"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getworkerbreaks_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Paid",
        name: "getworkerbreaks_q_paid",
        type: "boolean",
        default: false,
        description: "Whether filter by paid value. Read more.",
      },
      {
        displayName: "Start Time",
        name: "getworkerbreaks_q_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Taken",
        name: "getworkerbreaks_q_taken",
        type: "boolean",
        default: false,
        description: "Whether filter by taken value. Read more.",
      },
      {
        displayName: "Updated At",
        name: "getworkerbreaks_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworkerclients_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerclients"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkerclients_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerclients"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkerclients_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerclients"],
        getworkerclients_return_all: [false],
      },
    },
  },

  {
    displayName: "Return All",
    name: "getworkerleaves_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerleaves"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkerleaves_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerleaves"],
        getworkerleaves_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_540",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerleaves"],
      },
    },
    options: [
      {
        displayName: "Beginning At",
        name: "getworkerleaves_q_beginning_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Beginning At. Provide a JSON object with the keys gte, lte.",
      },
      {
        displayName: "Created At",
        name: "getworkerleaves_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ending At",
        name: "getworkerleaves_q_ending_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Ending At. Provide a JSON object with the keys gte, lte.",
      },
      {
        displayName: "State",
        name: "getworkerleaves_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ticket ID",
        name: "getworkerleaves_q_ticket_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Ticket ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkerleaves_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker ID",
        name: "getworkerleaves_q_worker_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Note ID",
    name: "getworkernote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkernote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "getworkernotes_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkernotes"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkernotes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkernotes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkernotes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkernotes"],
        getworkernotes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_508",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkernotes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getworkernotes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys body, full_name, title.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworkerrosteritems_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerrosteritems"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkerrosteritems_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerrosteritems"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkerrosteritems_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerrosteritems"],
        getworkerrosteritems_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_512",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerrosteritems"],
      },
    },
    options: [
      {
        displayName: "Category",
        name: "getworkerrosteritems_q_category",
        type: "json",
        default: "{}",
        description:
          "Filter by Category. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getworkerrosteritems_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "End Time",
        name: "getworkerrosteritems_q_end_time",
        type: "json",
        default: "{}",
        description:
          "Filter by End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Paid",
        name: "getworkerrosteritems_q_paid",
        type: "boolean",
        default: false,
        description: "Whether filter by paid value. Read more.",
      },
      {
        displayName: "Search",
        name: "getworkerrosteritems_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys category, notes, title.",
      },
      {
        displayName: "Shift ID",
        name: "getworkerrosteritems_q_shift_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Shift ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Start Time",
        name: "getworkerrosteritems_q_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkerrosteritems_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getworkers_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkers"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkers_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkers"],
        getworkers_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_544",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkers"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getworkers_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Business Tax Number",
        name: "getworkers_q_business_tax_number",
        type: "json",
        default: "{}",
        description:
          "Filter by Business Tax Number. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Carer",
        name: "getworkers_q_carer",
        type: "json",
        default: "{}",
        description:
          "Filter by Carer. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Client Transport Chargeable",
        name: "getworkers_q_client_transport_chargeable",
        type: "json",
        default: "{}",
        description:
          "Filter by Client Transport Chargeable. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Clinician",
        name: "getworkers_q_clinician",
        type: "json",
        default: "{}",
        description:
          "Filter by Clinician. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getworkers_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Employee Type",
        name: "getworkers_q_employee_type",
        type: "json",
        default: "{}",
        description:
          "Filter by Employee Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Engagement Type",
        name: "getworkers_q_engagement_type",
        type: "json",
        default: "{}",
        description:
          "Filter by Engagement Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Flagged By Admin",
        name: "getworkers_q_flagged_by_admin",
        type: "json",
        default: "{}",
        description:
          "Filter by Flagged By Admin. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "GST Registered",
        name: "getworkers_q_gst_registered",
        type: "json",
        default: "{}",
        description:
          "Filter by GST Registered. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Opportunity Filter",
        name: "getworkers_q_opportunity_filter",
        type: "json",
        default: "{}",
        description:
          "Filter by Opportunity Filter. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Profile ID",
        name: "getworkers_q_profile_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Profile ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Provided Service",
        name: "getworkers_q_provided_service",
        type: "string",
        default: "",
        description: "Filter by provided_service value. Read more.",
      },
      {
        displayName: "Provider Travel Chargeable",
        name: "getworkers_q_provider_travel_chargeable",
        type: "json",
        default: "{}",
        description:
          "Filter by Provider Travel Chargeable. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getworkers_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys company_name, email, full_name, nickname.",
      },
      {
        displayName: "Service Area",
        name: "getworkers_q_service_area",
        type: "string",
        default: "",
        description: "Filter by service_area value. Read more.",
      },
      {
        displayName: "Supplier",
        name: "getworkers_q_supplier",
        type: "json",
        default: "{}",
        description:
          "Filter by Supplier. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkers_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworkershifts_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkershifts"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkershifts_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkershifts"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkershifts_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkershifts"],
        getworkershifts_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_517",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkershifts"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getworkershifts_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "End Time",
        name: "getworkershifts_q_end_time",
        type: "json",
        default: "{}",
        description:
          "Filter by End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Start Time",
        name: "getworkershifts_q_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkershifts_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getworkersnotes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkersnotes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkersnotes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkersnotes"],
        getworkersnotes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_495",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkersnotes"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getworkersnotes_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getworkersnotes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys body, full_name, title.",
      },
      {
        displayName: "Updated At",
        name: "getworkersnotes_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker IDs",
        name: "getworkersnotes_q_worker_ids",
        type: "json",
        default: "[]",
        description: "Filter by Worker IDs. Provide a JSON array of values.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "getworkerthirdpartyproviderrates_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerthirdpartyproviderrates"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkerthirdpartyproviderrates_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerthirdpartyproviderrates"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkerthirdpartyproviderrates_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerthirdpartyproviderrates"],
        getworkerthirdpartyproviderrates_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_522",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerthirdpartyproviderrates"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getworkerthirdpartyproviderrates_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Created At",
        name: "getworkerthirdpartyproviderrates_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Description",
        name: "getworkerthirdpartyproviderrates_q_description",
        type: "json",
        default: "{}",
        description:
          "Filter by Description. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "External ID",
        name: "getworkerthirdpartyproviderrates_q_external_id",
        type: "json",
        default: "{}",
        description:
          "Filter by External ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Name",
        name: "getworkerthirdpartyproviderrates_q_name",
        type: "json",
        default: "{}",
        description:
          "Filter by Name. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Price Cents",
        name: "getworkerthirdpartyproviderrates_q_price_cents",
        type: "json",
        default: "{}",
        description:
          "Filter by Price Cents. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getworkerthirdpartyproviderrates_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys description, name.",
      },
      {
        displayName: "Tax ID",
        name: "getworkerthirdpartyproviderrates_q_tax_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Tax ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Unit Type",
        name: "getworkerthirdpartyproviderrates_q_unit_type",
        type: "json",
        default: "{}",
        description:
          "Filter by Unit Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkerthirdpartyproviderrates_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker Verification ID",
    name: "getworkerverification_p_worker_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerverification"],
      },
    },
    description: "The worker Verification ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "getworkerverifications_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerverifications"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_532",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkerverifications"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getworkerverifications_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getworkerverifications_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Verification File Type ID",
        name: "getworkerverifications_q_verification_file_type_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Verification File Type ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Verification ID",
        name: "getworkerverifications_q_verification_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Verification ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "inviteworkertosupplierportal_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["inviteworkertosupplierportal"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showaward_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showaward"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardagreement_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardagreement"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Agreement ID",
    name: "showawardagreement_p_award_agreement_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardagreement"],
      },
    },
    description: "The award Agreement ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardbreak_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardbreak"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "showawardbreak_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardbreak"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "showawardbreak_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardbreak"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardclassification_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardclassification"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "showawardclassification_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardclassification"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Award Classification ID",
    name: "showawardclassification_p_award_classification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardclassification"],
      },
    },
    description: "The award Classification ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardrule_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardrule"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "showawardrule_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardrule"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Award Rule ID",
    name: "showawardrule_p_award_rule_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardrule"],
      },
    },
    description: "The award Rule ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardstream_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardstream"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Stream ID",
    name: "showawardstream_p_stream_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardstream"],
      },
    },
    description: "The stream ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "showawardversion_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardversion"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "showawardversion_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showawardversion"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Requisite ID",
    name: "unarchiverequisite_p_requisite_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiverequisite"],
      },
    },
    description: "The requisite ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "unarchivethirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivethirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Third Party Provider Rate ID",
    name: "unarchivethirdpartyproviderrate_p_third_party_provider_rate_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivethirdpartyproviderrate"],
      },
    },
    description: "The third Party Provider Rate ID to use in the request path",
  },

  {
    displayName: "Verification ID",
    name: "unarchiveverification_p_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveverification"],
      },
    },
    description: "The verification ID to use in the request path",
  },

  {
    displayName: "Verification File Type ID",
    name: "unarchiveverificationfiletype_p_verification_file_type_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveverificationfiletype"],
      },
    },
    description: "The verification File Type ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "unarchiveworker_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveworker"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Award ID",
    name: "updateaward_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateaward"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "updateaward_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateaward"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Award ID",
    name: "updateawardbreak_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardbreak"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "updateawardbreak_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardbreak"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "updateawardbreak_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardbreak"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_460",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardbreak"],
      },
    },
    options: [
      {
        displayName: "Applies After In Minutes",
        name: "updateawardbreak_b_applies_after_in_minutes",
        type: "number",
        default: 0,
        description: "Sets the applies After In Minutes",
      },
      {
        displayName: "Description",
        name: "updateawardbreak_b_description",
        type: "string",
        default: "",
        description: "Sets the description",
      },
      {
        displayName: "Duration In Minutes",
        name: "updateawardbreak_b_duration_in_minutes",
        type: "number",
        default: 0,
        description: "Sets the duration In Minutes",
      },
      {
        displayName: "Employee Types",
        name: "updateawardbreak_b_employee_types",
        type: "json",
        default: "[]",
        description: "Sets the employee Types",
      },
      {
        displayName: "Paid",
        name: "updateawardbreak_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "updateawardclassification_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "updateawardclassification_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Award Classification ID",
    name: "updateawardclassification_p_award_classification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    description: "The award Classification ID to use in the request path",
  },

  {
    displayName: "Level",
    name: "updateawardclassification_b_level",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    description: "Sets the level",
  },

  {
    displayName: "Hourly Rate Cents",
    name: "updateawardclassification_b_hourly_rate_cents",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    description: "Sets the hourly Rate Cents",
  },

  {
    displayName: "Update Fields",
    name: "fields_465",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardclassification"],
      },
    },
    options: [
      {
        displayName: "Award Stream ID",
        name: "updateawardclassification_b_award_stream_id",
        type: "number",
        default: 0,
        description: "Sets the award Stream ID",
      },
      {
        displayName: "Pay Point",
        name: "updateawardclassification_b_pay_point",
        type: "number",
        default: 0,
        description: "Sets the pay Point",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "updateawardrule_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrule"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "updateawardrule_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrule"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Award Rule ID",
    name: "updateawardrule_p_award_rule_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrule"],
      },
    },
    description: "The award Rule ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_469",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrule"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "updateawardrule_b_created_at",
        type: "string",
        default: "",
        description: "Sets the created At",
      },
      {
        displayName: "Description",
        name: "updateawardrule_b_description",
        type: "string",
        default: "",
        description: "Sets the description",
      },
      {
        displayName: "Employee Types",
        name: "updateawardrule_b_employee_types",
        type: "json",
        default: "[]",
        description: "Sets the employee Types",
      },
      {
        displayName: "Inputs",
        name: "updateawardrule_b_inputs",
        type: "json",
        default: "[]",
        description: "Sets the inputs",
      },
      {
        displayName: "Name",
        name: "updateawardrule_b_name",
        type: "string",
        default: "",
        description: "Sets the name",
      },
      {
        displayName: "Output Type",
        name: "updateawardrule_b_output_type",
        type: "options",
        default: "adjustment",
        options: [
          {
            name: "Adjustment",
            value: "adjustment",
          },
          {
            name: "Allowance",
            value: "allowance",
          },
          {
            name: "Loading",
            value: "loading",
          },
          {
            name: "Penalty",
            value: "penalty",
          },
        ],
        description: "Sets the output Type",
      },
      {
        displayName: "Output Unit",
        name: "updateawardrule_b_output_unit",
        type: "string",
        default: "",
        description: "Sets the output Unit",
      },
      {
        displayName: "Output Value",
        name: "updateawardrule_b_output_value",
        type: "number",
        default: 0,
        description: "Sets the output Value",
      },
      {
        displayName: "Updated At",
        name: "updateawardrule_b_updated_at",
        type: "string",
        default: "",
        description: "Sets the updated At",
      },
      {
        displayName: "Warning",
        name: "updateawardrule_b_warning",
        type: "options",
        default: "adjustment",
        options: [
          {
            name: "Adjustment",
            value: "adjustment",
          },
          {
            name: "Afternoon",
            value: "afternoon",
          },
          {
            name: "Allowance",
            value: "allowance",
          },
          {
            name: "Broken Shift",
            value: "broken_shift",
          },
          {
            name: "Loading",
            value: "loading",
          },
          {
            name: "Minimum Shift Length",
            value: "minimum_shift_length",
          },
          {
            name: "Night",
            value: "night",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "Overtime",
            value: "overtime",
          },
          {
            name: "Paid Break",
            value: "paid_break",
          },
          {
            name: "Penalty",
            value: "penalty",
          },
          {
            name: "Public Holiday",
            value: "public_holiday",
          },
          {
            name: "Rest Before Shift",
            value: "rest_before_shift",
          },
          {
            name: "Saturday",
            value: "saturday",
          },
          {
            name: "Sunday",
            value: "sunday",
          },
          {
            name: "Travel",
            value: "travel",
          },
          {
            name: "Unpaid Break",
            value: "unpaid_break",
          },
        ],
        description: "Sets the warning",
      },
    ],
  },

  {
    displayName: "Award ID",
    name: "updateawardstream_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardstream"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Stream ID",
    name: "updateawardstream_p_stream_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardstream"],
      },
    },
    description: "The stream ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "updateawardstream_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardstream"],
      },
    },
    description: "Sets the name",
  },

  {
    displayName: "Award ID",
    name: "updateawardversion_p_award_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardversion"],
      },
    },
    description: "The award ID to use in the request path",
  },

  {
    displayName: "Award Version ID",
    name: "updateawardversion_p_award_version_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardversion"],
      },
    },
    description: "The award Version ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_478",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardversion"],
      },
    },
    options: [
      {
        displayName: "Begins On",
        name: "updateawardversion_b_begins_on",
        type: "string",
        default: "",
        description: "Sets the begins On",
      },
      {
        displayName: "Name",
        name: "updateawardversion_b_name",
        type: "string",
        default: "",
        description: "Sets the name",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updatebreak_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebreak"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Break ID",
    name: "updatebreak_p_break_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebreak"],
      },
    },
    description: "The break ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_505",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatebreak"],
      },
    },
    options: [
      {
        displayName: "Minutes",
        name: "updatebreak_b_minutes",
        type: "number",
        default: 0,
        description: "How long is the break in minutes",
      },
      {
        displayName: "Paid",
        name: "updatebreak_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
      {
        displayName: "Repeat",
        name: "updatebreak_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Start Time",
        name: "updatebreak_b_start_time",
        type: "dateTime",
        default: "",
        description: "Sets the start Time",
      },
      {
        displayName: "Taken",
        name: "updatebreak_b_taken",
        type: "boolean",
        default: false,
        description: "Whether to set the taken",
      },
      {
        displayName: "Update Future Repeats",
        name: "updatebreak_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and break is repeating, will update future repeats",
      },
      {
        displayName: "Worker ID",
        name: "updatebreak_b_worker_id",
        type: "number",
        default: 0,
        description: "Sets the worker ID",
      },
    ],
  },

  {
    displayName: "Requisite ID",
    name: "updaterequisite_p_requisite_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterequisite"],
      },
    },
    description: "The requisite ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_487",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterequisite"],
      },
    },
    options: [
      {
        displayName: "Title",
        name: "updaterequisite_b_title",
        type: "string",
        default: "",
        description: "The name of the requisite",
      },
      {
        displayName: "Verification IDs",
        name: "updaterequisite_b_verification_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the verifications that satisfy this requisite. Replaces the full set on each request.",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updaterosteritem_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteritem"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Roster Item ID",
    name: "updaterosteritem_p_roster_item_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteritem"],
      },
    },
    description: "The roster Item ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_515",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteritem"],
      },
    },
    options: [
      {
        displayName: "Category",
        name: "updaterosteritem_b_category",
        type: "options",
        default: "admin",
        options: [
          {
            name: "Admin",
            value: "admin",
          },
          {
            name: "Training",
            value: "training",
          },
        ],
        description: "Sets the category",
      },
      {
        displayName: "Custom Attributes",
        name: "updaterosteritem_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this roster item",
      },
      {
        displayName: "End Time",
        name: "updaterosteritem_b_end_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Notes",
        name: "updaterosteritem_b_notes",
        type: "string",
        default: "",
        description: "Sets the notes",
      },
      {
        displayName: "Paid",
        name: "updaterosteritem_b_paid",
        type: "boolean",
        default: false,
        description: "Whether to set the paid",
      },
      {
        displayName: "Repeat",
        name: "updaterosteritem_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Start Time",
        name: "updaterosteritem_b_start_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Title",
        name: "updaterosteritem_b_title",
        type: "string",
        default: "",
        description: "Sets the title",
      },
      {
        displayName: "Update Future Repeats",
        name: "updaterosteritem_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and roster item is repeating, will update future repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updateshift_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateshift"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Shift ID",
    name: "updateshift_p_shift_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateshift"],
      },
    },
    description: "The shift ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_520",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateshift"],
      },
    },
    options: [
      {
        displayName: "End Time",
        name: "updateshift_b_end_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Locked",
        name: "updateshift_b_locked",
        type: "boolean",
        default: false,
        description:
          "Whether lock the shift so it is ignored by automatic shift adjustment. Useful for shifts synced from a master roster.",
      },
      {
        displayName: "Repeat",
        name: "updateshift_b_repeat",
        type: "json",
        default: "{}",
        description: "Sets the repeat",
      },
      {
        displayName: "Start Time",
        name: "updateshift_b_start_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Update Future Repeats",
        name: "updateshift_b_update_future_repeats",
        type: "boolean",
        default: false,
        description:
          "Whether true and shift is repeating, will update future repeats",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updatethirdpartyproviderrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatethirdpartyproviderrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Third Party Provider Rate ID",
    name: "updatethirdpartyproviderrate_p_third_party_provider_rate_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatethirdpartyproviderrate"],
      },
    },
    description: "The third Party Provider Rate ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_525",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatethirdpartyproviderrate"],
      },
    },
    options: [
      {
        displayName: "Custom Attributes",
        name: "updatethirdpartyproviderrate_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this rate",
      },
      {
        displayName: "Description",
        name: "updatethirdpartyproviderrate_b_description",
        type: "string",
        default: "",
        description: "Sets the description",
      },
      {
        displayName: "External ID",
        name: "updatethirdpartyproviderrate_b_external_id",
        type: "string",
        default: "",
        description:
          "For support at home, set to the claiming code. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files. Non-support at home rates can use this field as an external identifier.",
      },
      {
        displayName: "Name",
        name: "updatethirdpartyproviderrate_b_name",
        type: "string",
        default: "",
        description: "Sets the name",
      },
      {
        displayName: "Price Cents",
        name: "updatethirdpartyproviderrate_b_price_cents",
        type: "number",
        default: 0,
        description: "Sets the price Cents",
      },
      {
        displayName: "Propagate Updates",
        name: "updatethirdpartyproviderrate_b_propagate_updates",
        type: "boolean",
        default: false,
        description:
          "Whether or not to update unmatched purchase order lines with the corresponding rate. The propagation can take up to 30 minutes.",
      },
      {
        displayName: "Propagate Without Dates",
        name: "updatethirdpartyproviderrate_b_propagate_without_dates",
        type: "boolean",
        default: false,
        description:
          "Whether or not to update unmatched purchase order lines without a date set. By default, unmatched purchase order lines without a date set will be updated if the propagate_updates option is true.",
      },
      {
        displayName: "Propagation Beginning Date",
        name: "updatethirdpartyproviderrate_b_propagation_beginning_date",
        type: "dateTime",
        default: "",
        description:
          "If the propagate_updates option is true, purchase order lines using this rate with an estimated delivery date on/after this date will be updated. This can be a future or past date.",
      },
      {
        displayName: "Service IDs",
        name: "updatethirdpartyproviderrate_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Tax ID",
        name: "updatethirdpartyproviderrate_b_tax_id",
        type: "number",
        default: 0,
        description: "Sets the tax ID",
      },
      {
        displayName: "Unit Type",
        name: "updatethirdpartyproviderrate_b_unit_type",
        type: "options",
        default: "cost",
        options: [
          {
            name: "Cost",
            value: "cost",
          },
          {
            name: "Hours",
            value: "hours",
          },
          {
            name: "Item",
            value: "item",
          },
        ],
        description: "Sets the unit Type",
      },
    ],
  },

  {
    displayName: "Verification ID",
    name: "updateverification_p_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateverification"],
      },
    },
    description: "The verification ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_537",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateverification"],
      },
    },
    options: [
      {
        displayName: "Document Number Requirement",
        name: "updateverification_b_document_number_requirement",
        type: "options",
        default: "disabled",
        options: [
          {
            name: "Disabled",
            value: "disabled",
          },
          {
            name: "Optional",
            value: "optional",
          },
          {
            name: "Required",
            value: "required",
          },
        ],
        description:
          "Whether a document number is required, optional, or disabled for this verification",
      },
      {
        displayName: "Title",
        name: "updateverification_b_title",
        type: "string",
        default: "",
        description: "The name of the verification",
      },
      {
        displayName: "Verification File Type IDs",
        name: "updateverification_b_verification_file_type_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the verification file types accepted for this verification. Replaces the full set on each request.",
      },
    ],
  },

  {
    displayName: "Verification File Type ID",
    name: "updateverificationfiletype_p_verification_file_type_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateverificationfiletype"],
      },
    },
    description: "The verification File Type ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_492",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateverificationfiletype"],
      },
    },
    options: [
      {
        displayName: "Title",
        name: "updateverificationfiletype_b_title",
        type: "string",
        default: "",
        description: "The name of the verification file type",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updateworker_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworker"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_548",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworker"],
      },
    },
    options: [
      {
        displayName: "Agreement Template ID",
        name: "updateworker_b_agreement_template_id",
        type: "number",
        default: 0,
        description:
          "Conditionally required if worker has 'carer' role and employment type 'contractor'",
      },
      {
        displayName: "Availability Note",
        name: "updateworker_b_availability_note",
        type: "string",
        default: "",
        description: "Any notes related to worker availability",
      },
      {
        displayName: "Bio Prompts",
        name: "updateworker_b_bio_prompts",
        type: "string",
        default: "",
        description:
          "Bio prompts contain answers to a standard set of questions, used to help clients get to know the worker by learning about their skills, experience and connection to aged and disability care",
      },
      {
        displayName: "Business Tax Number",
        name: "updateworker_b_business_tax_number",
        type: "string",
        default: "",
        description:
          "Conditionally required if the worker is a contractor. Employee workers fallback to the corporate helper's tax number when the instance was setup.",
      },
      {
        displayName: "Capacity",
        name: "updateworker_b_capacity",
        type: "number",
        default: 0,
        description:
          "The total hours per week the worker is allowed/hired to work. Default: 0.",
      },
      {
        displayName: "Client Transport Chargeable",
        name: "updateworker_b_client_transport_chargeable",
        type: "boolean",
        default: false,
        description: "Whether to set the client Transport Chargeable",
      },
      {
        displayName: "Community IDs",
        name: "updateworker_b_community_ids",
        type: "json",
        default: "[]",
        description: "Sets the community IDs",
      },
      {
        displayName: "Company Name",
        name: "updateworker_b_company_name",
        type: "string",
        default: "",
        description:
          "Conditionally required if the worker is a contractor. Employee workers fallback to the corporate helper's company name when the instance was setup.",
      },
      {
        displayName: "Custom Attributes",
        name: "updateworker_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this worker",
      },
      {
        displayName: "Employee Type",
        name: "updateworker_b_employee_type",
        type: "options",
        default: "casual",
        options: [
          {
            name: "Casual",
            value: "casual",
          },
          {
            name: "Full Time",
            value: "full_time",
          },
          {
            name: "Part Time",
            value: "part_time",
          },
        ],
        description: "Conditionally required if worker is an employee",
      },
      {
        displayName: "Engagement Type",
        name: "updateworker_b_engagement_type",
        type: "options",
        default: "contractor",
        options: [
          {
            name: "Contractor",
            value: "contractor",
          },
          {
            name: "Employee",
            value: "employee",
          },
          {
            name: "Volunteer",
            value: "volunteer",
          },
        ],
        description:
          "Third-party providers (workers with a 'supplier' or 'clinician' role) are always contractors; any other value supplied for them is coerced to 'contractor'",
      },
      {
        displayName: "Flagged By Admin",
        name: "updateworker_b_flagged_by_admin",
        type: "boolean",
        default: false,
        description:
          "Whether this flag overrides the worker's opportunity_filter and stops showing such worker in worker's searches",
      },
      {
        displayName: "GST Registered",
        name: "updateworker_b_gst_registered",
        type: "boolean",
        default: false,
        description:
          "Whether only important if the worker is a contractor. Default: false.",
      },
      {
        displayName: "Hide Product Prices",
        name: "updateworker_b_hide_product_prices",
        type: "boolean",
        default: false,
        description:
          "Whether only important if the worker is a contractor. Default: false.",
      },
      {
        displayName: "Matching Preference IDs",
        name: "updateworker_b_matching_preference_ids",
        type: "json",
        default: "[]",
        description: "Sets the matching Preference IDs",
      },
      {
        displayName: "Note",
        name: "updateworker_b_note",
        type: "string",
        default: "",
        description: "Sets the note",
      },
      {
        displayName: "Opportunity Filter",
        name: "updateworker_b_opportunity_filter",
        type: "options",
        default: "all",
        options: [
          {
            name: "All",
            value: "all",
          },
          {
            name: "Contracted Members",
            value: "contracted_members",
          },
          {
            name: "None",
            value: "none",
          },
          {
            name: "Verified Memberships",
            value: "verified_memberships",
          },
        ],
        description: "Sets the opportunity Filter",
      },
      {
        displayName: "Pending",
        name: "updateworker_b_pending",
        type: "boolean",
        default: false,
        description:
          "Whether this flag sets the worker as pending. They still show up in searches but they can't be scheduled for visits.",
      },
      {
        displayName: "Pending Reason",
        name: "updateworker_b_pending_reason",
        type: "string",
        default: "",
        description: "The reason why the worker is pending",
      },
      {
        displayName: "Provider Travel Chargeable",
        name: "updateworker_b_provider_travel_chargeable",
        type: "boolean",
        default: false,
        description: "Whether to set the provider Travel Chargeable",
      },
      {
        displayName: "Roles",
        name: "updateworker_b_roles",
        type: "json",
        default: "[]",
        description:
          "Roles can't be mixed across families: the 'carer' role can't be combined with 'supplier' or 'clinician'",
      },
      {
        displayName: "Service IDs",
        name: "updateworker_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updateworkerleave_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Leave ID",
    name: "updateworkerleave_p_leave_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    description: "The leave ID to use in the request path",
  },

  {
    displayName: "State",
    name: "updateworkerleave_b_state",
    type: "options",
    required: true,
    default: "approved",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    options: [
      {
        name: "Approved",
        value: "approved",
      },
      {
        name: "Cancelled",
        value: "cancelled",
      },
      {
        name: "Pending",
        value: "pending",
      },
    ],
    description: "The state the worker leave is currently in",
  },

  {
    displayName: "Reason ID",
    name: "updateworkerleave_b_reason_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    description: "The ID of the leave_reason record",
  },

  {
    displayName: "Beginning At",
    name: "updateworkerleave_b_beginning_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    description: "The datetime the worker leave starts on",
  },

  {
    displayName: "Ending At",
    name: "updateworkerleave_b_ending_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    description: "The datetime the worker leave ends on",
  },

  {
    displayName: "Update Fields",
    name: "fields_542",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerleave"],
      },
    },
    options: [
      {
        displayName: "Note",
        name: "updateworkerleave_b_note",
        type: "string",
        default: "",
        description: "A note about the reason for taking leave",
      },
    ],
  },

  {
    displayName: "Note ID",
    name: "updateworkernote_p_note_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkernote"],
      },
    },
    description: "The note ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_497",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkernote"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "updateworkernote_b_category_id",
        type: "number",
        default: 0,
        description: "The ID of the category this note should be filed under",
      },
      {
        displayName: "Content",
        name: "updateworkernote_b_content",
        type: "string",
        default: "",
        description:
          "The body content for the worker note. HTML markup is accepted.",
      },
      {
        displayName: "Pinned",
        name: "updateworkernote_b_pinned",
        type: "boolean",
        default: false,
        description:
          "Whether this note should be pinned to the top of the worker's notebook",
      },
      {
        displayName: "Tag IDs",
        name: "updateworkernote_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The IDs of the notebook tags to be applied to this note",
      },
      {
        displayName: "Title",
        name: "updateworkernote_b_title",
        type: "string",
        default: "",
        description: "The title for the worker note",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updateworkerrate_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerrate"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "updateworkerrate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerrate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_511",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerrate"],
      },
    },
    options: [
      {
        displayName: "Company Percentage",
        name: "updateworkerrate_b_company_percentage",
        type: "string",
        default: "",
        description:
          "The share of the price retained by the company, as a decimal between 0 and 1",
      },
      {
        displayName: "Price Cents",
        name: "updateworkerrate_b_price_cents",
        type: "number",
        default: 0,
        description: "The price the worker charges for this rate, in cents",
      },
    ],
  },

  {
    displayName: "Worker ID",
    name: "updateworkerverification_p_worker_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerverification"],
      },
    },
    description: "The worker ID to use in the request path",
  },

  {
    displayName: "Worker Verification ID",
    name: "updateworkerverification_p_worker_verification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerverification"],
      },
    },
    description: "The worker Verification ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_534",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkerverification"],
      },
    },
    options: [
      {
        displayName: "Document Number",
        name: "updateworkerverification_b_document_number",
        type: "string",
        default: "",
        description:
          "Verification Document Number - (It's required if the verification requires document number, it's optional if verification does not require document number, and it's Ignored if verification document number requirement is disabled)",
      },
      {
        displayName: "Expires On",
        name: "updateworkerverification_b_expires_on",
        type: "dateTime",
        default: "",
        description:
          "The expiry date of the verification. Leaving expiry date blank means this verification will not expire.",
      },
      {
        displayName: "Verification ID",
        name: "updateworkerverification_b_verification_id",
        type: "number",
        default: 0,
        description: "The verification's ID",
      },
      {
        displayName: "Worker Verification File ID",
        name: "updateworkerverification_b_worker_verification_file_id",
        type: "number",
        default: 0,
        description: "The ID of a verification file previously uploaded",
      },
    ],
  },
];
