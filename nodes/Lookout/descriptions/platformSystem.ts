import type { INodeProperties } from "n8n-workflow";

const resource = "platformSystem";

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
        name: "Create Attachment",
        value: "createattachment",
        action: "Create attachment",
      },
      {
        name: "Create Data Export",
        value: "createdataexport",
        action: "Create data export",
      },
      {
        name: "Create Data Export Template",
        value: "createdataexporttemplate",
        action: "Create data export template",
      },
      {
        name: "Create Profile",
        value: "createprofile",
        action: "Create profile",
      },
      {
        name: "Create Webhook Subscription",
        value: "createwebhooksubscription",
        action: "Create webhook subscription",
      },
      {
        name: "Deactivate Webhook Subscription",
        value: "deactivatewebhooksubscription",
        action: "Deactivate webhook subscription",
      },
      {
        name: "Delete A Profile",
        value: "deleteprofile",
        action: "Delete a profile",
      },
      {
        name: "Disable User",
        value: "disableprofile",
        action: "Disable user",
      },
      {
        name: "Invite Profile As User",
        value: "inviteprofile",
        action: "Invite profile as user",
      },
      {
        name: "List All Columns For A Data Export Dimension",
        value: "getdataexportdimensioncolumns",
        action: "List all columns for a data export dimension",
      },
      {
        name: "List All Data Export Templates",
        value: "getdataexporttemplates",
        action: "List all data export templates",
      },
      {
        name: "List All Profiles",
        value: "getprofiles",
        action: "List all profiles",
      },
      {
        name: "List All Webhook Subscriptions",
        value: "listwebhooksubscriptions",
        action: "List all webhook subscriptions",
      },
      {
        name: "Retrieve A Private Link Context",
        value: "getprivatelinkcontext",
        action: "Retrieve a private link context",
      },
      {
        name: "Retrieve API Information",
        value: "getmeta",
        action: "Retrieve API information",
      },
      {
        name: "Retrieve Attachment",
        value: "getattachment",
        action: "Retrieve attachment",
      },
      {
        name: "Retrieve Auth Key Information",
        value: "getme",
        action: "Retrieve auth key information",
      },
      {
        name: "Retrieve Data Export",
        value: "getdataexport",
        action: "Retrieve data export",
      },
      {
        name: "Retrieve Data Export Template",
        value: "getdataexporttemplate",
        action: "Retrieve data export template",
      },
      {
        name: "Retrieve Profile",
        value: "showprofile",
        action: "Retrieve profile",
      },
      {
        name: "Update Data Export",
        value: "updatedataexport",
        action: "Update data export",
      },
      {
        name: "Update Profile",
        value: "updateprofile",
        action: "Update profile",
      },
    ],
    default: "createattachment",
  },

  {
    displayName: "Template ID",
    name: "createdataexport_b_template_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexport"],
      },
    },
    description:
      "Data export template's ID. It can be found Settings greater than Data Export Templates.",
  },

  {
    displayName: "Format",
    name: "createdataexport_b_format",
    type: "options",
    required: true,
    default: "csv",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexport"],
      },
    },
    options: [
      {
        name: "Csv",
        value: "csv",
      },
      {
        name: "JSON",
        value: "json",
      },
    ],
    description: "Sets the format",
  },

  {
    displayName: "Params",
    name: "createdataexport_b_params",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexport"],
      },
    },
    description: "Template's expected params",
  },

  {
    displayName: "Name",
    name: "createdataexporttemplate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexporttemplate"],
      },
    },
    description: "The name of the template",
  },

  {
    displayName: "Dimension",
    name: "createdataexporttemplate_b_dimension",
    type: "options",
    required: true,
    default: "account_charges",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexporttemplate"],
      },
    },
    options: [
      {
        name: "Account Charges",
        value: "account_charges",
      },
      {
        name: "Activity Feed Items",
        value: "activity_feed_items",
      },
      {
        name: "Combined Must Dos",
        value: "combined_must_dos",
      },
      {
        name: "Dex Sessions",
        value: "dex_sessions",
      },
      {
        name: "Dva Claim Items",
        value: "dva_claim_items",
      },
      {
        name: "Dva Claims",
        value: "dva_claims",
      },
      {
        name: "Group Visit Attendees",
        value: "group_visit_attendees",
      },
      {
        name: "Hcp Daily Rates",
        value: "hcp_daily_rates",
      },
      {
        name: "Hcp Rates",
        value: "hcp_rates",
      },
      {
        name: "Helper Invoice Lines",
        value: "helper_invoice_lines",
      },
      {
        name: "Helper Leave",
        value: "helper_leave",
      },
      {
        name: "Helper Notes",
        value: "helper_notes",
      },
      {
        name: "Helpers",
        value: "helpers",
      },
      {
        name: "Incompatibilities",
        value: "incompatibilities",
      },
      {
        name: "Independent Contractor Context Helper Invoice Lines",
        value: "independent_contractor_context_helper_invoice_lines",
      },
      {
        name: "Insights",
        value: "insights",
      },
      {
        name: "Mail Deliveries",
        value: "mail_deliveries",
      },
      {
        name: "Membership Contacts",
        value: "membership_contacts",
      },
      {
        name: "Membership Invoice Lines",
        value: "membership_invoice_lines",
      },
      {
        name: "Membership Notes",
        value: "membership_notes",
      },
      {
        name: "Membership Roles",
        value: "membership_roles",
      },
      {
        name: "Memberships",
        value: "memberships",
      },
      {
        name: "Must Dos",
        value: "must_dos",
      },
      {
        name: "Outlets",
        value: "outlets",
      },
      {
        name: "Payroll",
        value: "payroll",
      },
      {
        name: "Payroll V2",
        value: "payroll_v2",
      },
      {
        name: "Permissions",
        value: "permissions",
      },
      {
        name: "Profiles",
        value: "profiles",
      },
      {
        name: "Purchase Orders",
        value: "purchase_orders",
      },
      {
        name: "Resource Usage",
        value: "resource_usage",
      },
      {
        name: "Roster Items",
        value: "roster_items",
      },
      {
        name: "Sah Care Management Insights",
        value: "sah_care_management_insights",
      },
      {
        name: "Sah Funding Insights",
        value: "sah_funding_insights",
      },
      {
        name: "Sah Funding Sources",
        value: "sah_funding_sources",
      },
      {
        name: "Service Requests",
        value: "service_requests",
      },
      {
        name: "Shift Costs",
        value: "shift_costs",
      },
      {
        name: "Shifts",
        value: "shifts",
      },
      {
        name: "Shifts V2",
        value: "shifts_v2",
      },
      {
        name: "Supplier Generated Invoices",
        value: "supplier_generated_invoices",
      },
      {
        name: "Survey Responses",
        value: "survey_responses",
      },
      {
        name: "Third Party Provider Rates",
        value: "third_party_provider_rates",
      },
      {
        name: "Tickets",
        value: "tickets",
      },
      {
        name: "Transactions",
        value: "transactions",
      },
      {
        name: "Visit Rates",
        value: "visit_rates",
      },
      {
        name: "Visits",
        value: "visits",
      },
      {
        name: "Worker Award Classifications",
        value: "worker_award_classifications",
      },
    ],
    description: "The data source the template exports from",
  },

  {
    displayName: "Additional Fields",
    name: "fields_313",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdataexporttemplate"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createdataexporttemplate_b_description",
        type: "string",
        default: "",
        description: "A description of the template",
      },
      {
        displayName: "Dimension Date",
        name: "createdataexporttemplate_b_dimension_date",
        type: "string",
        default: "",
        description:
          "The date field the export is filtered by, if the dimension supports one",
      },
      {
        displayName: "Fields",
        name: "createdataexporttemplate_b_fields",
        type: "json",
        default: "[]",
        description: "The fields to include in the template",
      },
    ],
  },

  {
    displayName: "Full Name",
    name: "createprofile_b_full_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofile"],
      },
    },
    description: "Sets the full Name",
  },

  {
    displayName: "Time Zone",
    name: "createprofile_b_time_zone",
    type: "options",
    required: true,
    default: "Africa/Algiers",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofile"],
      },
    },
    options: [
      {
        name: "Africa Algiers",
        value: "Africa/Algiers",
      },
      {
        name: "Africa Cairo",
        value: "Africa/Cairo",
      },
      {
        name: "Africa Casablanca",
        value: "Africa/Casablanca",
      },
      {
        name: "Africa Harare",
        value: "Africa/Harare",
      },
      {
        name: "Africa Johannesburg",
        value: "Africa/Johannesburg",
      },
      {
        name: "Africa Monrovia",
        value: "Africa/Monrovia",
      },
      {
        name: "Africa Nairobi",
        value: "Africa/Nairobi",
      },
      {
        name: "America Argentina Buenos Aires",
        value: "America/Argentina/Buenos_Aires",
      },
      {
        name: "America Asuncion",
        value: "America/Asuncion",
      },
      {
        name: "America Bogota",
        value: "America/Bogota",
      },
      {
        name: "America Caracas",
        value: "America/Caracas",
      },
      {
        name: "America Chicago",
        value: "America/Chicago",
      },
      {
        name: "America Chihuahua",
        value: "America/Chihuahua",
      },
      {
        name: "America Denver",
        value: "America/Denver",
      },
      {
        name: "America Guatemala",
        value: "America/Guatemala",
      },
      {
        name: "America Guyana",
        value: "America/Guyana",
      },
      {
        name: "America Halifax",
        value: "America/Halifax",
      },
      {
        name: "America Indiana Indianapolis",
        value: "America/Indiana/Indianapolis",
      },
      {
        name: "America Juneau",
        value: "America/Juneau",
      },
      {
        name: "America La Paz",
        value: "America/La_Paz",
      },
      {
        name: "America Lima",
        value: "America/Lima",
      },
      {
        name: "America Los Angeles",
        value: "America/Los_Angeles",
      },
      {
        name: "America Mazatlan",
        value: "America/Mazatlan",
      },
      {
        name: "America Mexico City",
        value: "America/Mexico_City",
      },
      {
        name: "America Monterrey",
        value: "America/Monterrey",
      },
      {
        name: "America Montevideo",
        value: "America/Montevideo",
      },
      {
        name: "America New York",
        value: "America/New_York",
      },
      {
        name: "America Nuuk",
        value: "America/Nuuk",
      },
      {
        name: "America Phoenix",
        value: "America/Phoenix",
      },
      {
        name: "America Puerto Rico",
        value: "America/Puerto_Rico",
      },
      {
        name: "America Regina",
        value: "America/Regina",
      },
      {
        name: "America Santiago",
        value: "America/Santiago",
      },
      {
        name: "America Sao Paulo",
        value: "America/Sao_Paulo",
      },
      {
        name: "America St Johns",
        value: "America/St_Johns",
      },
      {
        name: "America Tijuana",
        value: "America/Tijuana",
      },
      {
        name: "Asia Almaty",
        value: "Asia/Almaty",
      },
      {
        name: "Asia Baghdad",
        value: "Asia/Baghdad",
      },
      {
        name: "Asia Baku",
        value: "Asia/Baku",
      },
      {
        name: "Asia Bangkok",
        value: "Asia/Bangkok",
      },
      {
        name: "Asia Chongqing",
        value: "Asia/Chongqing",
      },
      {
        name: "Asia Colombo",
        value: "Asia/Colombo",
      },
      {
        name: "Asia Dhaka",
        value: "Asia/Dhaka",
      },
      {
        name: "Asia Hong Kong",
        value: "Asia/Hong_Kong",
      },
      {
        name: "Asia Irkutsk",
        value: "Asia/Irkutsk",
      },
      {
        name: "Asia Jakarta",
        value: "Asia/Jakarta",
      },
      {
        name: "Asia Jerusalem",
        value: "Asia/Jerusalem",
      },
      {
        name: "Asia Kabul",
        value: "Asia/Kabul",
      },
      {
        name: "Asia Kamchatka",
        value: "Asia/Kamchatka",
      },
      {
        name: "Asia Karachi",
        value: "Asia/Karachi",
      },
      {
        name: "Asia Kathmandu",
        value: "Asia/Kathmandu",
      },
      {
        name: "Asia Kolkata",
        value: "Asia/Kolkata",
      },
      {
        name: "Asia Krasnoyarsk",
        value: "Asia/Krasnoyarsk",
      },
      {
        name: "Asia Kuala Lumpur",
        value: "Asia/Kuala_Lumpur",
      },
      {
        name: "Asia Kuwait",
        value: "Asia/Kuwait",
      },
      {
        name: "Asia Magadan",
        value: "Asia/Magadan",
      },
      {
        name: "Asia Muscat",
        value: "Asia/Muscat",
      },
      {
        name: "Asia Novosibirsk",
        value: "Asia/Novosibirsk",
      },
      {
        name: "Asia Riyadh",
        value: "Asia/Riyadh",
      },
      {
        name: "Asia Seoul",
        value: "Asia/Seoul",
      },
      {
        name: "Asia Shanghai",
        value: "Asia/Shanghai",
      },
      {
        name: "Asia Singapore",
        value: "Asia/Singapore",
      },
      {
        name: "Asia Srednekolymsk",
        value: "Asia/Srednekolymsk",
      },
      {
        name: "Asia Taipei",
        value: "Asia/Taipei",
      },
      {
        name: "Asia Tashkent",
        value: "Asia/Tashkent",
      },
      {
        name: "Asia Tbilisi",
        value: "Asia/Tbilisi",
      },
      {
        name: "Asia Tehran",
        value: "Asia/Tehran",
      },
      {
        name: "Asia Tokyo",
        value: "Asia/Tokyo",
      },
      {
        name: "Asia Ulaanbaatar",
        value: "Asia/Ulaanbaatar",
      },
      {
        name: "Asia Urumqi",
        value: "Asia/Urumqi",
      },
      {
        name: "Asia Vladivostok",
        value: "Asia/Vladivostok",
      },
      {
        name: "Asia Yakutsk",
        value: "Asia/Yakutsk",
      },
      {
        name: "Asia Yangon",
        value: "Asia/Yangon",
      },
      {
        name: "Asia Yekaterinburg",
        value: "Asia/Yekaterinburg",
      },
      {
        name: "Asia Yerevan",
        value: "Asia/Yerevan",
      },
      {
        name: "Atlantic Azores",
        value: "Atlantic/Azores",
      },
      {
        name: "Atlantic Cape Verde",
        value: "Atlantic/Cape_Verde",
      },
      {
        name: "Atlantic South Georgia",
        value: "Atlantic/South_Georgia",
      },
      {
        name: "Australia Adelaide",
        value: "Australia/Adelaide",
      },
      {
        name: "Australia Brisbane",
        value: "Australia/Brisbane",
      },
      {
        name: "Australia Canberra",
        value: "Australia/Canberra",
      },
      {
        name: "Australia Darwin",
        value: "Australia/Darwin",
      },
      {
        name: "Australia Hobart",
        value: "Australia/Hobart",
      },
      {
        name: "Australia Melbourne",
        value: "Australia/Melbourne",
      },
      {
        name: "Australia Perth",
        value: "Australia/Perth",
      },
      {
        name: "Australia Sydney",
        value: "Australia/Sydney",
      },
      {
        name: "Etc GMT 12",
        value: "Etc/GMT+12",
      },
      {
        name: "Etc UTC",
        value: "Etc/UTC",
      },
      {
        name: "Europe Amsterdam",
        value: "Europe/Amsterdam",
      },
      {
        name: "Europe Athens",
        value: "Europe/Athens",
      },
      {
        name: "Europe Belgrade",
        value: "Europe/Belgrade",
      },
      {
        name: "Europe Berlin",
        value: "Europe/Berlin",
      },
      {
        name: "Europe Bratislava",
        value: "Europe/Bratislava",
      },
      {
        name: "Europe Brussels",
        value: "Europe/Brussels",
      },
      {
        name: "Europe Bucharest",
        value: "Europe/Bucharest",
      },
      {
        name: "Europe Budapest",
        value: "Europe/Budapest",
      },
      {
        name: "Europe Copenhagen",
        value: "Europe/Copenhagen",
      },
      {
        name: "Europe Dublin",
        value: "Europe/Dublin",
      },
      {
        name: "Europe Helsinki",
        value: "Europe/Helsinki",
      },
      {
        name: "Europe Istanbul",
        value: "Europe/Istanbul",
      },
      {
        name: "Europe Kaliningrad",
        value: "Europe/Kaliningrad",
      },
      {
        name: "Europe Kyiv",
        value: "Europe/Kyiv",
      },
      {
        name: "Europe Lisbon",
        value: "Europe/Lisbon",
      },
      {
        name: "Europe Ljubljana",
        value: "Europe/Ljubljana",
      },
      {
        name: "Europe London",
        value: "Europe/London",
      },
      {
        name: "Europe Madrid",
        value: "Europe/Madrid",
      },
      {
        name: "Europe Minsk",
        value: "Europe/Minsk",
      },
      {
        name: "Europe Moscow",
        value: "Europe/Moscow",
      },
      {
        name: "Europe Paris",
        value: "Europe/Paris",
      },
      {
        name: "Europe Prague",
        value: "Europe/Prague",
      },
      {
        name: "Europe Riga",
        value: "Europe/Riga",
      },
      {
        name: "Europe Rome",
        value: "Europe/Rome",
      },
      {
        name: "Europe Samara",
        value: "Europe/Samara",
      },
      {
        name: "Europe Sarajevo",
        value: "Europe/Sarajevo",
      },
      {
        name: "Europe Skopje",
        value: "Europe/Skopje",
      },
      {
        name: "Europe Sofia",
        value: "Europe/Sofia",
      },
      {
        name: "Europe Stockholm",
        value: "Europe/Stockholm",
      },
      {
        name: "Europe Tallinn",
        value: "Europe/Tallinn",
      },
      {
        name: "Europe Vienna",
        value: "Europe/Vienna",
      },
      {
        name: "Europe Vilnius",
        value: "Europe/Vilnius",
      },
      {
        name: "Europe Volgograd",
        value: "Europe/Volgograd",
      },
      {
        name: "Europe Warsaw",
        value: "Europe/Warsaw",
      },
      {
        name: "Europe Zagreb",
        value: "Europe/Zagreb",
      },
      {
        name: "Europe Zurich",
        value: "Europe/Zurich",
      },
      {
        name: "Pacific Apia",
        value: "Pacific/Apia",
      },
      {
        name: "Pacific Auckland",
        value: "Pacific/Auckland",
      },
      {
        name: "Pacific Chatham",
        value: "Pacific/Chatham",
      },
      {
        name: "Pacific Fakaofo",
        value: "Pacific/Fakaofo",
      },
      {
        name: "Pacific Fiji",
        value: "Pacific/Fiji",
      },
      {
        name: "Pacific Guadalcanal",
        value: "Pacific/Guadalcanal",
      },
      {
        name: "Pacific Guam",
        value: "Pacific/Guam",
      },
      {
        name: "Pacific Honolulu",
        value: "Pacific/Honolulu",
      },
      {
        name: "Pacific Majuro",
        value: "Pacific/Majuro",
      },
      {
        name: "Pacific Midway",
        value: "Pacific/Midway",
      },
      {
        name: "Pacific Norfolk",
        value: "Pacific/Norfolk",
      },
      {
        name: "Pacific Noumea",
        value: "Pacific/Noumea",
      },
      {
        name: "Pacific Pago Pago",
        value: "Pacific/Pago_Pago",
      },
      {
        name: "Pacific Port Moresby",
        value: "Pacific/Port_Moresby",
      },
      {
        name: "Pacific Tongatapu",
        value: "Pacific/Tongatapu",
      },
    ],
    description: "Accepts these timezones from the TZ Timezone Database",
  },

  {
    displayName: "Additional Fields",
    name: "fields_322",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createprofile"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "createprofile_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Custom Attributes",
        name: "createprofile_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this profile",
      },
      {
        displayName: "Date Of Birth",
        name: "createprofile_b_date_of_birth",
        type: "string",
        default: "",
        description: "Sets the date Of Birth",
      },
      {
        displayName: "Email",
        name: "createprofile_b_email",
        type: "string",
        default: "",
        description: "Sets the email",
      },
      {
        displayName: "Postal Address",
        name: "createprofile_b_postal_address",
        type: "json",
        default: "{}",
        description: "Sets the postal Address",
      },
      {
        displayName: "Preferred Name",
        name: "createprofile_b_preferred_name",
        type: "string",
        default: "",
        description: "Sets the preferred Name",
      },
      {
        displayName: "Telephone1",
        name: "createprofile_b_telephone1",
        type: "string",
        default: "",
        description: "Sets the telephone1",
      },
      {
        displayName: "Telephone2",
        name: "createprofile_b_telephone2",
        type: "string",
        default: "",
        description: "Sets the telephone2",
      },
    ],
  },

  {
    displayName: "Title",
    name: "createwebhooksubscription_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createwebhooksubscription"],
      },
    },
    description: "The title of the webhook subscription",
  },

  {
    displayName: "Callback URL",
    name: "createwebhooksubscription_b_callback_url",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createwebhooksubscription"],
      },
    },
    description:
      "The callback URL that will be notified by this webhook subscription",
  },

  {
    displayName: "Event Types",
    name: "createwebhooksubscription_b_event_types",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createwebhooksubscription"],
      },
    },
    description:
      "The event types that this webhook subscription will be subscribed to",
  },

  {
    displayName: "Subscription ID",
    name: "deactivatewebhooksubscription_p_subscription_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deactivatewebhooksubscription"],
      },
    },
    description: "The subscription ID to use in the request path",
  },

  {
    displayName: "Profile ID",
    name: "deleteprofile_p_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteprofile"],
      },
    },
    description: "The profile ID to use in the request path",
  },

  {
    displayName: "Profile ID",
    name: "disableprofile_p_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disableprofile"],
      },
    },
    description: "The profile ID to use in the request path",
  },

  {
    displayName: "Attachment ID",
    name: "getattachment_p_attachment_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getattachment"],
      },
    },
    description: "The attachment ID to use in the request path",
  },

  {
    displayName: "Data Export ID",
    name: "getdataexport_p_data_export_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdataexport"],
      },
    },
    description: "The data Export ID to use in the request path",
  },

  {
    displayName: "Dimension ID",
    name: "getdataexportdimensioncolumns_p_dimension_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdataexportdimensioncolumns"],
      },
    },
    description: "The dimension ID to use in the request path",
  },

  {
    displayName: "Template ID",
    name: "getdataexporttemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdataexporttemplate"],
      },
    },
    description: "The template ID to use in the request path",
  },

  {
    displayName: "Private Link Context ID",
    name: "getprivatelinkcontext_p_private_link_context_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprivatelinkcontext"],
      },
    },
    description: "The private Link Context ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getprofiles_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofiles"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getprofiles_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofiles"],
        getprofiles_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_323",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getprofiles"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "getprofiles_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "getprofiles_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys email, full_name.",
      },
      {
        displayName: "Telephone",
        name: "getprofiles_q_telephone",
        type: "string",
        default: "",
        description: "Filter by telephone value. Read more.",
      },
      {
        displayName: "Updated At",
        name: "getprofiles_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Profile ID",
    name: "inviteprofile_p_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["inviteprofile"],
      },
    },
    description: "The profile ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "listwebhooksubscriptions_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listwebhooksubscriptions"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "listwebhooksubscriptions_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listwebhooksubscriptions"],
        listwebhooksubscriptions_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_329",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listwebhooksubscriptions"],
      },
    },
    options: [
      {
        displayName: "Created At",
        name: "listwebhooksubscriptions_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Event Type",
        name: "listwebhooksubscriptions_q_event_type",
        type: "string",
        default: "",
        description: "Filter by event_type value. Read more.",
      },
      {
        displayName: "State",
        name: "listwebhooksubscriptions_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Title",
        name: "listwebhooksubscriptions_q_title",
        type: "json",
        default: "{}",
        description:
          "Filter by Title. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "listwebhooksubscriptions_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Profile ID",
    name: "showprofile_p_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showprofile"],
      },
    },
    description: "The profile ID to use in the request path",
  },

  {
    displayName: "Data Export ID",
    name: "updatedataexport_p_data_export_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatedataexport"],
      },
    },
    description: "The data Export ID to use in the request path",
  },

  {
    displayName: "External Import Status",
    name: "updatedataexport_b_external_import_status",
    type: "options",
    required: true,
    default: "approved",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatedataexport"],
      },
    },
    options: [
      {
        name: "Approved",
        value: "approved",
      },
      {
        name: "Imported",
        value: "imported",
      },
      {
        name: "Validating",
        value: "validating",
      },
    ],
    description: "Sets the external Import Status",
  },

  {
    displayName: "Profile ID",
    name: "updateprofile_p_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprofile"],
      },
    },
    description: "The profile ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_325",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateprofile"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "updateprofile_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Custom Attributes",
        name: "updateprofile_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this profile",
      },
      {
        displayName: "Date Of Birth",
        name: "updateprofile_b_date_of_birth",
        type: "string",
        default: "",
        description: "Sets the date Of Birth",
      },
      {
        displayName: "Email",
        name: "updateprofile_b_email",
        type: "string",
        default: "",
        description: "Sets the email",
      },
      {
        displayName: "Full Name",
        name: "updateprofile_b_full_name",
        type: "string",
        default: "",
        description: "Sets the full Name",
      },
      {
        displayName: "Postal Address",
        name: "updateprofile_b_postal_address",
        type: "json",
        default: "{}",
        description: "Sets the postal Address",
      },
      {
        displayName: "Preferred Name",
        name: "updateprofile_b_preferred_name",
        type: "string",
        default: "",
        description: "Sets the preferred Name",
      },
      {
        displayName: "Telephone1",
        name: "updateprofile_b_telephone1",
        type: "string",
        default: "",
        description: "Sets the telephone1",
      },
      {
        displayName: "Telephone2",
        name: "updateprofile_b_telephone2",
        type: "string",
        default: "",
        description: "Sets the telephone2",
      },
      {
        displayName: "Time Zone",
        name: "updateprofile_b_time_zone",
        type: "options",
        default: "Africa/Algiers",
        options: [
          {
            name: "Africa Algiers",
            value: "Africa/Algiers",
          },
          {
            name: "Africa Cairo",
            value: "Africa/Cairo",
          },
          {
            name: "Africa Casablanca",
            value: "Africa/Casablanca",
          },
          {
            name: "Africa Harare",
            value: "Africa/Harare",
          },
          {
            name: "Africa Johannesburg",
            value: "Africa/Johannesburg",
          },
          {
            name: "Africa Monrovia",
            value: "Africa/Monrovia",
          },
          {
            name: "Africa Nairobi",
            value: "Africa/Nairobi",
          },
          {
            name: "America Argentina Buenos Aires",
            value: "America/Argentina/Buenos_Aires",
          },
          {
            name: "America Asuncion",
            value: "America/Asuncion",
          },
          {
            name: "America Bogota",
            value: "America/Bogota",
          },
          {
            name: "America Caracas",
            value: "America/Caracas",
          },
          {
            name: "America Chicago",
            value: "America/Chicago",
          },
          {
            name: "America Chihuahua",
            value: "America/Chihuahua",
          },
          {
            name: "America Denver",
            value: "America/Denver",
          },
          {
            name: "America Guatemala",
            value: "America/Guatemala",
          },
          {
            name: "America Guyana",
            value: "America/Guyana",
          },
          {
            name: "America Halifax",
            value: "America/Halifax",
          },
          {
            name: "America Indiana Indianapolis",
            value: "America/Indiana/Indianapolis",
          },
          {
            name: "America Juneau",
            value: "America/Juneau",
          },
          {
            name: "America La Paz",
            value: "America/La_Paz",
          },
          {
            name: "America Lima",
            value: "America/Lima",
          },
          {
            name: "America Los Angeles",
            value: "America/Los_Angeles",
          },
          {
            name: "America Mazatlan",
            value: "America/Mazatlan",
          },
          {
            name: "America Mexico City",
            value: "America/Mexico_City",
          },
          {
            name: "America Monterrey",
            value: "America/Monterrey",
          },
          {
            name: "America Montevideo",
            value: "America/Montevideo",
          },
          {
            name: "America New York",
            value: "America/New_York",
          },
          {
            name: "America Nuuk",
            value: "America/Nuuk",
          },
          {
            name: "America Phoenix",
            value: "America/Phoenix",
          },
          {
            name: "America Puerto Rico",
            value: "America/Puerto_Rico",
          },
          {
            name: "America Regina",
            value: "America/Regina",
          },
          {
            name: "America Santiago",
            value: "America/Santiago",
          },
          {
            name: "America Sao Paulo",
            value: "America/Sao_Paulo",
          },
          {
            name: "America St Johns",
            value: "America/St_Johns",
          },
          {
            name: "America Tijuana",
            value: "America/Tijuana",
          },
          {
            name: "Asia Almaty",
            value: "Asia/Almaty",
          },
          {
            name: "Asia Baghdad",
            value: "Asia/Baghdad",
          },
          {
            name: "Asia Baku",
            value: "Asia/Baku",
          },
          {
            name: "Asia Bangkok",
            value: "Asia/Bangkok",
          },
          {
            name: "Asia Chongqing",
            value: "Asia/Chongqing",
          },
          {
            name: "Asia Colombo",
            value: "Asia/Colombo",
          },
          {
            name: "Asia Dhaka",
            value: "Asia/Dhaka",
          },
          {
            name: "Asia Hong Kong",
            value: "Asia/Hong_Kong",
          },
          {
            name: "Asia Irkutsk",
            value: "Asia/Irkutsk",
          },
          {
            name: "Asia Jakarta",
            value: "Asia/Jakarta",
          },
          {
            name: "Asia Jerusalem",
            value: "Asia/Jerusalem",
          },
          {
            name: "Asia Kabul",
            value: "Asia/Kabul",
          },
          {
            name: "Asia Kamchatka",
            value: "Asia/Kamchatka",
          },
          {
            name: "Asia Karachi",
            value: "Asia/Karachi",
          },
          {
            name: "Asia Kathmandu",
            value: "Asia/Kathmandu",
          },
          {
            name: "Asia Kolkata",
            value: "Asia/Kolkata",
          },
          {
            name: "Asia Krasnoyarsk",
            value: "Asia/Krasnoyarsk",
          },
          {
            name: "Asia Kuala Lumpur",
            value: "Asia/Kuala_Lumpur",
          },
          {
            name: "Asia Kuwait",
            value: "Asia/Kuwait",
          },
          {
            name: "Asia Magadan",
            value: "Asia/Magadan",
          },
          {
            name: "Asia Muscat",
            value: "Asia/Muscat",
          },
          {
            name: "Asia Novosibirsk",
            value: "Asia/Novosibirsk",
          },
          {
            name: "Asia Riyadh",
            value: "Asia/Riyadh",
          },
          {
            name: "Asia Seoul",
            value: "Asia/Seoul",
          },
          {
            name: "Asia Shanghai",
            value: "Asia/Shanghai",
          },
          {
            name: "Asia Singapore",
            value: "Asia/Singapore",
          },
          {
            name: "Asia Srednekolymsk",
            value: "Asia/Srednekolymsk",
          },
          {
            name: "Asia Taipei",
            value: "Asia/Taipei",
          },
          {
            name: "Asia Tashkent",
            value: "Asia/Tashkent",
          },
          {
            name: "Asia Tbilisi",
            value: "Asia/Tbilisi",
          },
          {
            name: "Asia Tehran",
            value: "Asia/Tehran",
          },
          {
            name: "Asia Tokyo",
            value: "Asia/Tokyo",
          },
          {
            name: "Asia Ulaanbaatar",
            value: "Asia/Ulaanbaatar",
          },
          {
            name: "Asia Urumqi",
            value: "Asia/Urumqi",
          },
          {
            name: "Asia Vladivostok",
            value: "Asia/Vladivostok",
          },
          {
            name: "Asia Yakutsk",
            value: "Asia/Yakutsk",
          },
          {
            name: "Asia Yangon",
            value: "Asia/Yangon",
          },
          {
            name: "Asia Yekaterinburg",
            value: "Asia/Yekaterinburg",
          },
          {
            name: "Asia Yerevan",
            value: "Asia/Yerevan",
          },
          {
            name: "Atlantic Azores",
            value: "Atlantic/Azores",
          },
          {
            name: "Atlantic Cape Verde",
            value: "Atlantic/Cape_Verde",
          },
          {
            name: "Atlantic South Georgia",
            value: "Atlantic/South_Georgia",
          },
          {
            name: "Australia Adelaide",
            value: "Australia/Adelaide",
          },
          {
            name: "Australia Brisbane",
            value: "Australia/Brisbane",
          },
          {
            name: "Australia Canberra",
            value: "Australia/Canberra",
          },
          {
            name: "Australia Darwin",
            value: "Australia/Darwin",
          },
          {
            name: "Australia Hobart",
            value: "Australia/Hobart",
          },
          {
            name: "Australia Melbourne",
            value: "Australia/Melbourne",
          },
          {
            name: "Australia Perth",
            value: "Australia/Perth",
          },
          {
            name: "Australia Sydney",
            value: "Australia/Sydney",
          },
          {
            name: "Etc GMT 12",
            value: "Etc/GMT+12",
          },
          {
            name: "Etc UTC",
            value: "Etc/UTC",
          },
          {
            name: "Europe Amsterdam",
            value: "Europe/Amsterdam",
          },
          {
            name: "Europe Athens",
            value: "Europe/Athens",
          },
          {
            name: "Europe Belgrade",
            value: "Europe/Belgrade",
          },
          {
            name: "Europe Berlin",
            value: "Europe/Berlin",
          },
          {
            name: "Europe Bratislava",
            value: "Europe/Bratislava",
          },
          {
            name: "Europe Brussels",
            value: "Europe/Brussels",
          },
          {
            name: "Europe Bucharest",
            value: "Europe/Bucharest",
          },
          {
            name: "Europe Budapest",
            value: "Europe/Budapest",
          },
          {
            name: "Europe Copenhagen",
            value: "Europe/Copenhagen",
          },
          {
            name: "Europe Dublin",
            value: "Europe/Dublin",
          },
          {
            name: "Europe Helsinki",
            value: "Europe/Helsinki",
          },
          {
            name: "Europe Istanbul",
            value: "Europe/Istanbul",
          },
          {
            name: "Europe Kaliningrad",
            value: "Europe/Kaliningrad",
          },
          {
            name: "Europe Kyiv",
            value: "Europe/Kyiv",
          },
          {
            name: "Europe Lisbon",
            value: "Europe/Lisbon",
          },
          {
            name: "Europe Ljubljana",
            value: "Europe/Ljubljana",
          },
          {
            name: "Europe London",
            value: "Europe/London",
          },
          {
            name: "Europe Madrid",
            value: "Europe/Madrid",
          },
          {
            name: "Europe Minsk",
            value: "Europe/Minsk",
          },
          {
            name: "Europe Moscow",
            value: "Europe/Moscow",
          },
          {
            name: "Europe Paris",
            value: "Europe/Paris",
          },
          {
            name: "Europe Prague",
            value: "Europe/Prague",
          },
          {
            name: "Europe Riga",
            value: "Europe/Riga",
          },
          {
            name: "Europe Rome",
            value: "Europe/Rome",
          },
          {
            name: "Europe Samara",
            value: "Europe/Samara",
          },
          {
            name: "Europe Sarajevo",
            value: "Europe/Sarajevo",
          },
          {
            name: "Europe Skopje",
            value: "Europe/Skopje",
          },
          {
            name: "Europe Sofia",
            value: "Europe/Sofia",
          },
          {
            name: "Europe Stockholm",
            value: "Europe/Stockholm",
          },
          {
            name: "Europe Tallinn",
            value: "Europe/Tallinn",
          },
          {
            name: "Europe Vienna",
            value: "Europe/Vienna",
          },
          {
            name: "Europe Vilnius",
            value: "Europe/Vilnius",
          },
          {
            name: "Europe Volgograd",
            value: "Europe/Volgograd",
          },
          {
            name: "Europe Warsaw",
            value: "Europe/Warsaw",
          },
          {
            name: "Europe Zagreb",
            value: "Europe/Zagreb",
          },
          {
            name: "Europe Zurich",
            value: "Europe/Zurich",
          },
          {
            name: "Pacific Apia",
            value: "Pacific/Apia",
          },
          {
            name: "Pacific Auckland",
            value: "Pacific/Auckland",
          },
          {
            name: "Pacific Chatham",
            value: "Pacific/Chatham",
          },
          {
            name: "Pacific Fakaofo",
            value: "Pacific/Fakaofo",
          },
          {
            name: "Pacific Fiji",
            value: "Pacific/Fiji",
          },
          {
            name: "Pacific Guadalcanal",
            value: "Pacific/Guadalcanal",
          },
          {
            name: "Pacific Guam",
            value: "Pacific/Guam",
          },
          {
            name: "Pacific Honolulu",
            value: "Pacific/Honolulu",
          },
          {
            name: "Pacific Majuro",
            value: "Pacific/Majuro",
          },
          {
            name: "Pacific Midway",
            value: "Pacific/Midway",
          },
          {
            name: "Pacific Norfolk",
            value: "Pacific/Norfolk",
          },
          {
            name: "Pacific Noumea",
            value: "Pacific/Noumea",
          },
          {
            name: "Pacific Pago Pago",
            value: "Pacific/Pago_Pago",
          },
          {
            name: "Pacific Port Moresby",
            value: "Pacific/Port_Moresby",
          },
          {
            name: "Pacific Tongatapu",
            value: "Pacific/Tongatapu",
          },
        ],
        description: "Accepts these timezones from the TZ Timezone Database",
      },
    ],
  },
];
