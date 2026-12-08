import type { INodeProperties } from "n8n-workflow";

const resource = "configurationCustomFields";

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
        name: "Archive Archive Reason",
        value: "archivearchivereason",
        action: "Archive archive reason",
      },
      {
        name: "Archive Third Party Link",
        value: "archivethirdpartylink",
        action: "Archive third party link",
      },
      {
        name: "Create A Custom Form Response",
        value: "createcustomformsresponse",
        action: "Create a custom form response",
      },
      {
        name: "Create Archive Reason",
        value: "createarchivereason",
        action: "Create archive reason",
      },
      {
        name: "Create Custom Attribute For Award Rules",
        value: "createawardrulecustomattribute",
        action: "Create custom attribute for award rules",
      },
      {
        name: "Create Custom Attribute For Clients",
        value: "createclientcustomattribute",
        action: "Create custom attribute for clients",
      },
      {
        name: "Create Custom Attribute For Communities",
        value: "createcommunitycustomattribute",
        action: "Create custom attribute for communities",
      },
      {
        name: "Create Custom Attribute For Events",
        value: "createeventcustomattribute",
        action: "Create custom attribute for events",
      },
      {
        name: "Create Custom Attribute For Funding Schemes",
        value: "createfundingschemecustomattribute",
        action: "Create custom attribute for funding schemes",
      },
      {
        name: "Create Custom Attribute For Profiles",
        value: "createprofilecustomattribute",
        action: "Create custom attribute for profiles",
      },
      {
        name: "Create Custom Attribute For Purchase Order Lines",
        value: "createpurchaseorderlinecustomattribute",
        action: "Create custom attribute for purchase order lines",
      },
      {
        name: "Create Custom Attribute For Purchase Orders",
        value: "createpurchaseordercustomattribute",
        action: "Create custom attribute for purchase orders",
      },
      {
        name: "Create Custom Attribute For Rates",
        value: "createratecustomattribute",
        action: "Create custom attribute for rates",
      },
      {
        name: "Create Custom Attribute For Roster Items",
        value: "createrosteritemcustomattribute",
        action: "Create custom attribute for roster items",
      },
      {
        name: "Create Custom Attribute For Staffers",
        value: "createstaffercustomattribute",
        action: "Create custom attribute for staffers",
      },
      {
        name: "Create Custom Attribute For Supplier Invoices",
        value: "createsupplierinvoicecustomattribute",
        action: "Create custom attribute for supplier invoices",
      },
      {
        name: "Create Custom Attribute For Visits",
        value: "createvisitcustomattribute",
        action: "Create custom attribute for visits",
      },
      {
        name: "Create Custom Attribute For Workers",
        value: "createworkercustomattribute",
        action: "Create custom attribute for workers",
      },
      {
        name: "Create Custom Public Holiday",
        value: "createcustompublicholiday",
        action: "Create custom public holiday",
      },
      {
        name: "Create Notebook Category",
        value: "createnotebookcategory",
        action: "Create notebook category",
      },
      {
        name: "Create Third Party Link",
        value: "createthirdpartylink",
        action: "Create third party link",
      },
      {
        name: "Delete Custom Public Holiday",
        value: "deletecustompublicholiday",
        action: "Delete custom public holiday",
      },
      {
        name: "List All Archive Reasons",
        value: "getarchivereasons",
        action: "List all archive reasons",
      },
      {
        name: "List All Custom Attributes For Award Rules",
        value: "getawardrulecustomattributes",
        action: "List all custom attributes for award rules",
      },
      {
        name: "List All Custom Attributes For Clients",
        value: "getclientcustomattributes",
        action: "List all custom attributes for clients",
      },
      {
        name: "List All Custom Attributes For Communities",
        value: "getcommunitycustomattributes",
        action: "List all custom attributes for communities",
      },
      {
        name: "List All Custom Attributes For Events",
        value: "geteventcustomattributes",
        action: "List all custom attributes for events",
      },
      {
        name: "List All Custom Attributes For Funding Schemes",
        value: "getfundingschemecustomattributes",
        action: "List all custom attributes for funding schemes",
      },
      {
        name: "List All Custom Attributes For Profiles",
        value: "getprofilecustomattributes",
        action: "List all custom attributes for profiles",
      },
      {
        name: "List All Custom Attributes For Purchase Order Lines",
        value: "getpurchaseorderlinecustomattributes",
        action: "List all custom attributes for purchase order lines",
      },
      {
        name: "List All Custom Attributes For Purchase Orders",
        value: "getpurchaseordercustomattributes",
        action: "List all custom attributes for purchase orders",
      },
      {
        name: "List All Custom Attributes For Rates",
        value: "getratecustomattributes",
        action: "List all custom attributes for rates",
      },
      {
        name: "List All Custom Attributes For Roster Items",
        value: "getrosteritemcustomattributes",
        action: "List all custom attributes for roster items",
      },
      {
        name: "List All Custom Attributes For Staffers",
        value: "getstaffercustomattributes",
        action: "List all custom attributes for staffers",
      },
      {
        name: "List All Custom Attributes For Supplier Invoices",
        value: "getsupplierinvoicecustomattributes",
        action: "List all custom attributes for supplier invoices",
      },
      {
        name: "List All Custom Attributes For Visits",
        value: "getvisitcustomattributes",
        action: "List all custom attributes for visits",
      },
      {
        name: "List All Custom Attributes For Workers",
        value: "getworkercustomattributes",
        action: "List all custom attributes for workers",
      },
      {
        name: "List All Custom Form Requests",
        value: "getcustomformsrequests",
        action: "List all custom form requests",
      },
      {
        name: "List All Custom Form Responses",
        value: "getcustomformsresponses",
        action: "List all custom form responses",
      },
      {
        name: "List All Custom Form Templates",
        value: "getcustomformstemplates",
        action: "List all custom form templates",
      },
      {
        name: "List All Custom Public Holidays",
        value: "getcustompublicholidays",
        action: "List all custom public holidays",
      },
      {
        name: "List All Notebook Categories",
        value: "getnotebookcategories",
        action: "List all notebook categories",
      },
      {
        name: "List All Third Party Links",
        value: "getthirdpartylinks",
        action: "List all third party links",
      },
      {
        name: "Retrieve A Custom Form Request",
        value: "getcustomformsrequest",
        action: "Retrieve a custom form request",
      },
      {
        name: "Retrieve A Custom Form Response",
        value: "getcustomformsresponse",
        action: "Retrieve a custom form response",
      },
      {
        name: "Retrieve A Custom Form Template",
        value: "getcustomformstemplate",
        action: "Retrieve a custom form template",
      },
      {
        name: "Retrieve Archive Reason",
        value: "getarchivereason",
        action: "Retrieve archive reason",
      },
      {
        name: "Retrieve Custom Attribute For Award Rules",
        value: "getawardrulecustomattribute",
        action: "Retrieve custom attribute for award rules",
      },
      {
        name: "Retrieve Custom Attribute For Clients",
        value: "getclientcustomattribute",
        action: "Retrieve custom attribute for clients",
      },
      {
        name: "Retrieve Custom Attribute For Communities",
        value: "getcommunitycustomattribute",
        action: "Retrieve custom attribute for communities",
      },
      {
        name: "Retrieve Custom Attribute For Events",
        value: "geteventcustomattribute",
        action: "Retrieve custom attribute for events",
      },
      {
        name: "Retrieve Custom Attribute For Funding Schemes",
        value: "getfundingschemecustomattribute",
        action: "Retrieve custom attribute for funding schemes",
      },
      {
        name: "Retrieve Custom Attribute For Profiles",
        value: "getprofilecustomattribute",
        action: "Retrieve custom attribute for profiles",
      },
      {
        name: "Retrieve Custom Attribute For Purchase Order Lines",
        value: "getpurchaseorderlinecustomattribute",
        action: "Retrieve custom attribute for purchase order lines",
      },
      {
        name: "Retrieve Custom Attribute For Purchase Orders",
        value: "getpurchaseordercustomattribute",
        action: "Retrieve custom attribute for purchase orders",
      },
      {
        name: "Retrieve Custom Attribute For Rates",
        value: "getratecustomattribute",
        action: "Retrieve custom attribute for rates",
      },
      {
        name: "Retrieve Custom Attribute For Roster Items",
        value: "getrosteritemcustomattribute",
        action: "Retrieve custom attribute for roster items",
      },
      {
        name: "Retrieve Custom Attribute For Staffers",
        value: "getstaffercustomattribute",
        action: "Retrieve custom attribute for staffers",
      },
      {
        name: "Retrieve Custom Attribute For Supplier Invoices",
        value: "getsupplierinvoicecustomattribute",
        action: "Retrieve custom attribute for supplier invoices",
      },
      {
        name: "Retrieve Custom Attribute For Visits",
        value: "getvisitcustomattribute",
        action: "Retrieve custom attribute for visits",
      },
      {
        name: "Retrieve Custom Attribute For Workers",
        value: "getworkercustomattribute",
        action: "Retrieve custom attribute for workers",
      },
      {
        name: "Retrieve Custom Public Holiday",
        value: "getcustompublicholiday",
        action: "Retrieve custom public holiday",
      },
      {
        name: "Retrieve Notebook Category",
        value: "getnotebookcategory",
        action: "Retrieve notebook category",
      },
      {
        name: "Unarchive Archive Reason",
        value: "unarchivearchivereason",
        action: "Unarchive archive reason",
      },
      {
        name: "Unarchive Third Party Link",
        value: "unarchivethirdpartylink",
        action: "Unarchive third party link",
      },
      {
        name: "Update A Custom Form Response",
        value: "updatecustomformsresponse",
        action: "Update a custom form response",
      },
      {
        name: "Update Archive Reason",
        value: "updatearchivereason",
        action: "Update archive reason",
      },
      {
        name: "Update Custom Attribute For Award Rules",
        value: "updateawardrulecustomattribute",
        action: "Update custom attribute for award rules",
      },
      {
        name: "Update Custom Attribute For Clients",
        value: "updateclientcustomattribute",
        action: "Update custom attribute for clients",
      },
      {
        name: "Update Custom Attribute For Communities",
        value: "updatecommunitycustomattribute",
        action: "Update custom attribute for communities",
      },
      {
        name: "Update Custom Attribute For Events",
        value: "updateeventcustomattribute",
        action: "Update custom attribute for events",
      },
      {
        name: "Update Custom Attribute For Funding Schemes",
        value: "updatefundingschemecustomattribute",
        action: "Update custom attribute for funding schemes",
      },
      {
        name: "Update Custom Attribute For Profiles",
        value: "updateprofilecustomattribute",
        action: "Update custom attribute for profiles",
      },
      {
        name: "Update Custom Attribute For Purchase Order Lines",
        value: "updatepurchaseorderlinecustomattribute",
        action: "Update custom attribute for purchase order lines",
      },
      {
        name: "Update Custom Attribute For Purchase Orders",
        value: "updatepurchaseordercustomattribute",
        action: "Update custom attribute for purchase orders",
      },
      {
        name: "Update Custom Attribute For Rates",
        value: "updateratecustomattribute",
        action: "Update custom attribute for rates",
      },
      {
        name: "Update Custom Attribute For Roster Items",
        value: "updaterosteritemcustomattribute",
        action: "Update custom attribute for roster items",
      },
      {
        name: "Update Custom Attribute For Staffers",
        value: "updatestaffercustomattribute",
        action: "Update custom attribute for staffers",
      },
      {
        name: "Update Custom Attribute For Supplier Invoices",
        value: "updatesupplierinvoicecustomattribute",
        action: "Update custom attribute for supplier invoices",
      },
      {
        name: "Update Custom Attribute For Visits",
        value: "updatevisitcustomattribute",
        action: "Update custom attribute for visits",
      },
      {
        name: "Update Custom Attribute For Workers",
        value: "updateworkercustomattribute",
        action: "Update custom attribute for workers",
      },
      {
        name: "Update Custom Public Holiday",
        value: "updatecustompublicholiday",
        action: "Update custom public holiday",
      },
      {
        name: "Update Notebook Category",
        value: "updatenotebookcategory",
        action: "Update notebook category",
      },
      {
        name: "Update Third Party Link",
        value: "updatethirdpartylink",
        action: "Update third party link",
      },
    ],
    default: "archivearchivereason",
  },

  {
    displayName: "Archive Reason ID",
    name: "archivearchivereason_p_archive_reason_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivearchivereason"],
      },
    },
    description: "The archive Reason ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivearchivereason_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivearchivereason"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Third Party Link ID",
    name: "archivethirdpartylink_p_third_party_link_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivethirdpartylink"],
      },
    },
    description: "The third Party Link ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivethirdpartylink_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivethirdpartylink"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Reason",
    name: "createarchivereason_b_reason",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createarchivereason"],
      },
    },
    description: "The description of the archive reason",
  },

  {
    displayName: "Visibility Scope",
    name: "createarchivereason_b_visibility_scope",
    type: "options",
    required: true,
    default: "helpers",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createarchivereason"],
      },
    },
    options: [
      {
        name: "Helpers",
        value: "helpers",
      },
      {
        name: "Memberships",
        value: "memberships",
      },
      {
        name: "Shared",
        value: "shared",
      },
    ],
    description: "Which models this reason is visible to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_209",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createarchivereason"],
      },
    },
    options: [
      {
        displayName: "Reporting Code",
        name: "createarchivereason_b_reporting_code",
        type: "string",
        default: "",
        description: "Optional non-unique code for external reporting systems",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createawardrulecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrulecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createawardrulecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrulecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createawardrulecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrulecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_214",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createawardrulecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createawardrulecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createawardrulecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createawardrulecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createawardrulecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createawardrulecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createclientcustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createclientcustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createclientcustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_218",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createclientcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createclientcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createclientcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createclientcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createclientcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createclientcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createcommunitycustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcommunitycustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createcommunitycustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcommunitycustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createcommunitycustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcommunitycustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_222",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcommunitycustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createcommunitycustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createcommunitycustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createcommunitycustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createcommunitycustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createcommunitycustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Template ID",
    name: "createcustomformsresponse_b_template_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustomformsresponse"],
      },
    },
    description: "ID of the custom form template to respond to",
  },

  {
    displayName: "Subject ID",
    name: "createcustomformsresponse_b_subject_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustomformsresponse"],
      },
    },
    description: "Profile ID of the subject of this response",
  },

  {
    displayName: "Data",
    name: "createcustomformsresponse_b_data",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustomformsresponse"],
      },
    },
    description: "Form field values keyed by field name",
  },

  {
    displayName: "Name",
    name: "createcustompublicholiday_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustompublicholiday"],
      },
    },
    description: "The name of the custom public holiday",
  },

  {
    displayName: "Observed On",
    name: "createcustompublicholiday_b_observed_on",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustompublicholiday"],
      },
    },
    description: "The date this holiday is observed on",
  },

  {
    displayName: "Community IDs",
    name: "createcustompublicholiday_b_community_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustompublicholiday"],
      },
    },
    description:
      "The community IDs this holiday applies to. Must contain at least one community.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_279",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustompublicholiday"],
      },
    },
    options: [
      {
        displayName: "Repeat",
        name: "createcustompublicholiday_b_repeat",
        type: "boolean",
        default: false,
        description: "Whether this holiday repeats on the same date every year",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createeventcustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventcustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createeventcustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventcustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createeventcustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventcustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_226",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createeventcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createeventcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createeventcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createeventcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createeventcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createfundingschemecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfundingschemecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createfundingschemecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfundingschemecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createfundingschemecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfundingschemecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_230",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createfundingschemecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Funding Scheme Names",
        name: "createfundingschemecustomattribute_b_funding_scheme_names",
        type: "json",
        default: "[]",
        description:
          'The funding scheme types (built-in scheme type codes, e.g. "hcp", and/or custom funding scheme type names) this custom attribute applies to. If empty, the custom attribute applies to all funding schemes.',
      },
      {
        displayName: "Hint",
        name: "createfundingschemecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createfundingschemecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createfundingschemecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createfundingschemecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createfundingschemecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createnotebookcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnotebookcategory"],
      },
    },
    description: "The name of the notebook category",
  },

  {
    displayName: "Notebook Type",
    name: "createnotebookcategory_b_notebook_type",
    type: "options",
    required: true,
    default: "helpers",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createnotebookcategory"],
      },
    },
    options: [
      {
        name: "Helpers",
        value: "helpers",
      },
      {
        name: "Memberships",
        value: "memberships",
      },
      {
        name: "Third Party Providers",
        value: "third_party_providers",
      },
    ],
    description: "The type of notebook the category applies to",
  },

  {
    displayName: "Name",
    name: "createprofilecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofilecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createprofilecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofilecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createprofilecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofilecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_234",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofilecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createprofilecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createprofilecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createprofilecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createprofilecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createprofilecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createpurchaseordercustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseordercustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createpurchaseordercustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseordercustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createpurchaseordercustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseordercustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_238",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseordercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createpurchaseordercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createpurchaseordercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createpurchaseordercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createpurchaseordercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createpurchaseordercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createpurchaseorderlinecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseorderlinecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createpurchaseorderlinecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseorderlinecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createpurchaseorderlinecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseorderlinecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_242",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpurchaseorderlinecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createpurchaseorderlinecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createpurchaseorderlinecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createpurchaseorderlinecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createpurchaseorderlinecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createpurchaseorderlinecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createratecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createratecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createratecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createratecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createratecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createratecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_246",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createratecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createratecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createratecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createratecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createratecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createratecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createrosteritemcustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritemcustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createrosteritemcustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritemcustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createrosteritemcustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritemcustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_250",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createrosteritemcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createrosteritemcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createrosteritemcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createrosteritemcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createrosteritemcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createrosteritemcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createstaffercustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createstaffercustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createstaffercustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createstaffercustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createstaffercustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createstaffercustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_254",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createstaffercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createstaffercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createstaffercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createstaffercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createstaffercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createstaffercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createsupplierinvoicecustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsupplierinvoicecustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createsupplierinvoicecustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsupplierinvoicecustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createsupplierinvoicecustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsupplierinvoicecustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_267",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsupplierinvoicecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createsupplierinvoicecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createsupplierinvoicecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createsupplierinvoicecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createsupplierinvoicecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createsupplierinvoicecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Title",
    name: "createthirdpartylink_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartylink"],
      },
    },
    description: "The name of the link",
  },

  {
    displayName: "Description",
    name: "createthirdpartylink_b_description",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartylink"],
      },
    },
    description: "A short description of the link",
  },

  {
    displayName: "URL",
    name: "createthirdpartylink_b_url",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartylink"],
      },
    },
    description: "The URL the link points to",
  },

  {
    displayName: "Location",
    name: "createthirdpartylink_b_location",
    type: "options",
    required: true,
    default: "account_menu",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartylink"],
      },
    },
    options: [
      {
        name: "Account Menu",
        value: "account_menu",
      },
      {
        name: "Schedule Actions",
        value: "schedule_actions",
      },
    ],
    description: "Where the link should appear in the UI",
  },

  {
    displayName: "Additional Fields",
    name: "fields_287",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createthirdpartylink"],
      },
    },
    options: [
      {
        displayName: "Icon Label",
        name: "createthirdpartylink_b_icon_label",
        type: "options",
        default: "announcement",
        options: [
          {
            name: "Announcement",
            value: "announcement",
          },
          {
            name: "Chart",
            value: "chart",
          },
          {
            name: "Companionship",
            value: "companionship",
          },
          {
            name: "Contract",
            value: "contract",
          },
          {
            name: "Credit Card",
            value: "creditcard",
          },
          {
            name: "Domestic Assistance",
            value: "domestic_assistance",
          },
          {
            name: "Driving Community Access",
            value: "driving_community_access",
          },
          {
            name: "Email",
            value: "email",
          },
          {
            name: "Exercise",
            value: "exercise",
          },
          {
            name: "Goals",
            value: "goals",
          },
          {
            name: "Happy Sad",
            value: "happysad",
          },
          {
            name: "Home Administration",
            value: "home_administration",
          },
          {
            name: "Home Handyman",
            value: "home_handyman",
          },
          {
            name: "Important",
            value: "important",
          },
          {
            name: "Insights",
            value: "insights",
          },
          {
            name: "Invoice",
            value: "invoice",
          },
          {
            name: "Laundry",
            value: "laundry",
          },
          {
            name: "Light Bulb",
            value: "lightbulb",
          },
          {
            name: "Lightning Bolt Head",
            value: "lightningbolt_head",
          },
          {
            name: "Locations",
            value: "locations",
          },
          {
            name: "Manual Handling",
            value: "manual_handling",
          },
          {
            name: "Meal",
            value: "meal",
          },
          {
            name: "Medication Support",
            value: "medication_support",
          },
          {
            name: "Membership Card",
            value: "membership_card",
          },
          {
            name: "Mental Health",
            value: "mentalhealth",
          },
          {
            name: "Messages",
            value: "messages",
          },
          {
            name: "Misc",
            value: "misc",
          },
          {
            name: "Mobile",
            value: "mobile",
          },
          {
            name: "Money",
            value: "money",
          },
          {
            name: "Night Time",
            value: "nighttime",
          },
          {
            name: "Notebook Edit",
            value: "notebook_edit",
          },
          {
            name: "Notebook View",
            value: "notebook_view",
          },
          {
            name: "Nursing",
            value: "nursing",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "People",
            value: "people",
          },
          {
            name: "People Alt",
            value: "people_alt",
          },
          {
            name: "Person",
            value: "person",
          },
          {
            name: "Personal Care",
            value: "personal_care",
          },
          {
            name: "Pets",
            value: "pets",
          },
          {
            name: "Phone Call",
            value: "phonecall",
          },
          {
            name: "Phonecall Alt",
            value: "phonecall_alt",
          },
          {
            name: "Question",
            value: "question",
          },
          {
            name: "Schedule",
            value: "schedule",
          },
          {
            name: "Search",
            value: "search",
          },
          {
            name: "Secure",
            value: "secure",
          },
          {
            name: "Shining Heart",
            value: "shiningheart",
          },
          {
            name: "Shopping",
            value: "shopping",
          },
          {
            name: "Specialist Healthcare",
            value: "specialist_healthcare",
          },
          {
            name: "Survey",
            value: "survey",
          },
          {
            name: "Telehelp",
            value: "telehelp",
          },
          {
            name: "Thumb",
            value: "thumb",
          },
          {
            name: "Warning",
            value: "warning",
          },
          {
            name: "Wheelchair",
            value: "wheelchair",
          },
          {
            name: "Withdrawal",
            value: "withdrawal",
          },
          {
            name: "Yard Maintenance",
            value: "yard_maintenance",
          },
        ],
        description: 'The icon shown alongside the link. Defaults to "misc".',
      },
      {
        displayName: "Visibility",
        name: "createthirdpartylink_b_visibility",
        type: "options",
        default: "everyone",
        options: [
          {
            name: "Everyone",
            value: "everyone",
          },
          {
            name: "Helpers",
            value: "helpers",
          },
          {
            name: "Members",
            value: "members",
          },
        ],
        description: 'Who the link is visible to. Defaults to "everyone".',
      },
    ],
  },

  {
    displayName: "Name",
    name: "createvisitcustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitcustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createvisitcustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitcustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createvisitcustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitcustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_258",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createvisitcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createvisitcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createvisitcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createvisitcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createvisitcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createworkercustomattribute_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkercustomattribute"],
      },
    },
    description: "The name of the custom attribute",
  },

  {
    displayName: "Key",
    name: "createworkercustomattribute_b_key",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkercustomattribute"],
      },
    },
    description: "The unique key used to reference the custom attribute",
  },

  {
    displayName: "Field Type",
    name: "createworkercustomattribute_b_field_type",
    type: "options",
    required: true,
    default: "checkboxes",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkercustomattribute"],
      },
    },
    options: [
      {
        name: "Checkboxes",
        value: "checkboxes",
      },
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Dropdown",
        value: "dropdown",
      },
      {
        name: "External Identifier",
        value: "external_identifier",
      },
      {
        name: "File",
        value: "file",
      },
      {
        name: "HTML",
        value: "html",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Radios",
        value: "radios",
      },
      {
        name: "Tag",
        value: "tag",
      },
      {
        name: "Text",
        value: "text",
      },
      {
        name: "Text Area",
        value: "textarea",
      },
    ],
    description: "The type of input for the custom attribute",
  },

  {
    displayName: "Additional Fields",
    name: "fields_262",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Hint",
        name: "createworkercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Options",
        name: "createworkercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "createworkercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "createworkercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "createworkercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Public Holiday ID",
    name: "deletecustompublicholiday_p_custom_public_holiday_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecustompublicholiday"],
      },
    },
    description: "The custom Public Holiday ID to use in the request path",
  },

  {
    displayName: "Archive Reason ID",
    name: "getarchivereason_p_archive_reason_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getarchivereason"],
      },
    },
    description: "The archive Reason ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getarchivereasons_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getarchivereasons"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getarchivereasons_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getarchivereasons"],
        getarchivereasons_return_all: [false],
      },
    },
  },

  {
    displayName: "Custom Attribute ID",
    name: "getawardrulecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrulecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getawardrulecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrulecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getawardrulecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrulecustomattributes"],
        getawardrulecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_213",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardrulecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getawardrulecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getclientcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getclientcustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getclientcustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcustomattributes"],
        getclientcustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_217",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getclientcustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getclientcustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getcommunitycustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcommunitycustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcommunitycustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcommunitycustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcommunitycustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcommunitycustomattributes"],
        getcommunitycustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_221",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcommunitycustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getcommunitycustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "ID",
    name: "getcustomformsrequest_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsrequest"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcustomformsrequests_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsrequests"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcustomformsrequests_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsrequests"],
        getcustomformsrequests_return_all: [false],
      },
    },
  },

  {
    displayName: "ID",
    name: "getcustomformsresponse_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsresponse"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcustomformsresponses_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsresponses"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcustomformsresponses_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformsresponses"],
        getcustomformsresponses_return_all: [false],
      },
    },
  },

  {
    displayName: "ID",
    name: "getcustomformstemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformstemplate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcustomformstemplates_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformstemplates"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcustomformstemplates_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomformstemplates"],
        getcustomformstemplates_return_all: [false],
      },
    },
  },

  {
    displayName: "Custom Public Holiday ID",
    name: "getcustompublicholiday_p_custom_public_holiday_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustompublicholiday"],
      },
    },
    description: "The custom Public Holiday ID to use in the request path",
  },

  {
    displayName: "Custom Attribute ID",
    name: "geteventcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "geteventcustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventcustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "geteventcustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventcustomattributes"],
        geteventcustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_225",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventcustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "geteventcustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getfundingschemecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfundingschemecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getfundingschemecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfundingschemecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getfundingschemecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfundingschemecustomattributes"],
        getfundingschemecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_229",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getfundingschemecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getfundingschemecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getnotebookcategories_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotebookcategories"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getnotebookcategories_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotebookcategories"],
        getnotebookcategories_return_all: [false],
      },
    },
  },

  {
    displayName: "Notebook Category ID",
    name: "getnotebookcategory_p_notebook_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getnotebookcategory"],
      },
    },
    description: "The notebook Category ID to use in the request path",
  },

  {
    displayName: "Custom Attribute ID",
    name: "getprofilecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofilecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getprofilecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofilecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getprofilecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofilecustomattributes"],
        getprofilecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_233",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofilecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getprofilecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getpurchaseordercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseordercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getpurchaseordercustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseordercustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getpurchaseordercustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseordercustomattributes"],
        getpurchaseordercustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_237",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseordercustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getpurchaseordercustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getpurchaseorderlinecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseorderlinecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getpurchaseorderlinecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseorderlinecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getpurchaseorderlinecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseorderlinecustomattributes"],
        getpurchaseorderlinecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_241",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpurchaseorderlinecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getpurchaseorderlinecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getratecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getratecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getratecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getratecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getratecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getratecustomattributes"],
        getratecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_245",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getratecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getratecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getrosteritemcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritemcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getrosteritemcustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritemcustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getrosteritemcustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritemcustomattributes"],
        getrosteritemcustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_249",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteritemcustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getrosteritemcustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getstaffercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getstaffercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getstaffercustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getstaffercustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getstaffercustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getstaffercustomattributes"],
        getstaffercustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_253",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getstaffercustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getstaffercustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getsupplierinvoicecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsupplierinvoicecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getsupplierinvoicecustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsupplierinvoicecustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getsupplierinvoicecustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsupplierinvoicecustomattributes"],
        getsupplierinvoicecustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_268",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsupplierinvoicecustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getsupplierinvoicecustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getthirdpartylinks_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getthirdpartylinks"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getthirdpartylinks_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getthirdpartylinks"],
        getthirdpartylinks_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_286",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getthirdpartylinks"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getthirdpartylinks_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getthirdpartylinks_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getthirdpartylinks_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getthirdpartylinks_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getvisitcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getvisitcustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getvisitcustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcustomattributes"],
        getvisitcustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_257",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getvisitcustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "getworkercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getworkercustomattributes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkercustomattributes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getworkercustomattributes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkercustomattributes"],
        getworkercustomattributes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_261",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkercustomattributes"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getworkercustomattributes_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys field_type, key, name, required, unique.",
      },
    ],
  },

  {
    displayName: "Archive Reason ID",
    name: "unarchivearchivereason_p_archive_reason_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivearchivereason"],
      },
    },
    description: "The archive Reason ID to use in the request path",
  },

  {
    displayName: "Third Party Link ID",
    name: "unarchivethirdpartylink_p_third_party_link_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivethirdpartylink"],
      },
    },
    description: "The third Party Link ID to use in the request path",
  },

  {
    displayName: "Archive Reason ID",
    name: "updatearchivereason_p_archive_reason_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatearchivereason"],
      },
    },
    description: "The archive Reason ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_210",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatearchivereason"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "updatearchivereason_b_reason",
        type: "string",
        default: "",
        description: "The description of the archive reason",
      },
      {
        displayName: "Reporting Code",
        name: "updatearchivereason_b_reporting_code",
        type: "string",
        default: "",
        description: "Optional non-unique code for external reporting systems",
      },
      {
        displayName: "Visibility Scope",
        name: "updatearchivereason_b_visibility_scope",
        type: "options",
        default: "helpers",
        options: [
          {
            name: "Helpers",
            value: "helpers",
          },
          {
            name: "Memberships",
            value: "memberships",
          },
          {
            name: "Shared",
            value: "shared",
          },
        ],
        description: "Which models this reason is visible to",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateawardrulecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrulecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_216",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateawardrulecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateawardrulecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateawardrulecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateawardrulecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateawardrulecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateawardrulecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateawardrulecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateawardrulecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateawardrulecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateclientcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_220",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateclientcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateclientcustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateclientcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateclientcustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateclientcustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateclientcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateclientcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateclientcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateclientcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatecommunitycustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecommunitycustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_224",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecommunitycustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatecommunitycustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatecommunitycustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatecommunitycustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatecommunitycustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatecommunitycustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatecommunitycustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatecommunitycustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatecommunitycustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "ID",
    name: "updatecustomformsresponse_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustomformsresponse"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Data",
    name: "updatecustomformsresponse_b_data",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustomformsresponse"],
      },
    },
    description: "Updated form field values keyed by field name",
  },

  {
    displayName: "Custom Public Holiday ID",
    name: "updatecustompublicholiday_p_custom_public_holiday_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustompublicholiday"],
      },
    },
    description: "The custom Public Holiday ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_281",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustompublicholiday"],
      },
    },
    options: [
      {
        displayName: "Community IDs",
        name: "updatecustompublicholiday_b_community_ids",
        type: "json",
        default: "[]",
        description:
          "The community IDs this holiday applies to. Must contain at least one community.",
      },
      {
        displayName: "Name",
        name: "updatecustompublicholiday_b_name",
        type: "string",
        default: "",
        description: "The name of the custom public holiday",
      },
      {
        displayName: "Observed On",
        name: "updatecustompublicholiday_b_observed_on",
        type: "dateTime",
        default: "",
        description: "The date this holiday is observed on",
      },
      {
        displayName: "Repeat",
        name: "updatecustompublicholiday_b_repeat",
        type: "boolean",
        default: false,
        description: "Whether this holiday repeats on the same date every year",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateeventcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_228",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateeventcustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateeventcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateeventcustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateeventcustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateeventcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateeventcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateeventcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateeventcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatefundingschemecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatefundingschemecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_232",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatefundingschemecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatefundingschemecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Funding Scheme Names",
        name: "updatefundingschemecustomattribute_b_funding_scheme_names",
        type: "json",
        default: "[]",
        description:
          'The funding scheme types (built-in scheme type codes, e.g. "hcp", and/or custom funding scheme type names) this custom attribute applies to. If empty, the custom attribute applies to all funding schemes.',
      },
      {
        displayName: "Hint",
        name: "updatefundingschemecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatefundingschemecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatefundingschemecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatefundingschemecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatefundingschemecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatefundingschemecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatefundingschemecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Notebook Category ID",
    name: "updatenotebookcategory_p_notebook_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatenotebookcategory"],
      },
    },
    description: "The notebook Category ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_285",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatenotebookcategory"],
      },
    },
    options: [
      {
        displayName: "Name",
        name: "updatenotebookcategory_b_name",
        type: "string",
        default: "",
        description: "The name of the notebook category",
      },
      {
        displayName: "Notebook Type",
        name: "updatenotebookcategory_b_notebook_type",
        type: "options",
        default: "helpers",
        options: [
          {
            name: "Helpers",
            value: "helpers",
          },
          {
            name: "Memberships",
            value: "memberships",
          },
          {
            name: "Third Party Providers",
            value: "third_party_providers",
          },
        ],
        description: "The type of notebook the category applies to",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateprofilecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprofilecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_236",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprofilecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateprofilecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateprofilecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateprofilecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateprofilecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateprofilecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateprofilecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateprofilecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateprofilecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatepurchaseordercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepurchaseordercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_240",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepurchaseordercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatepurchaseordercustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatepurchaseordercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatepurchaseordercustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatepurchaseordercustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatepurchaseordercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatepurchaseordercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatepurchaseordercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatepurchaseordercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatepurchaseorderlinecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepurchaseorderlinecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_244",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepurchaseorderlinecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatepurchaseorderlinecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatepurchaseorderlinecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatepurchaseorderlinecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatepurchaseorderlinecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatepurchaseorderlinecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatepurchaseorderlinecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatepurchaseorderlinecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatepurchaseorderlinecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateratecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateratecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_248",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateratecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateratecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateratecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateratecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateratecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateratecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateratecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateratecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateratecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updaterosteritemcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteritemcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_252",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteritemcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updaterosteritemcustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updaterosteritemcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updaterosteritemcustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updaterosteritemcustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updaterosteritemcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updaterosteritemcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updaterosteritemcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updaterosteritemcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatestaffercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatestaffercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_256",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatestaffercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatestaffercustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatestaffercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatestaffercustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatestaffercustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatestaffercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatestaffercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatestaffercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatestaffercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatesupplierinvoicecustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesupplierinvoicecustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_265",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatesupplierinvoicecustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatesupplierinvoicecustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatesupplierinvoicecustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatesupplierinvoicecustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatesupplierinvoicecustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatesupplierinvoicecustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatesupplierinvoicecustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatesupplierinvoicecustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatesupplierinvoicecustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Third Party Link ID",
    name: "updatethirdpartylink_p_third_party_link_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatethirdpartylink"],
      },
    },
    description: "The third Party Link ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_288",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatethirdpartylink"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "updatethirdpartylink_b_description",
        type: "string",
        default: "",
        description: "A short description of the link",
      },
      {
        displayName: "Icon Label",
        name: "updatethirdpartylink_b_icon_label",
        type: "options",
        default: "announcement",
        options: [
          {
            name: "Announcement",
            value: "announcement",
          },
          {
            name: "Chart",
            value: "chart",
          },
          {
            name: "Companionship",
            value: "companionship",
          },
          {
            name: "Contract",
            value: "contract",
          },
          {
            name: "Credit Card",
            value: "creditcard",
          },
          {
            name: "Domestic Assistance",
            value: "domestic_assistance",
          },
          {
            name: "Driving Community Access",
            value: "driving_community_access",
          },
          {
            name: "Email",
            value: "email",
          },
          {
            name: "Exercise",
            value: "exercise",
          },
          {
            name: "Goals",
            value: "goals",
          },
          {
            name: "Happy Sad",
            value: "happysad",
          },
          {
            name: "Home Administration",
            value: "home_administration",
          },
          {
            name: "Home Handyman",
            value: "home_handyman",
          },
          {
            name: "Important",
            value: "important",
          },
          {
            name: "Insights",
            value: "insights",
          },
          {
            name: "Invoice",
            value: "invoice",
          },
          {
            name: "Laundry",
            value: "laundry",
          },
          {
            name: "Light Bulb",
            value: "lightbulb",
          },
          {
            name: "Lightning Bolt Head",
            value: "lightningbolt_head",
          },
          {
            name: "Locations",
            value: "locations",
          },
          {
            name: "Manual Handling",
            value: "manual_handling",
          },
          {
            name: "Meal",
            value: "meal",
          },
          {
            name: "Medication Support",
            value: "medication_support",
          },
          {
            name: "Membership Card",
            value: "membership_card",
          },
          {
            name: "Mental Health",
            value: "mentalhealth",
          },
          {
            name: "Messages",
            value: "messages",
          },
          {
            name: "Misc",
            value: "misc",
          },
          {
            name: "Mobile",
            value: "mobile",
          },
          {
            name: "Money",
            value: "money",
          },
          {
            name: "Night Time",
            value: "nighttime",
          },
          {
            name: "Notebook Edit",
            value: "notebook_edit",
          },
          {
            name: "Notebook View",
            value: "notebook_view",
          },
          {
            name: "Nursing",
            value: "nursing",
          },
          {
            name: "Other",
            value: "other",
          },
          {
            name: "People",
            value: "people",
          },
          {
            name: "People Alt",
            value: "people_alt",
          },
          {
            name: "Person",
            value: "person",
          },
          {
            name: "Personal Care",
            value: "personal_care",
          },
          {
            name: "Pets",
            value: "pets",
          },
          {
            name: "Phone Call",
            value: "phonecall",
          },
          {
            name: "Phonecall Alt",
            value: "phonecall_alt",
          },
          {
            name: "Question",
            value: "question",
          },
          {
            name: "Schedule",
            value: "schedule",
          },
          {
            name: "Search",
            value: "search",
          },
          {
            name: "Secure",
            value: "secure",
          },
          {
            name: "Shining Heart",
            value: "shiningheart",
          },
          {
            name: "Shopping",
            value: "shopping",
          },
          {
            name: "Specialist Healthcare",
            value: "specialist_healthcare",
          },
          {
            name: "Survey",
            value: "survey",
          },
          {
            name: "Telehelp",
            value: "telehelp",
          },
          {
            name: "Thumb",
            value: "thumb",
          },
          {
            name: "Warning",
            value: "warning",
          },
          {
            name: "Wheelchair",
            value: "wheelchair",
          },
          {
            name: "Withdrawal",
            value: "withdrawal",
          },
          {
            name: "Yard Maintenance",
            value: "yard_maintenance",
          },
        ],
        description: 'The icon shown alongside the link. Defaults to "misc".',
      },
      {
        displayName: "Location",
        name: "updatethirdpartylink_b_location",
        type: "options",
        default: "account_menu",
        options: [
          {
            name: "Account Menu",
            value: "account_menu",
          },
          {
            name: "Schedule Actions",
            value: "schedule_actions",
          },
        ],
        description: "Where the link should appear in the UI",
      },
      {
        displayName: "Title",
        name: "updatethirdpartylink_b_title",
        type: "string",
        default: "",
        description: "The name of the link",
      },
      {
        displayName: "URL",
        name: "updatethirdpartylink_b_url",
        type: "string",
        default: "",
        description: "The URL the link points to",
      },
      {
        displayName: "Visibility",
        name: "updatethirdpartylink_b_visibility",
        type: "options",
        default: "everyone",
        options: [
          {
            name: "Everyone",
            value: "everyone",
          },
          {
            name: "Helpers",
            value: "helpers",
          },
          {
            name: "Members",
            value: "members",
          },
        ],
        description: 'Who the link is visible to. Defaults to "everyone".',
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updatevisitcustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitcustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_260",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitcustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updatevisitcustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updatevisitcustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updatevisitcustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updatevisitcustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updatevisitcustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updatevisitcustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updatevisitcustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updatevisitcustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },

  {
    displayName: "Custom Attribute ID",
    name: "updateworkercustomattribute_p_custom_attribute_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkercustomattribute"],
      },
    },
    description: "The custom Attribute ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_264",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkercustomattribute"],
      },
    },
    options: [
      {
        displayName: "Field Type",
        name: "updateworkercustomattribute_b_field_type",
        type: "options",
        default: "checkboxes",
        options: [
          {
            name: "Checkboxes",
            value: "checkboxes",
          },
          {
            name: "Date",
            value: "date",
          },
          {
            name: "Dropdown",
            value: "dropdown",
          },
          {
            name: "External Identifier",
            value: "external_identifier",
          },
          {
            name: "File",
            value: "file",
          },
          {
            name: "HTML",
            value: "html",
          },
          {
            name: "Number",
            value: "number",
          },
          {
            name: "Radios",
            value: "radios",
          },
          {
            name: "Tag",
            value: "tag",
          },
          {
            name: "Text",
            value: "text",
          },
          {
            name: "Text Area",
            value: "textarea",
          },
        ],
        description: "The type of input for the custom attribute",
      },
      {
        displayName: "Hint",
        name: "updateworkercustomattribute_b_hint",
        type: "string",
        default: "",
        description: "A description of the custom attribute's use",
      },
      {
        displayName: "Key",
        name: "updateworkercustomattribute_b_key",
        type: "string",
        default: "",
        description: "The unique key used to reference the custom attribute",
      },
      {
        displayName: "Name",
        name: "updateworkercustomattribute_b_name",
        type: "string",
        default: "",
        description: "The name of the custom attribute",
      },
      {
        displayName: "Options",
        name: "updateworkercustomattribute_b_options",
        type: "json",
        default: "[]",
        description:
          "Only valid for the dropdown, checkboxes, and radios field types",
      },
      {
        displayName: "Required",
        name: "updateworkercustomattribute_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be mandatory to fill out",
      },
      {
        displayName: "Show Null Value",
        name: "updateworkercustomattribute_b_show_null_value",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute should be visible in the application and the Platform API when empty",
      },
      {
        displayName: "Unique",
        name: "updateworkercustomattribute_b_unique",
        type: "boolean",
        default: false,
        description:
          "Whether this custom attribute must contain a unique value",
      },
    ],
  },
];
