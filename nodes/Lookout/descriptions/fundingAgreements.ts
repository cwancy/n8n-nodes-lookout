import type { INodeProperties } from "n8n-workflow";

const resource = "fundingAgreements";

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
        name: "Add CHSP Service To Outlet",
        value: "createoutletchspservice",
        action: "Add CHSP service to outlet",
      },
      {
        name: "Approve An Agreement Request",
        value: "approveagreementrequest",
        action: "Approve an agreement request",
      },
      {
        name: "Archive Custom Funding Scheme",
        value: "archivecustomfundingscheme",
        action: "Archive custom funding scheme",
      },
      {
        name: "Archive Outlet",
        value: "archiveoutlet",
        action: "Archive outlet",
      },
      {
        name: "Cancel An Agreement Request",
        value: "cancelagreementrequest",
        action: "Cancel an agreement request",
      },
      {
        name: "Create CHSP Outlet",
        value: "createoutlet",
        action: "Create CHSP outlet",
      },
      {
        name: "Create Custom Funding Scheme",
        value: "createcustomfundingscheme",
        action: "Create custom funding scheme",
      },
      {
        name: "List All CHSP Outlets",
        value: "getoutlets",
        action: "List all CHSP outlets",
      },
      {
        name: "List All Custom Funding Schemes",
        value: "getcustomfundingschemes",
        action: "List all custom funding schemes",
      },
      {
        name: "Remove CHSP Service From Outlet",
        value: "deleteoutletchspservice",
        action: "Remove CHSP service from outlet",
      },
      {
        name: "Retrieve An Agreement Request",
        value: "getagreementrequest",
        action: "Retrieve an agreement request",
      },
      {
        name: "Retrieve CHSP Outlet",
        value: "getoutlet",
        action: "Retrieve CHSP outlet",
      },
      {
        name: "Retrieve Custom Funding Scheme",
        value: "getcustomfundingscheme",
        action: "Retrieve custom funding scheme",
      },
      {
        name: "Unarchive Custom Funding Scheme",
        value: "unarchivecustomfundingscheme",
        action: "Unarchive custom funding scheme",
      },
      {
        name: "Unarchive Outlet",
        value: "unarchiveoutlet",
        action: "Unarchive outlet",
      },
      {
        name: "Update Custom Funding Scheme",
        value: "updatecustomfundingscheme",
        action: "Update custom funding scheme",
      },
      {
        name: "Update Outlet CHSP Service",
        value: "updateoutletchspservice",
        action: "Update outlet CHSP service",
      },
      {
        name: "Upload Agreement Request Received Document",
        value: "createagreementrequestreceiveddocument",
        action: "Upload agreement request received document",
      },
      {
        name: "Upload Agreement Request Sent Document",
        value: "createagreementrequestsentdocument",
        action: "Upload agreement request sent document",
      },
    ],
    default: "createoutletchspservice",
  },

  {
    displayName: "Agreement Request ID",
    name: "approveagreementrequest_p_agreement_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveagreementrequest"],
      },
    },
    description: "The agreement Request ID to use in the request path",
  },

  {
    displayName: "Custom Funding Scheme ID",
    name: "archivecustomfundingscheme_p_custom_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecustomfundingscheme"],
      },
    },
    description: "The custom Funding Scheme ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivecustomfundingscheme_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecustomfundingscheme"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Outlet ID",
    name: "archiveoutlet_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveoutlet"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveoutlet_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveoutlet"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Agreement Request ID",
    name: "cancelagreementrequest_p_agreement_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["cancelagreementrequest"],
      },
    },
    description: "The agreement Request ID to use in the request path",
  },

  {
    displayName: "Agreement Request ID",
    name: "createagreementrequestreceiveddocument_p_agreement_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createagreementrequestreceiveddocument"],
      },
    },
    description: "The agreement Request ID to use in the request path",
  },

  {
    displayName: "Agreement Request ID",
    name: "createagreementrequestsentdocument_p_agreement_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createagreementrequestsentdocument"],
      },
    },
    description: "The agreement Request ID to use in the request path",
  },

  {
    displayName: "Name",
    name: "createcustomfundingscheme_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcustomfundingscheme"],
      },
    },
    description: "The name of the custom funding scheme",
  },

  {
    displayName: "Name",
    name: "createoutlet_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createoutlet"],
      },
    },
    description: "The name of the CHSP outlet",
  },

  {
    displayName: "Government ID",
    name: "createoutlet_b_government_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createoutlet"],
      },
    },
    description: "The DEX/government identifier for this outlet",
  },

  {
    displayName: "Additional Fields",
    name: "fields_298",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createoutlet"],
      },
    },
    options: [
      {
        displayName: "Chsp Services",
        name: "createoutlet_b_chsp_services",
        type: "json",
        default: "[]",
        description: "List of CHSP service types provided by this outlet",
      },
    ],
  },

  {
    displayName: "Outlet ID",
    name: "createoutletchspservice_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createoutletchspservice"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "Chsp Service Type ID",
    name: "createoutletchspservice_b_chsp_service_type_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createoutletchspservice"],
      },
    },
    description:
      "The CHSP service type ID for this outlet, matched against FundingScheme::ServiceType",
  },

  {
    displayName: "Outlet ID",
    name: "deleteoutletchspservice_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteoutletchspservice"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteoutletchspservice_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteoutletchspservice"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Agreement Request ID",
    name: "getagreementrequest_p_agreement_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getagreementrequest"],
      },
    },
    description: "The agreement Request ID to use in the request path",
  },

  {
    displayName: "Custom Funding Scheme ID",
    name: "getcustomfundingscheme_p_custom_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomfundingscheme"],
      },
    },
    description: "The custom Funding Scheme ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getcustomfundingschemes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomfundingschemes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getcustomfundingschemes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomfundingschemes"],
        getcustomfundingschemes_return_all: [false],
      },
    },
  },

  {
    displayName: "Outlet ID",
    name: "getoutlet_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getoutlet"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getoutlets_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getoutlets"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getoutlets_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getoutlets"],
        getoutlets_return_all: [false],
      },
    },
  },

  {
    displayName: "Custom Funding Scheme ID",
    name: "unarchivecustomfundingscheme_p_custom_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivecustomfundingscheme"],
      },
    },
    description: "The custom Funding Scheme ID to use in the request path",
  },

  {
    displayName: "Outlet ID",
    name: "unarchiveoutlet_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveoutlet"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "Custom Funding Scheme ID",
    name: "updatecustomfundingscheme_p_custom_funding_scheme_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustomfundingscheme"],
      },
    },
    description: "The custom Funding Scheme ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_307",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecustomfundingscheme"],
      },
    },
    options: [
      {
        displayName: "Name",
        name: "updatecustomfundingscheme_b_name",
        type: "string",
        default: "",
        description: "The name of the custom funding scheme",
      },
    ],
  },

  {
    displayName: "Outlet ID",
    name: "updateoutletchspservice_p_outlet_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateoutletchspservice"],
      },
    },
    description: "The outlet ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "updateoutletchspservice_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateoutletchspservice"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_302",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateoutletchspservice"],
      },
    },
    options: [
      {
        displayName: "Chsp Service Type ID",
        name: "updateoutletchspservice_b_chsp_service_type_id",
        type: "number",
        default: 0,
        description:
          "The CHSP service type ID for this outlet, matched against FundingScheme::ServiceType",
      },
    ],
  },
];
