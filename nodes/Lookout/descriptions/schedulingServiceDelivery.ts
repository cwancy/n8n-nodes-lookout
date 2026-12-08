import type { INodeProperties } from "n8n-workflow";

const resource = "schedulingServiceDelivery";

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
        name: "Accept A Service Request Proposal",
        value: "acceptservicerequestproposal",
        action: "Accept a service request proposal",
      },
      {
        name: "Add A Worker",
        value: "creategroupvisittimevisit",
        action: "Add a worker",
      },
      {
        name: "Add An Attendee",
        value: "creategroupvisittimeattendee",
        action: "Add an attendee",
      },
      {
        name: "Archive Event",
        value: "archiveevent",
        action: "Archive event",
      },
      {
        name: "Archive Event Time",
        value: "archiveeventtime",
        action: "Archive event time",
      },
      {
        name: "Archive Group Visit",
        value: "archivegroupvisit",
        action: "Archive group visit",
      },
      {
        name: "Archive Group Visit Time",
        value: "archivegroupvisittime",
        action: "Archive group visit time",
      },
      {
        name: "Archive Service",
        value: "archiveservice",
        action: "Archive service",
      },
      {
        name: "Cancel A Visit",
        value: "cancelvisit",
        action: "Cancel a visit",
      },
      {
        name: "Complete A Visit",
        value: "completevisit",
        action: "Complete a visit",
      },
      {
        name: "Create A Must Do Template For A Recurrence",
        value: "createmustdotemplate",
        action: "Create a must do template for a recurrence",
      },
      {
        name: "Create A Service's Automatic Must Do Template",
        value: "createautomaticmustdotemplate",
        action: "Create a services automatic must do template",
      },
      {
        name: "Create A Should Know Template For A Recurrence",
        value: "createshouldknowtemplate",
        action: "Create a should know template for a recurrence",
      },
      {
        name: "Create A Visit",
        value: "createvisit",
        action: "Create a visit",
      },
      {
        name: "Create A Visit Recurrence",
        value: "createvisitrecurrence",
        action: "Create a visit recurrence",
      },
      {
        name: "Create A Visit's Must Do",
        value: "createmustdo",
        action: "Create a visits must do",
      },
      {
        name: "Create A Visit's Should Know",
        value: "createshouldknow",
        action: "Create a visits should know",
      },
      {
        name: "Create Event",
        value: "createevent",
        action: "Create event",
      },
      {
        name: "Create Event Time",
        value: "createeventtime",
        action: "Create event time",
      },
      {
        name: "Create Group Visit",
        value: "creategroupvisit",
        action: "Create group visit",
      },
      {
        name: "Create Group Visit Time",
        value: "creategroupvisittime",
        action: "Create group visit time",
      },
      {
        name: "Create Service",
        value: "createservice",
        action: "Create service",
      },
      {
        name: "Create Service Request",
        value: "createservicerequest",
        action: "Create service request",
      },
      {
        name: "Decline A Service Request Proposal",
        value: "declineservicerequestproposal",
        action: "Decline a service request proposal",
      },
      {
        name: "Delete A Must Do From A Visit",
        value: "deletemustdo",
        action: "Delete a must do from a visit",
      },
      {
        name: "Delete A Service's Automatic Must Do Template",
        value: "deleteautomaticmustdotemplate",
        action: "Delete a services automatic must do template",
      },
      {
        name: "Delete A Visit",
        value: "deletevisit",
        action: "Delete a visit",
      },
      {
        name: "Delete A Visit Recurrence",
        value: "deletevisitrecurrence",
        action: "Delete a visit recurrence",
      },
      {
        name: "Delete Service Request",
        value: "deleteservicerequest",
        action: "Delete service request",
      },
      {
        name: "Delete Should Know From A Visit",
        value: "deleteshouldknow",
        action: "Delete should know from a visit",
      },
      {
        name: "Generate Invoices",
        value: "generategroupvisittimeattendeeinvoices",
        action: "Generate invoices",
      },
      {
        name: "Generate Invoices (Events)",
        value: "generategroupvisittimeinvoices",
        action: "Generate invoices",
      },
      {
        name: "Hide Visit Check-Out Note/s",
        value: "hidevisitcheckoutnote",
        action: "Hide visit check out notes",
      },
      {
        name: "List A Recurrence's Must Do Templates",
        value: "getmustdotemplates",
        action: "List a recurrences must do templates",
      },
      {
        name: "List A Recurrence's Should Know Templates",
        value: "getshouldknowtemplates",
        action: "List a recurrences should know templates",
      },
      {
        name: "List A Service's Automatic Must Do Templates",
        value: "getautomaticmustdotemplates",
        action: "List a services automatic must do templates",
      },
      {
        name: "List All Event Time Attendees",
        value: "geteventtimeattendees",
        action: "List all event time attendees",
      },
      {
        name: "List All Event Time Attendees (Group Visits)",
        value: "getgroupvisittimeattendees",
        action: "List all event time attendees",
      },
      {
        name: "List All Event Times",
        value: "geteventtimes",
        action: "List all event times",
      },
      {
        name: "List All Events",
        value: "getevents",
        action: "List all events",
      },
      {
        name: "List All Group Visit Times",
        value: "getgroupvisittimes",
        action: "List all group visit times",
      },
      {
        name: "List All Group Visits",
        value: "getgroupvisits",
        action: "List all group visits",
      },
      {
        name: "List All Proposals On A Service Request",
        value: "getservicerequestproposals",
        action: "List all proposals on a service request",
      },
      {
        name: "List All Recurrences",
        value: "getvisitrecurrences",
        action: "List all recurrences",
      },
      {
        name: "List All Service Requests",
        value: "getservicerequests",
        action: "List all service requests",
      },
      {
        name: "List All Services",
        value: "getservices",
        action: "List all services",
      },
      {
        name: "List All Visit Cancelation Reasons",
        value: "getvisitcancelationreasons",
        action: "List all visit cancelation reasons",
      },
      {
        name: "List All Visits",
        value: "getvisits",
        action: "List all visits",
      },
      {
        name: "List The Messages On A Service Request",
        value: "getservicerequestmessages",
        action: "List the messages on a service request",
      },
      {
        name: "Publish Service Request",
        value: "publishservicerequest",
        action: "Publish service request",
      },
      {
        name: "Remove An Attendee",
        value: "deleteeventtimeattendee",
        action: "Remove an attendee",
      },
      {
        name: "Remove An Attendee (Group Visits)",
        value: "deletegroupvisittimeattendee",
        action: "Remove an attendee",
      },
      {
        name: "Remove Image",
        value: "deleteeventimage",
        action: "Remove image",
      },
      {
        name: "Remove Image (Group Visits)",
        value: "deletegroupvisitimage",
        action: "Remove image",
      },
      {
        name: "Reset Invoices",
        value: "resetgroupvisittimeinvoices",
        action: "Reset invoices",
      },
      {
        name: "Restore A Visit",
        value: "restorevisit",
        action: "Restore a visit",
      },
      {
        name: "Retrieve A Recurrence's Must Do Template",
        value: "getmustdotemplate",
        action: "Retrieve a recurrences must do template",
      },
      {
        name: "Retrieve A Recurrence's Should Know Template",
        value: "getshouldknowtemplate",
        action: "Retrieve a recurrences should know template",
      },
      {
        name: "Retrieve A Service Request Proposal",
        value: "getservicerequestproposal",
        action: "Retrieve a service request proposal",
      },
      {
        name: "Retrieve A Visit Recurrence",
        value: "getvisitrecurrence",
        action: "Retrieve a visit recurrence",
      },
      {
        name: "Retrieve Event",
        value: "getevent",
        action: "Retrieve event",
      },
      {
        name: "Retrieve Event Time",
        value: "geteventtime",
        action: "Retrieve event time",
      },
      {
        name: "Retrieve Group Visit",
        value: "getgroupvisit",
        action: "Retrieve group visit",
      },
      {
        name: "Retrieve Group Visit Time",
        value: "getgroupvisittime",
        action: "Retrieve group visit time",
      },
      {
        name: "Retrieve Service Request",
        value: "getservicerequest",
        action: "Retrieve service request",
      },
      {
        name: "Retrieve Visit",
        value: "getvisit",
        action: "Retrieve visit",
      },
      {
        name: "Retrieve Visit Cancelation Reason",
        value: "getvisitcancelationreason",
        action: "Retrieve visit cancelation reason",
      },
      {
        name: "Show Visit Check-Out Note/s",
        value: "showvisitcheckoutnote",
        action: "Show visit check out notes",
      },
      {
        name: "Unarchive Event",
        value: "unarchiveevent",
        action: "Unarchive event",
      },
      {
        name: "Unarchive Event Time",
        value: "unarchiveeventtime",
        action: "Unarchive event time",
      },
      {
        name: "Unarchive Group Visit",
        value: "unarchivegroupvisit",
        action: "Unarchive group visit",
      },
      {
        name: "Unarchive Group Visit Time",
        value: "unarchivegroupvisittime",
        action: "Unarchive group visit time",
      },
      {
        name: "Unarchive Service",
        value: "unarchiveservice",
        action: "Unarchive service",
      },
      {
        name: "Update A Group Visit",
        value: "updategroupvisit",
        action: "Update a group visit",
      },
      {
        name: "Update A Group Visit Time",
        value: "updategroupvisittime",
        action: "Update a group visit time",
      },
      {
        name: "Update A Service's Automatic Must Do Template",
        value: "updateautomaticmustdotemplate",
        action: "Update a services automatic must do template",
      },
      {
        name: "Update A Visit",
        value: "updatevisit",
        action: "Update a visit",
      },
      {
        name: "Update A Visit Recurrence",
        value: "updatevisitrecurrence",
        action: "Update a visit recurrence",
      },
      {
        name: "Update A Visit's Funding",
        value: "updatevisitfunding",
        action: "Update a visits funding",
      },
      {
        name: "Update An Attendee",
        value: "updateeventtimeattendee",
        action: "Update an attendee",
      },
      {
        name: "Update An Attendee (Group Visits)",
        value: "updategroupvisittimeattendee",
        action: "Update an attendee",
      },
      {
        name: "Update An Event",
        value: "updateevent",
        action: "Update an event",
      },
      {
        name: "Update An Event Time",
        value: "updateeventtime",
        action: "Update an event time",
      },
      {
        name: "Update Image",
        value: "updateeventimage",
        action: "Update image",
      },
      {
        name: "Update Image (Group Visits)",
        value: "updategroupvisitimage",
        action: "Update image",
      },
      {
        name: "Update Service",
        value: "updateservice",
        action: "Update service",
      },
      {
        name: "Update Service Request",
        value: "updateservicerequest",
        action: "Update service request",
      },
      {
        name: "View Change Logs For A Visit",
        value: "getvisitlogs",
        action: "View change logs for a visit",
      },
    ],
    default: "acceptservicerequestproposal",
  },

  {
    displayName: "Service Request ID",
    name: "acceptservicerequestproposal_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["acceptservicerequestproposal"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "Proposal ID",
    name: "acceptservicerequestproposal_p_proposal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["acceptservicerequestproposal"],
      },
    },
    description: "The proposal ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "archiveevent_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveevent"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveevent_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveevent"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Event ID",
    name: "archiveeventtime_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveeventtime"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "archiveeventtime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveeventtime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveeventtime_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveeventtime"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Group Visit ID",
    name: "archivegroupvisit_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivegroupvisit"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivegroupvisit_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivegroupvisit"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Group Visit ID",
    name: "archivegroupvisittime_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivegroupvisittime"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "archivegroupvisittime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivegroupvisittime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archivegroupvisittime_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivegroupvisittime"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Service ID",
    name: "archiveservice_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveservice"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "Archived At",
    name: "archiveservice_b_archived_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveservice"],
      },
    },
    description: "Timestamp in ISO-8601 format",
  },

  {
    displayName: "Visit ID",
    name: "cancelvisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["cancelvisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Cancelation Reason ID",
    name: "cancelvisit_b_cancelation_reason_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["cancelvisit"],
      },
    },
    description: "Visit cancelation reason ID to associate to this visit",
  },

  {
    displayName: "Note",
    name: "cancelvisit_b_note",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["cancelvisit"],
      },
    },
    description: "Free form text",
  },

  {
    displayName: "Additional Fields",
    name: "fields_415",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["cancelvisit"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "cancelvisit_b_reason",
        type: "options",
        default: "creator_error",
        options: [
          {
            name: "Creator Error",
            value: "creator_error",
          },
          {
            name: "Helper Absent",
            value: "helper_absent",
          },
          {
            name: "Helper Illness Covered",
            value: "helper_illness_covered",
          },
          {
            name: "Helper Illness Uncovered",
            value: "helper_illness_uncovered",
          },
          {
            name: "Helper Reschedule",
            value: "helper_reschedule",
          },
          {
            name: "Helper Swap",
            value: "helper_swap",
          },
          {
            name: "Helper Unavailable Covered",
            value: "helper_unavailable_covered",
          },
          {
            name: "Helper Unavailable Uncovered",
            value: "helper_unavailable_uncovered",
          },
          {
            name: "Member Appointment",
            value: "member_appointment",
          },
          {
            name: "Member Away",
            value: "member_away",
          },
          {
            name: "Member Hospital",
            value: "member_hospital",
          },
          {
            name: "Member Illness",
            value: "member_illness",
          },
          {
            name: "Member Request",
            value: "member_request",
          },
          {
            name: "Member Respite",
            value: "member_respite",
          },
          {
            name: "Membership Archived",
            value: "membership_archived",
          },
          {
            name: "Self Managed Reschedule",
            value: "self_managed_reschedule",
          },
          {
            name: "System Other",
            value: "system_other",
          },
          {
            name: "User Other",
            value: "user_other",
          },
        ],
        description: "Use cancelation_reason_id",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "completevisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["completevisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Actual Start Time",
    name: "completevisit_b_actual_start_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["completevisit"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Actual End Time",
    name: "completevisit_b_actual_end_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["completevisit"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Additional Fields",
    name: "fields_416",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["completevisit"],
      },
    },
    options: [
      {
        displayName: "Actual Travel Distance",
        name: "completevisit_b_actual_travel_distance",
        type: "number",
        default: 0,
        description:
          "How many kilometers it actually took to travel to the visit location (unit: kilometers) - this is the final value used on invoice",
      },
      {
        displayName: "Actual Travel Time",
        name: "completevisit_b_actual_travel_time",
        type: "number",
        default: 0,
        description:
          "How long it actually took to travel to the visit location (unit: seconds) - this is the final value used on invoice",
      },
      {
        displayName: "Changes Note",
        name: "completevisit_b_changes_note",
        type: "string",
        default: "",
        description: "Free form text",
      },
      {
        displayName: "Check Out Note",
        name: "completevisit_b_check_out_note",
        type: "string",
        default: "",
        description: "Use tasks_note and changes_note fields instead",
      },
      {
        displayName: "Client Transport Distance",
        name: "completevisit_b_client_transport_distance",
        type: "number",
        default: 0,
        description:
          "How many kilometers it took for client transport (unit: kilometers) - this is the final value used on invoice",
      },
      {
        displayName: "Client Transport Note",
        name: "completevisit_b_client_transport_note",
        type: "string",
        default: "",
        description: "Sets the client Transport Note",
      },
      {
        displayName: "Predict Worker Travel",
        name: "completevisit_b_predict_worker_travel",
        type: "boolean",
        default: false,
        description:
          "Whether when this attribute is set to true, Lookout uses Google Maps API to fill actual_travel_time and actual_travel_distance regardless of these attributes being provided in the payload",
      },
      {
        displayName: "Rate ID",
        name: "completevisit_b_rate_id",
        type: "number",
        default: 0,
        description: "Sets the rate ID",
      },
      {
        displayName: "Rating",
        name: "completevisit_b_rating",
        type: "options",
        default: 0,
        options: [
          {
            name: "0",
            value: 0,
          },
          {
            name: "1",
            value: 1,
          },
          {
            name: "2",
            value: 2,
          },
          {
            name: "3",
            value: 3,
          },
          {
            name: "4",
            value: 4,
          },
          {
            name: "5",
            value: 5,
          },
        ],
        description: "Sets the rating",
      },
      {
        displayName: "Tasks Note",
        name: "completevisit_b_tasks_note",
        type: "string",
        default: "",
        description: "Free form text",
      },
    ],
  },

  {
    displayName: "Service ID",
    name: "createautomaticmustdotemplate_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createautomaticmustdotemplate"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createautomaticmustdotemplate_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createautomaticmustdotemplate"],
      },
    },
    description: "The title of the automatic must do template",
  },

  {
    displayName: "Content",
    name: "createautomaticmustdotemplate_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createautomaticmustdotemplate"],
      },
    },
    description: "The details of the automatic must do template",
  },

  {
    displayName: "Label",
    name: "createautomaticmustdotemplate_b_label",
    type: "options",
    required: true,
    default: "custom",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createautomaticmustdotemplate"],
      },
    },
    options: [
      {
        name: "Custom",
        value: "custom",
      },
      {
        name: "Medication Support",
        value: "medication_support",
      },
    ],
    description: "The category label for the automatic must do template",
  },

  {
    displayName: "Response Type",
    name: "createautomaticmustdotemplate_b_response_type",
    type: "options",
    required: true,
    default: "file",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createautomaticmustdotemplate"],
      },
    },
    options: [
      {
        name: "File",
        value: "file",
      },
      {
        name: "Text",
        value: "text",
      },
    ],
    description:
      "Determines which form field/s to present to users responding to must dos generated from this template",
  },

  {
    displayName: "Title",
    name: "createevent_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description: "The title of the event",
  },

  {
    displayName: "Description",
    name: "createevent_b_description",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description: "The description of the event, used to inform the attendees",
  },

  {
    displayName: "Location",
    name: "createevent_b_location",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description:
      "The location details of the event. E.g. a name of a room, an address or video conference link.",
  },

  {
    displayName: "Host",
    name: "createevent_b_host",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description: "The details of the host of the event",
  },

  {
    displayName: "Price",
    name: "createevent_b_price",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description: "The price of the event",
  },

  {
    displayName: "Community IDs",
    name: "createevent_b_community_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    description: "The community IDs to associate with this event",
  },

  {
    displayName: "Additional Fields",
    name: "fields_332",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createevent"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "createevent_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Custom Attributes",
        name: "createevent_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this event",
      },
      {
        displayName: "Time Zone",
        name: "createevent_b_time_zone",
        type: "string",
        default: "",
        description:
          "The time zone of the event, eg. 'Australia/Brisbane', 'Pacific/Auckland'.",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "createeventtime_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventtime"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Beginning At",
    name: "createeventtime_b_beginning_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventtime"],
      },
    },
    description: "The start date and time of this time slot",
  },

  {
    displayName: "Ending At",
    name: "createeventtime_b_ending_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventtime"],
      },
    },
    description: "The end date and time of this time slot",
  },

  {
    displayName: "Additional Fields",
    name: "fields_338",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createeventtime"],
      },
    },
    options: [
      {
        displayName: "Capacity",
        name: "createeventtime_b_capacity",
        type: "number",
        default: 0,
        description: "The maximum number of attendees for this time slot",
      },
      {
        displayName: "Rsvp Date",
        name: "createeventtime_b_rsvp_date",
        type: "dateTime",
        default: "",
        description: "The date when RSVP is required by",
      },
    ],
  },

  {
    displayName: "Title",
    name: "creategroupvisit_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisit"],
      },
    },
    description: "The title of the group visit",
  },

  {
    displayName: "Description",
    name: "creategroupvisit_b_description",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisit"],
      },
    },
    description:
      "The description of the group visit, used to inform the attendees",
  },

  {
    displayName: "Additional Fields",
    name: "fields_352",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisit"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "creategroupvisit_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Community IDs",
        name: "creategroupvisit_b_community_ids",
        type: "json",
        default: "[]",
        description: "The community IDs to associate with this group visit",
      },
      {
        displayName: "Custom Attributes",
        name: "creategroupvisit_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this group visit",
      },
      {
        displayName: "Host",
        name: "creategroupvisit_b_host",
        type: "string",
        default: "",
        description: "The details of the host of the group visit",
      },
      {
        displayName: "Location",
        name: "creategroupvisit_b_location",
        type: "string",
        default: "",
        description:
          "The location details of the group visit. E.g. a name of a room, an address or video conference link.",
      },
      {
        displayName: "Price",
        name: "creategroupvisit_b_price",
        type: "string",
        default: "",
        description: "The price of the group visit",
      },
      {
        displayName: "Time Zone",
        name: "creategroupvisit_b_time_zone",
        type: "string",
        default: "",
        description:
          "The time zone of the group visit, eg. 'Australia/Brisbane', 'Pacific/Auckland'.",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "creategroupvisittime_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittime"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Beginning At",
    name: "creategroupvisittime_b_beginning_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittime"],
      },
    },
    description: "The start date and time of this time slot",
  },

  {
    displayName: "Ending At",
    name: "creategroupvisittime_b_ending_at",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittime"],
      },
    },
    description: "The end date and time of this time slot",
  },

  {
    displayName: "Additional Fields",
    name: "fields_358",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittime"],
      },
    },
    options: [
      {
        displayName: "Capacity",
        name: "creategroupvisittime_b_capacity",
        type: "number",
        default: 0,
        description: "The maximum number of attendees for this time slot",
      },
      {
        displayName: "Invoices Generated At",
        name: "creategroupvisittime_b_invoices_generated_at",
        type: "dateTime",
        default: "",
        description:
          "The time at which the event's invoices were generated, or null if not yet invoiced",
      },
      {
        displayName: "Rsvp Date",
        name: "creategroupvisittime_b_rsvp_date",
        type: "dateTime",
        default: "",
        description: "The date when RSVP is required by",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "creategroupvisittimeattendee_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimeattendee"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "creategroupvisittimeattendee_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimeattendee"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Client ID",
    name: "creategroupvisittimeattendee_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimeattendee"],
      },
    },
    description:
      "The client (membership) to add as an attendee of the group visit time",
  },

  {
    displayName: "Additional Fields",
    name: "fields_369",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimeattendee"],
      },
    },
    options: [
      {
        displayName: "Rate ID",
        name: "creategroupvisittimeattendee_b_rate_id",
        type: "number",
        default: 0,
        description:
          "The rate (product) used to bill this attendee. Required for billable group visits.",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "creategroupvisittimevisit_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "creategroupvisittimevisit_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Worker ID",
    name: "creategroupvisittimevisit_b_worker_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    description: "The worker (helper) to assign to this group visit time",
  },

  {
    displayName: "Rate ID",
    name: "creategroupvisittimevisit_b_rate_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    description: "The rate (product) for this visit",
  },

  {
    displayName: "Service IDs",
    name: "creategroupvisittimevisit_b_service_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    description: "The services delivered on this visit",
  },

  {
    displayName: "Additional Fields",
    name: "fields_370",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategroupvisittimevisit"],
      },
    },
    options: [
      {
        displayName: "Projected End Time",
        name: "creategroupvisittimevisit_b_projected_end_time",
        type: "dateTime",
        default: "",
        description: "Visit end time. Defaults to the group visit time's end.",
      },
      {
        displayName: "Projected Start Time",
        name: "creategroupvisittimevisit_b_projected_start_time",
        type: "dateTime",
        default: "",
        description:
          "Visit start time. Defaults to the group visit time's start.",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "createmustdo_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdo"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createmustdo_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdo"],
      },
    },
    description: "The title of the must do",
  },

  {
    displayName: "Content",
    name: "createmustdo_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdo"],
      },
    },
    description: "The details of the must do",
  },

  {
    displayName: "Ticket Assignee ID",
    name: "createmustdo_b_ticket_assignee_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdo"],
      },
    },
    description:
      "The profile_id of the staffer who will be assigned the ticket generated from completing this must do",
  },

  {
    displayName: "Recurrence ID",
    name: "createmustdotemplate_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdotemplate"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createmustdotemplate_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdotemplate"],
      },
    },
    description: "The title of the must do template",
  },

  {
    displayName: "Content",
    name: "createmustdotemplate_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdotemplate"],
      },
    },
    description: "The details of the must do template",
  },

  {
    displayName: "Ticket Assignee ID",
    name: "createmustdotemplate_b_ticket_assignee_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createmustdotemplate"],
      },
    },
    description:
      "The profile_id of the staffer who will be assigned tickets generated from this template",
  },

  {
    displayName: "Name",
    name: "createservice_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createservice"],
      },
    },
    description: "The name of the service",
  },

  {
    displayName: "Icon Label",
    name: "createservice_b_icon_label",
    type: "options",
    required: true,
    default: "chart",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createservice"],
      },
    },
    options: [
      {
        name: "Chart",
        value: "chart",
      },
      {
        name: "Companionship",
        value: "companionship",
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
        name: "Exercise",
        value: "exercise",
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
        name: "Insights",
        value: "insights",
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
        name: "Mental Health",
        value: "mentalhealth",
      },
      {
        name: "Night Time",
        value: "nighttime",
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
        name: "Telehelp",
        value: "telehelp",
      },
      {
        name: "Welfare Phone Call",
        value: "welfare_phone_call",
      },
      {
        name: "Wheelchair",
        value: "wheelchair",
      },
      {
        name: "Yard Maintenance",
        value: "yard_maintenance",
      },
    ],
    description: "The icon to represent the service",
  },

  {
    displayName: "Additional Fields",
    name: "fields_372",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createservice"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createservice_b_description",
        type: "string",
        default: "",
        description: "A description of the service",
      },
      {
        displayName: "Interaction",
        name: "createservice_b_interaction",
        type: "options",
        default: "in_person",
        options: [
          {
            name: "In Person",
            value: "in_person",
          },
          {
            name: "Virtual",
            value: "virtual",
          },
        ],
        description: "The setting for the service delivery",
      },
      {
        displayName: "Public To Members",
        name: "createservice_b_public_to_members",
        type: "boolean",
        default: false,
        description:
          "Whether this service is visible to clients and workers via the app",
      },
      {
        displayName: "Recommendable",
        name: "createservice_b_recommendable",
        type: "boolean",
        default: false,
        description:
          "Whether to enable recommendations for helpers for this service. To learn more see Helper Recommendations and Match Requests.",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createservicerequest_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createservicerequest"],
      },
    },
    description: "The ID of the client the request is for",
  },

  {
    displayName: "Additional Fields",
    name: "fields_381",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createservicerequest"],
      },
    },
    options: [
      {
        displayName: "Assignee IDs",
        name: "createservicerequest_b_assignee_ids",
        type: "json",
        default: "[]",
        description:
          "The profile IDs of the staffers responsible for the request. Each must be a staffer. Defaults to the client's care managers on create. Required to publish.",
      },
      {
        displayName: "Budget Amount Cents",
        name: "createservicerequest_b_budget_amount_cents",
        type: "number",
        default: 0,
        description:
          "What the client has to spend, shown to the supplier when they are asked to quote. Cleared when the request names a rate_id.",
      },
      {
        displayName: "Care Plan Summary Enabled",
        name: "createservicerequest_b_care_plan_summary_enabled",
        type: "boolean",
        default: false,
        description:
          "Whether a care plan summary can be generated for the request using Lookout Assist",
      },
      {
        displayName: "Clinical Contact ID",
        name: "createservicerequest_b_clinical_contact_id",
        type: "number",
        default: 0,
        description:
          "The profile ID of the staffer fielding clinical enquiries. Supplying one marks the request as a clinical referral; clearing it unmarks it. Must be a staffer.",
      },
      {
        displayName: "Description",
        name: "createservicerequest_b_description",
        type: "string",
        default: "",
        description:
          "What the supplier is being asked to deliver. Required to publish.",
      },
      {
        displayName: "Duration Seconds",
        name: "createservicerequest_b_duration_seconds",
        type: "number",
        default: 0,
        description:
          "How long the requested service is expected to take. Optional: a quote request need not know it up front. Cleared when the request names a rate_id, which sizes the request by quantity instead.",
      },
      {
        displayName: "Estimated Start Date",
        name: "createservicerequest_b_estimated_start_date",
        type: "dateTime",
        default: "",
        description:
          "The requested start date. Setting it makes estimated_start_date_method custom; clearing it falls back to asap.",
      },
      {
        displayName: "Estimated Start Date Method",
        name: "createservicerequest_b_estimated_start_date_method",
        type: "options",
        default: "asap",
        options: [
          {
            name: "Asap",
            value: "asap",
          },
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Next Week",
            value: "next_week",
          },
          {
            name: "This Month",
            value: "this_month",
          },
          {
            name: "This Week",
            value: "this_week",
          },
        ],
        description:
          "How to read the requested start date. Supplying estimated_start_date sets this to custom on your behalf.",
      },
      {
        displayName: "Preferred End Time",
        name: "createservicerequest_b_preferred_end_time",
        type: "string",
        default: "",
        description: "The requested end time, as HH:MM",
      },
      {
        displayName: "Preferred Start Time",
        name: "createservicerequest_b_preferred_start_time",
        type: "string",
        default: "",
        description:
          "The requested start time, as HH:MM. Setting it makes preferred_time_method custom; clearing it falls back to anytime.",
      },
      {
        displayName: "Preferred Time Method",
        name: "createservicerequest_b_preferred_time_method",
        type: "options",
        default: "afternoon",
        options: [
          {
            name: "Afternoon",
            value: "afternoon",
          },
          {
            name: "Anytime",
            value: "anytime",
          },
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Evening",
            value: "evening",
          },
          {
            name: "Morning",
            value: "morning",
          },
        ],
        description:
          "The requested time of day. Supplying preferred_start_time sets this to custom on your behalf.",
      },
      {
        displayName: "Quantity",
        name: "createservicerequest_b_quantity",
        type: "number",
        default: 0,
        description:
          "How much of the rate's unit is being requested. Required to publish a request that names a rate_id. Settled at 1 when the rate is charged as a fixed cost, whatever you send.",
      },
      {
        displayName: "Rate ID",
        name: "createservicerequest_b_rate_id",
        type: "number",
        default: 0,
        description:
          "A rate belonging to the supplier. Supply it to price the request yourself, so the supplier only accepts or declines; leave it out to ask the supplier to quote. Ignored unless the rate belongs to worker_id, including when no worker_id is given.",
      },
      {
        displayName: "Service IDs",
        name: "createservicerequest_b_service_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the services being requested. Required to publish.",
      },
      {
        displayName: "Upcoming Services Summary Enabled",
        name: "createservicerequest_b_upcoming_services_summary_enabled",
        type: "boolean",
        default: false,
        description:
          "Whether the supplier sees a summary of the services the client is booked in for over the next fortnight",
      },
      {
        displayName: "Worker ID",
        name: "createservicerequest_b_worker_id",
        type: "number",
        default: 0,
        description:
          "The ID of the supplier to send the request to. Must be a supplier the company has an active connection to. Required to publish.",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "createshouldknow_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknow"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createshouldknow_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknow"],
      },
    },
    description: "Sets the title",
  },

  {
    displayName: "Content",
    name: "createshouldknow_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknow"],
      },
    },
    description: "Sets the content",
  },

  {
    displayName: "Recurrence ID",
    name: "createshouldknowtemplate_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknowtemplate"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createshouldknowtemplate_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknowtemplate"],
      },
    },
    description: "The title of the should-know template",
  },

  {
    displayName: "Content",
    name: "createshouldknowtemplate_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createshouldknowtemplate"],
      },
    },
    description: "The details of the should-know template",
  },

  {
    displayName: "Client ID",
    name: "createvisit_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    description: "Sets the client ID",
  },

  {
    displayName: "Projected Start Time",
    name: "createvisit_b_projected_start_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Projected End Time",
    name: "createvisit_b_projected_end_time",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    description: "Timestamp must be in ISO-8601 format",
  },

  {
    displayName: "Rate ID",
    name: "createvisit_b_rate_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    description:
      "Sets the rate for the visit. This is the only pricing lever on a visit , a visit stores no price of its own. The visit's projected_price and actual_price are derived from the rate: its suggested_price is used, unless the worker has their own price for that rate, in which case theirs applies. A price already agreed for that worker and client takes precedence over both. No pricing needs to be in place beforehand. Sending a rate_id prices the visit rather than failing, including when a worker is assigned to a vacant visit in the same request. The request is still rejected when the rate does not suit the worker's engagement type, or when the worker and the client are marked as incompatible.",
  },

  {
    displayName: "Service IDs",
    name: "createvisit_b_service_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    description: "Sets the service IDs",
  },

  {
    displayName: "Additional Fields",
    name: "fields_411",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisit"],
      },
    },
    options: [
      {
        displayName: "Client Transport Distance",
        name: "createvisit_b_client_transport_distance",
        type: "number",
        default: 0,
        description:
          "Sets the client transport distance. This is the distance travelled during the visit (unit: kilometers).",
      },
      {
        displayName: "Client Transport Note",
        name: "createvisit_b_client_transport_note",
        type: "string",
        default: "",
        description:
          "A note describing the client transport performed during the visit",
      },
      {
        displayName: "Client Transport Rate ID",
        name: "createvisit_b_client_transport_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the client transport rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect client transport, there will be no invoices generated for client transport.",
      },
      {
        displayName: "Custom Attributes",
        name: "createvisit_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this visit",
      },
      {
        displayName: "Estimated Travel Distance",
        name: "createvisit_b_estimated_travel_distance",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel distance. This is how far it is to travel to the visit location (unit: kilometers).",
      },
      {
        displayName: "Estimated Travel Time",
        name: "createvisit_b_estimated_travel_time",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel time. This is how long it takes to travel to the visit location (unit: seconds).",
      },
      {
        displayName: "Outlet ID",
        name: "createvisit_b_outlet_id",
        type: "number",
        default: 0,
        description:
          "Outlet ID to associate to this visit. Applicable only if the client is on CHSP funding scheme.",
      },
      {
        displayName: "Predict Worker Travel",
        name: "createvisit_b_predict_worker_travel",
        type: "boolean",
        default: false,
        description:
          "Whether when this attribute is set to true, Lookout uses Google Maps API to fill estimated_travel_time and estimated_travel_distance regardless of these attributes being provided in the payload",
      },
      {
        displayName: "Provider Travel Distance Rate ID",
        name: "createvisit_b_provider_travel_distance_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel distance rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel distance, there will be no invoices generated for worker travel distance.",
      },
      {
        displayName: "Provider Travel Time Rate ID",
        name: "createvisit_b_provider_travel_time_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel time rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel time, there will be no invoices generated for worker travel time.",
      },
      {
        displayName: "Rate Locked",
        name: "createvisit_b_rate_locked",
        type: "boolean",
        default: false,
        description:
          "Whether or not the rate will be recalculated if the visit is updated and there is a more appropriate variant available. True means the rate will not be recalculated.",
      },
      {
        displayName: "Rate Locked Reason",
        name: "createvisit_b_rate_locked_reason",
        type: "string",
        default: "",
        description:
          "The reason for locking the rate. Required when rate_locked is set to true.",
      },
      {
        displayName: "Use Visit Rate For Provider Travel Time",
        name: "createvisit_b_use_visit_rate_for_provider_travel_time",
        type: "boolean",
        default: false,
        description:
          "Whether sets provider travel time rate (provider_travel_time_rate_id) to null and uses rate (rate_id) to invoice for provider travel time",
      },
      {
        displayName: "Worker ID",
        name: "createvisit_b_worker_id",
        type: "number",
        default: 0,
        description:
          "Sets the visit to vacant (with no worker) when worker_id is null",
      },
    ],
  },

  {
    displayName: "Client ID",
    name: "createvisitrecurrence_b_client_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description: "Sets the client ID",
  },

  {
    displayName: "Start Time",
    name: "createvisitrecurrence_b_start_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description:
      "Time only. Acceptable value format: 09:03, 0903, 9am, 9:03 am.",
  },

  {
    displayName: "End Time",
    name: "createvisitrecurrence_b_end_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description:
      "Time only. Acceptable value format: 10:03, 1003, 10am, 10:03 am.",
  },

  {
    displayName: "On Days",
    name: "createvisitrecurrence_b_on_days",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description:
      "List of days of the week that this recurring visit should occur",
  },

  {
    displayName: "Commencement Date",
    name: "createvisitrecurrence_b_commencement_date",
    type: "dateTime",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description:
      "Defines the date of when the recurring visits will start. The date must be greater than the client's commencement date and greater than the beginning of the week.",
  },

  {
    displayName: "Rate ID",
    name: "createvisitrecurrence_b_rate_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description: "Sets the rate ID",
  },

  {
    displayName: "Service IDs",
    name: "createvisitrecurrence_b_service_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    description: "Sets the service IDs",
  },

  {
    displayName: "Additional Fields",
    name: "fields_402",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createvisitrecurrence"],
      },
    },
    options: [
      {
        displayName: "Client Transport Rate ID",
        name: "createvisitrecurrence_b_client_transport_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the client transport rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect client transport, there will be no invoices generated for client transport.",
      },
      {
        displayName: "Concluding Date",
        name: "createvisitrecurrence_b_concluding_date",
        type: "dateTime",
        default: "",
        description: "Defines the date of when the recurring visits will stop",
      },
      {
        displayName: "Custom Attributes",
        name: "createvisitrecurrence_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this visit",
      },
      {
        displayName: "Estimated Travel Distance",
        name: "createvisitrecurrence_b_estimated_travel_distance",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel distance. This is how far it is to travel to the visit location (unit: kilometers).",
      },
      {
        displayName: "Estimated Travel Time",
        name: "createvisitrecurrence_b_estimated_travel_time",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel time. This is how long it takes to travel to the visit location (unit: seconds).",
      },
      {
        displayName: "Estimated Travel Time Locked",
        name: "createvisitrecurrence_b_estimated_travel_time_locked",
        type: "boolean",
        default: false,
        description:
          "Whether when true, visits scheduled from this recurrence keep estimated_travel_time rather than having it recalculated from the visit before each one. Travel can still be recalculated later when a visit before one of them changes. Changing the worker or clearing the travel time sets it back to false.",
      },
      {
        displayName: "Interval",
        name: "createvisitrecurrence_b_interval",
        type: "number",
        default: 0,
        description:
          "How often this visit repeats. 1 means every week, 2 every 2 weeks and so forth.",
      },
      {
        displayName: "Outlet ID",
        name: "createvisitrecurrence_b_outlet_id",
        type: "number",
        default: 0,
        description:
          "Outlet ID to associate to this visit. Applicable only if the client is on CHSP funding scheme.",
      },
      {
        displayName: "Predict Worker Travel",
        name: "createvisitrecurrence_b_predict_worker_travel",
        type: "boolean",
        default: false,
        description:
          "Whether when this attribute is set to true, Lookout uses Google Maps API to fill estimated_travel_time and estimated_travel_distance regardless of these attributes being provided in the payload",
      },
      {
        displayName: "Provider Travel Distance Rate ID",
        name: "createvisitrecurrence_b_provider_travel_distance_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel distance rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel distance, there will be no invoices generated for worker travel distance.",
      },
      {
        displayName: "Provider Travel Time Rate ID",
        name: "createvisitrecurrence_b_provider_travel_time_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel time rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel time, there will be no invoices generated for worker travel time.",
      },
      {
        displayName: "Rate Locked",
        name: "createvisitrecurrence_b_rate_locked",
        type: "boolean",
        default: false,
        description:
          "Whether or not the rate will be recalculated if the visit is updated and there is a more appropriate variant available. True means the rate will not be recalculated.",
      },
      {
        displayName: "Rate Locked Reason",
        name: "createvisitrecurrence_b_rate_locked_reason",
        type: "string",
        default: "",
        description:
          "The reason for locking the rate. Required when rate_locked is set to true.",
      },
      {
        displayName: "Use Visit Rate For Provider Travel Time",
        name: "createvisitrecurrence_b_use_visit_rate_for_provider_travel_time",
        type: "boolean",
        default: false,
        description:
          "Whether sets provider travel time rate (provider_travel_time_rate_id) to null and uses rate (rate_id) to invoice for provider travel time",
      },
      {
        displayName: "Worker ID",
        name: "createvisitrecurrence_b_worker_id",
        type: "number",
        default: 0,
        description:
          "Sets the visit to vacant (with no worker) when worker_id is null",
      },
    ],
  },

  {
    displayName: "Service Request ID",
    name: "declineservicerequestproposal_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineservicerequestproposal"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "Proposal ID",
    name: "declineservicerequestproposal_p_proposal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineservicerequestproposal"],
      },
    },
    description: "The proposal ID to use in the request path",
  },

  {
    displayName: "Service ID",
    name: "deleteautomaticmustdotemplate_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteautomaticmustdotemplate"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteautomaticmustdotemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteautomaticmustdotemplate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "deleteeventimage_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteeventimage"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "deleteeventtimeattendee_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteeventtimeattendee"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "deleteeventtimeattendee_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteeventtimeattendee"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Attendee ID",
    name: "deleteeventtimeattendee_p_attendee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteeventtimeattendee"],
      },
    },
    description: "The attendee ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "deletegroupvisitimage_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegroupvisitimage"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "deletegroupvisittimeattendee_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegroupvisittimeattendee"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "deletegroupvisittimeattendee_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegroupvisittimeattendee"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Attendee ID",
    name: "deletegroupvisittimeattendee_p_attendee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegroupvisittimeattendee"],
      },
    },
    description: "The attendee ID to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "deletemustdo_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletemustdo"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deletemustdo_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletemustdo"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteservicerequest_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteservicerequest"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "deleteshouldknow_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteshouldknow"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteshouldknow_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteshouldknow"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "deletevisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletevisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Recurrence ID",
    name: "deletevisitrecurrence_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletevisitrecurrence"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "generategroupvisittimeattendeeinvoices_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generategroupvisittimeattendeeinvoices"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "generategroupvisittimeattendeeinvoices_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generategroupvisittimeattendeeinvoices"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Attendee ID",
    name: "generategroupvisittimeattendeeinvoices_p_attendee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generategroupvisittimeattendeeinvoices"],
      },
    },
    description: "The attendee ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "generategroupvisittimeinvoices_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generategroupvisittimeinvoices"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "generategroupvisittimeinvoices_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generategroupvisittimeinvoices"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Service ID",
    name: "getautomaticmustdotemplates_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getautomaticmustdotemplates"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "getevent_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getevent"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getevents_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getevents"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getevents_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getevents"],
        getevents_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_333",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getevents"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getevents_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getevents_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getevents_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Locality",
        name: "getevents_q_locality",
        type: "json",
        default: "{}",
        description:
          "Filter by Locality. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Postcode",
        name: "getevents_q_postcode",
        type: "json",
        default: "{}",
        description:
          "Filter by Postcode. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Region",
        name: "getevents_q_region",
        type: "json",
        default: "{}",
        description:
          "Filter by Region. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Street1",
        name: "getevents_q_street1",
        type: "json",
        default: "{}",
        description:
          "Filter by Street1. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Street2",
        name: "getevents_q_street2",
        type: "json",
        default: "{}",
        description:
          "Filter by Street2. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getevents_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "geteventtime_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtime"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "geteventtime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "geteventtimeattendees_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimeattendees"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "geteventtimeattendees_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimeattendees"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "geteventtimeattendees_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimeattendees"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "geteventtimeattendees_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimeattendees"],
        geteventtimeattendees_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_344",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimeattendees"],
      },
    },
    options: [
      {
        displayName: "Canceled At",
        name: "geteventtimeattendees_q_canceled_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Canceled At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "geteventtimeattendees_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "State",
        name: "geteventtimeattendees_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "geteventtimeattendees_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "geteventtimes_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimes"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "geteventtimes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "geteventtimes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimes"],
        geteventtimes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_339",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["geteventtimes"],
      },
    },
    options: [
      {
        displayName: "Archived At",
        name: "geteventtimes_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Beginning At",
        name: "geteventtimes_q_beginning_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Beginning At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "geteventtimes_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ending At",
        name: "geteventtimes_q_ending_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Ending At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "geteventtimes_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "getgroupvisit_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisit"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getgroupvisits_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisits"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getgroupvisits_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisits"],
        getgroupvisits_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_353",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisits"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "getgroupvisits_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "getgroupvisits_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getgroupvisits_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Locality",
        name: "getgroupvisits_q_locality",
        type: "json",
        default: "{}",
        description:
          "Filter by Locality. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Postcode",
        name: "getgroupvisits_q_postcode",
        type: "json",
        default: "{}",
        description:
          "Filter by Postcode. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Region",
        name: "getgroupvisits_q_region",
        type: "json",
        default: "{}",
        description:
          "Filter by Region. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Street1",
        name: "getgroupvisits_q_street1",
        type: "json",
        default: "{}",
        description:
          "Filter by Street1. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Street2",
        name: "getgroupvisits_q_street2",
        type: "json",
        default: "{}",
        description:
          "Filter by Street2. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getgroupvisits_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "getgroupvisittime_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittime"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "getgroupvisittime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "getgroupvisittimeattendees_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimeattendees"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "getgroupvisittimeattendees_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimeattendees"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getgroupvisittimeattendees_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimeattendees"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getgroupvisittimeattendees_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimeattendees"],
        getgroupvisittimeattendees_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_364",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimeattendees"],
      },
    },
    options: [
      {
        displayName: "Canceled At",
        name: "getgroupvisittimeattendees_q_canceled_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Canceled At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getgroupvisittimeattendees_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "State",
        name: "getgroupvisittimeattendees_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getgroupvisittimeattendees_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "getgroupvisittimes_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimes"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getgroupvisittimes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getgroupvisittimes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimes"],
        getgroupvisittimes_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_359",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgroupvisittimes"],
      },
    },
    options: [
      {
        displayName: "Archived At",
        name: "getgroupvisittimes_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Beginning At",
        name: "getgroupvisittimes_q_beginning_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Beginning At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getgroupvisittimes_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ending At",
        name: "getgroupvisittimes_q_ending_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Ending At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Invoices Generated At",
        name: "getgroupvisittimes_q_invoices_generated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Invoices Generated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getgroupvisittimes_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Recurrence ID",
    name: "getmustdotemplate_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmustdotemplate"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getmustdotemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmustdotemplate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Recurrence ID",
    name: "getmustdotemplates_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmustdotemplates"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getservicerequest_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequest"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Service Request ID",
    name: "getservicerequestmessages_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestmessages"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getservicerequestmessages_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestmessages"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getservicerequestmessages_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestmessages"],
        getservicerequestmessages_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_385",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestmessages"],
      },
    },
    options: [
      {
        displayName: "Author ID",
        name: "getservicerequestmessages_q_author_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Author ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created As",
        name: "getservicerequestmessages_q_created_as",
        type: "json",
        default: "{}",
        description:
          "Filter by Created As. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getservicerequestmessages_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Deleted",
        name: "getservicerequestmessages_q_deleted",
        type: "boolean",
        default: false,
        description: "Whether filter by deleted value. Read more.",
      },
      {
        displayName: "ID",
        name: "getservicerequestmessages_q_id",
        type: "json",
        default: "{}",
        description:
          "Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getservicerequestmessages_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Service Request ID",
    name: "getservicerequestproposal_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestproposal"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getservicerequestproposal_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestproposal"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Service Request ID",
    name: "getservicerequestproposals_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestproposals"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getservicerequestproposals_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestproposals"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getservicerequestproposals_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequestproposals"],
        getservicerequestproposals_return_all: [false],
      },
    },
  },

  {
    displayName: "Return All",
    name: "getservicerequests_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequests"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getservicerequests_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequests"],
        getservicerequests_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_380",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservicerequests"],
      },
    },
    options: [
      {
        displayName: "Assignee ID",
        name: "getservicerequests_q_assignee_id",
        type: "number",
        default: 0,
        description: "Filter by assignee_id value. Read more.",
      },
      {
        displayName: "Client ID",
        name: "getservicerequests_q_client_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Client Name",
        name: "getservicerequests_q_client_name",
        type: "string",
        default: "",
        description: "Filter by client_name value. Read more.",
      },
      {
        displayName: "Clinical Contact ID",
        name: "getservicerequests_q_clinical_contact_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Clinical Contact ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Copied From ID",
        name: "getservicerequests_q_copied_from_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Copied From ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getservicerequests_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Estimated Start Date",
        name: "getservicerequests_q_estimated_start_date",
        type: "json",
        default: "{}",
        description:
          "Filter by Estimated Start Date. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "ID",
        name: "getservicerequests_q_id",
        type: "json",
        default: "{}",
        description:
          "Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Identifier",
        name: "getservicerequests_q_identifier",
        type: "string",
        default: "",
        description: "Filter by identifier value. Read more.",
      },
      {
        displayName: "Published At",
        name: "getservicerequests_q_published_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Published At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Rate ID",
        name: "getservicerequests_q_rate_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Rate ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Response Status",
        name: "getservicerequests_q_response_status",
        type: "string",
        default: "",
        description: "Filter by response_status value. Read more.",
      },
      {
        displayName: "Service ID",
        name: "getservicerequests_q_service_id",
        type: "number",
        default: 0,
        description: "Filter by service_id value. Read more.",
      },
      {
        displayName: "State",
        name: "getservicerequests_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ticket ID",
        name: "getservicerequests_q_ticket_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Ticket ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getservicerequests_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker ID",
        name: "getservicerequests_q_worker_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker Name",
        name: "getservicerequests_q_worker_name",
        type: "string",
        default: "",
        description: "Filter by worker_name value. Read more.",
      },
    ],
  },

  {
    displayName: "Filters",
    name: "filters_371",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getservices"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getservices_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys name.",
      },
    ],
  },

  {
    displayName: "Recurrence ID",
    name: "getshouldknowtemplate_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getshouldknowtemplate"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getshouldknowtemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getshouldknowtemplate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Recurrence ID",
    name: "getshouldknowtemplates_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getshouldknowtemplates"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "getvisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Visit Cancelation Reason ID",
    name: "getvisitcancelationreason_p_visit_cancelation_reason_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcancelationreason"],
      },
    },
    description: "The visit Cancelation Reason ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getvisitcancelationreasons_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcancelationreasons"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getvisitcancelationreasons_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitcancelationreasons"],
        getvisitcancelationreasons_return_all: [false],
      },
    },
  },

  {
    displayName: "Visit ID",
    name: "getvisitlogs_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitlogs"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getvisitlogs_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitlogs"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getvisitlogs_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitlogs"],
        getvisitlogs_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_418",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitlogs"],
      },
    },
    options: [
      {
        displayName: "Actioned At",
        name: "getvisitlogs_q_actioned_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Actioned At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Recurrence ID",
    name: "getvisitrecurrence_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitrecurrence"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getvisitrecurrences_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitrecurrences"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getvisitrecurrences_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitrecurrences"],
        getvisitrecurrences_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_401",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisitrecurrences"],
      },
    },
    options: [
      {
        displayName: "Client ID",
        name: "getvisitrecurrences_q_client_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "getvisitrecurrences_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "End Time",
        name: "getvisitrecurrences_q_end_time",
        type: "json",
        default: "{}",
        description:
          "Filter by End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Rate ID",
        name: "getvisitrecurrences_q_rate_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Rate ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Start Time",
        name: "getvisitrecurrences_q_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getvisitrecurrences_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Worker ID",
        name: "getvisitrecurrences_q_worker_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "getvisits_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisits"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getvisits_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisits"],
        getvisits_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_410",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getvisits"],
      },
    },
    options: [
      {
        displayName: "Actual End Time",
        name: "getvisits_q_actual_end_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Actual End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Actual Start Time",
        name: "getvisits_q_actual_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Actual Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Client ID",
        name: "getvisits_q_client_id",
        type: "string",
        default: "",
        description: "Filter by client_id value. Read more.",
      },
      {
        displayName: "Created At",
        name: "getvisits_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Projected End Time",
        name: "getvisits_q_projected_end_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Projected End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Projected Start Time",
        name: "getvisits_q_projected_start_time",
        type: "json",
        default: "{}",
        description:
          "Filter by Projected Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Rate ID",
        name: "getvisits_q_rate_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Rate ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Recurrence ID",
        name: "getvisits_q_recurrence_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Recurrence ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Service ID",
        name: "getvisits_q_service_id",
        type: "number",
        default: 0,
        description: "Filter by service_id value. Read more.",
      },
      {
        displayName: "State",
        name: "getvisits_q_state",
        type: "json",
        default: "{}",
        description:
          "Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Updated At",
        name: "getvisits_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Visit Type",
        name: "getvisits_q_visit_type",
        type: "string",
        default: "",
        description: "Filter by visit_type value. Read more.",
      },
      {
        displayName: "Worker ID",
        name: "getvisits_q_worker_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "hidevisitcheckoutnote_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["hidevisitcheckoutnote"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Service Request ID",
    name: "publishservicerequest_p_service_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishservicerequest"],
      },
    },
    description: "The service Request ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "resetgroupvisittimeinvoices_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["resetgroupvisittimeinvoices"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "resetgroupvisittimeinvoices_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["resetgroupvisittimeinvoices"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "restorevisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["restorevisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Visit ID",
    name: "showvisitcheckoutnote_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["showvisitcheckoutnote"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "unarchiveevent_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveevent"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "unarchiveeventtime_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveeventtime"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "unarchiveeventtime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveeventtime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "unarchivegroupvisit_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivegroupvisit"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "unarchivegroupvisittime_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivegroupvisittime"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "unarchivegroupvisittime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivegroupvisittime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Service ID",
    name: "unarchiveservice_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveservice"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "Service ID",
    name: "updateautomaticmustdotemplate_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateautomaticmustdotemplate"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "updateautomaticmustdotemplate_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateautomaticmustdotemplate"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_378",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateautomaticmustdotemplate"],
      },
    },
    options: [
      {
        displayName: "Content",
        name: "updateautomaticmustdotemplate_b_content",
        type: "string",
        default: "",
        description: "The details of the automatic must do template",
      },
      {
        displayName: "Label",
        name: "updateautomaticmustdotemplate_b_label",
        type: "options",
        default: "custom",
        options: [
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Medication Support",
            value: "medication_support",
          },
        ],
        description: "The category label for the automatic must do template",
      },
      {
        displayName: "Response Type",
        name: "updateautomaticmustdotemplate_b_response_type",
        type: "options",
        default: "file",
        options: [
          {
            name: "File",
            value: "file",
          },
          {
            name: "Text",
            value: "text",
          },
        ],
        description:
          "Determines which form field/s to present to users responding to must dos generated from this template",
      },
      {
        displayName: "Title",
        name: "updateautomaticmustdotemplate_b_title",
        type: "string",
        default: "",
        description: "The title of the automatic must do template",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "updateevent_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateevent"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_335",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateevent"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "updateevent_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Community IDs",
        name: "updateevent_b_community_ids",
        type: "json",
        default: "[]",
        description: "The community IDs to associate with this event",
      },
      {
        displayName: "Custom Attributes",
        name: "updateevent_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this event",
      },
      {
        displayName: "Description",
        name: "updateevent_b_description",
        type: "string",
        default: "",
        description:
          "The description of the event, used to inform the attendees",
      },
      {
        displayName: "Host",
        name: "updateevent_b_host",
        type: "string",
        default: "",
        description: "The details of the host of the event",
      },
      {
        displayName: "Location",
        name: "updateevent_b_location",
        type: "string",
        default: "",
        description:
          "The location details of the event. E.g. a name of a room, an address or video conference link.",
      },
      {
        displayName: "Price",
        name: "updateevent_b_price",
        type: "string",
        default: "",
        description: "The price of the event",
      },
      {
        displayName: "Time Zone",
        name: "updateevent_b_time_zone",
        type: "string",
        default: "",
        description:
          "The time zone of the event, eg. 'Australia/Brisbane', 'Pacific/Auckland'.",
      },
      {
        displayName: "Title",
        name: "updateevent_b_title",
        type: "string",
        default: "",
        description: "The title of the event",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "updateeventimage_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventimage"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event ID",
    name: "updateeventtime_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtime"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "updateeventtime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_341",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtime"],
      },
    },
    options: [
      {
        displayName: "Beginning At",
        name: "updateeventtime_b_beginning_at",
        type: "dateTime",
        default: "",
        description: "The start date and time of this time slot",
      },
      {
        displayName: "Capacity",
        name: "updateeventtime_b_capacity",
        type: "number",
        default: 0,
        description: "The maximum number of attendees for this time slot",
      },
      {
        displayName: "Ending At",
        name: "updateeventtime_b_ending_at",
        type: "dateTime",
        default: "",
        description: "The end date and time of this time slot",
      },
      {
        displayName: "Rsvp Date",
        name: "updateeventtime_b_rsvp_date",
        type: "dateTime",
        default: "",
        description: "The date when RSVP is required by",
      },
    ],
  },

  {
    displayName: "Event ID",
    name: "updateeventtimeattendee_p_event_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtimeattendee"],
      },
    },
    description: "The event ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "updateeventtimeattendee_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtimeattendee"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Attendee ID",
    name: "updateeventtimeattendee_p_attendee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtimeattendee"],
      },
    },
    description: "The attendee ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_345",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateeventtimeattendee"],
      },
    },
    options: [
      {
        displayName: "Canceled At",
        name: "updateeventtimeattendee_b_canceled_at",
        type: "dateTime",
        default: "",
        description:
          "The time at which this attendee was removed from the event time",
      },
      {
        displayName: "Status",
        name: "updateeventtimeattendee_b_status",
        type: "options",
        default: "absent",
        options: [
          {
            name: "Absent",
            value: "absent",
          },
          {
            name: "Attended",
            value: "attended",
          },
          {
            name: "Paid",
            value: "paid",
          },
          {
            name: "Pending",
            value: "pending",
          },
        ],
        description: "The status of this attendee",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "updategroupvisit_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisit"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_355",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisit"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "updategroupvisit_b_address",
        type: "json",
        default: "{}",
        description: "Sets the address",
      },
      {
        displayName: "Community IDs",
        name: "updategroupvisit_b_community_ids",
        type: "json",
        default: "[]",
        description: "The community IDs to associate with this group visit",
      },
      {
        displayName: "Custom Attributes",
        name: "updategroupvisit_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this group visit",
      },
      {
        displayName: "Description",
        name: "updategroupvisit_b_description",
        type: "string",
        default: "",
        description:
          "The description of the group visit, used to inform the attendees",
      },
      {
        displayName: "Host",
        name: "updategroupvisit_b_host",
        type: "string",
        default: "",
        description: "The details of the host of the group visit",
      },
      {
        displayName: "Location",
        name: "updategroupvisit_b_location",
        type: "string",
        default: "",
        description:
          "The location details of the group visit. E.g. a name of a room, an address or video conference link.",
      },
      {
        displayName: "Price",
        name: "updategroupvisit_b_price",
        type: "string",
        default: "",
        description: "The price of the group visit",
      },
      {
        displayName: "Time Zone",
        name: "updategroupvisit_b_time_zone",
        type: "string",
        default: "",
        description:
          "The time zone of the group visit, eg. 'Australia/Brisbane', 'Pacific/Auckland'.",
      },
      {
        displayName: "Title",
        name: "updategroupvisit_b_title",
        type: "string",
        default: "",
        description: "The title of the group visit",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "updategroupvisitimage_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisitimage"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Group Visit ID",
    name: "updategroupvisittime_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittime"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "updategroupvisittime_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittime"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_361",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittime"],
      },
    },
    options: [
      {
        displayName: "Beginning At",
        name: "updategroupvisittime_b_beginning_at",
        type: "dateTime",
        default: "",
        description: "The start date and time of this time slot",
      },
      {
        displayName: "Capacity",
        name: "updategroupvisittime_b_capacity",
        type: "number",
        default: 0,
        description: "The maximum number of attendees for this time slot",
      },
      {
        displayName: "Ending At",
        name: "updategroupvisittime_b_ending_at",
        type: "dateTime",
        default: "",
        description: "The end date and time of this time slot",
      },
      {
        displayName: "Rsvp Date",
        name: "updategroupvisittime_b_rsvp_date",
        type: "dateTime",
        default: "",
        description: "The date when RSVP is required by",
      },
    ],
  },

  {
    displayName: "Group Visit ID",
    name: "updategroupvisittimeattendee_p_group_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittimeattendee"],
      },
    },
    description: "The group Visit ID to use in the request path",
  },

  {
    displayName: "Event Time ID",
    name: "updategroupvisittimeattendee_p_event_time_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittimeattendee"],
      },
    },
    description: "The event Time ID to use in the request path",
  },

  {
    displayName: "Attendee ID",
    name: "updategroupvisittimeattendee_p_attendee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittimeattendee"],
      },
    },
    description: "The attendee ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_365",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategroupvisittimeattendee"],
      },
    },
    options: [
      {
        displayName: "Canceled At",
        name: "updategroupvisittimeattendee_b_canceled_at",
        type: "dateTime",
        default: "",
        description:
          "The time at which this attendee was removed from the event time",
      },
      {
        displayName: "Status",
        name: "updategroupvisittimeattendee_b_status",
        type: "options",
        default: "absent",
        options: [
          {
            name: "Absent",
            value: "absent",
          },
          {
            name: "Attended",
            value: "attended",
          },
          {
            name: "Paid",
            value: "paid",
          },
          {
            name: "Pending",
            value: "pending",
          },
        ],
        description: "The status of this attendee",
      },
    ],
  },

  {
    displayName: "Service ID",
    name: "updateservice_p_service_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateservice"],
      },
    },
    description: "The service ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_373",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateservice"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "updateservice_b_description",
        type: "string",
        default: "",
        description: "A description of the service",
      },
      {
        displayName: "Icon Label",
        name: "updateservice_b_icon_label",
        type: "options",
        default: "chart",
        options: [
          {
            name: "Chart",
            value: "chart",
          },
          {
            name: "Companionship",
            value: "companionship",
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
            name: "Exercise",
            value: "exercise",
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
            name: "Insights",
            value: "insights",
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
            name: "Mental Health",
            value: "mentalhealth",
          },
          {
            name: "Night Time",
            value: "nighttime",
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
            name: "Telehelp",
            value: "telehelp",
          },
          {
            name: "Welfare Phone Call",
            value: "welfare_phone_call",
          },
          {
            name: "Wheelchair",
            value: "wheelchair",
          },
          {
            name: "Yard Maintenance",
            value: "yard_maintenance",
          },
        ],
        description: "The icon to represent the service",
      },
      {
        displayName: "Interaction",
        name: "updateservice_b_interaction",
        type: "options",
        default: "in_person",
        options: [
          {
            name: "In Person",
            value: "in_person",
          },
          {
            name: "Virtual",
            value: "virtual",
          },
        ],
        description: "The setting for the service delivery",
      },
      {
        displayName: "Name",
        name: "updateservice_b_name",
        type: "string",
        default: "",
        description: "The name of the service",
      },
      {
        displayName: "Public To Members",
        name: "updateservice_b_public_to_members",
        type: "boolean",
        default: false,
        description:
          "Whether this service is visible to clients and workers via the app",
      },
      {
        displayName: "Recommendable",
        name: "updateservice_b_recommendable",
        type: "boolean",
        default: false,
        description:
          "Whether to enable recommendations for helpers for this service. To learn more see Helper Recommendations and Match Requests.",
      },
    ],
  },

  {
    displayName: "ID",
    name: "updateservicerequest_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateservicerequest"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_383",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateservicerequest"],
      },
    },
    options: [
      {
        displayName: "Assignee IDs",
        name: "updateservicerequest_b_assignee_ids",
        type: "json",
        default: "[]",
        description:
          "The profile IDs of the staffers responsible for the request. Each must be a staffer. Defaults to the client's care managers on create. Required to publish.",
      },
      {
        displayName: "Budget Amount Cents",
        name: "updateservicerequest_b_budget_amount_cents",
        type: "number",
        default: 0,
        description:
          "What the client has to spend, shown to the supplier when they are asked to quote. Cleared when the request names a rate_id.",
      },
      {
        displayName: "Care Plan Summary Enabled",
        name: "updateservicerequest_b_care_plan_summary_enabled",
        type: "boolean",
        default: false,
        description:
          "Whether a care plan summary can be generated for the request using Lookout Assist",
      },
      {
        displayName: "Clinical Contact ID",
        name: "updateservicerequest_b_clinical_contact_id",
        type: "number",
        default: 0,
        description:
          "The profile ID of the staffer fielding clinical enquiries. Supplying one marks the request as a clinical referral; clearing it unmarks it. Must be a staffer.",
      },
      {
        displayName: "Description",
        name: "updateservicerequest_b_description",
        type: "string",
        default: "",
        description:
          "What the supplier is being asked to deliver. Required to publish.",
      },
      {
        displayName: "Duration Seconds",
        name: "updateservicerequest_b_duration_seconds",
        type: "number",
        default: 0,
        description:
          "How long the requested service is expected to take. Optional: a quote request need not know it up front. Cleared when the request names a rate_id, which sizes the request by quantity instead.",
      },
      {
        displayName: "Estimated Start Date",
        name: "updateservicerequest_b_estimated_start_date",
        type: "dateTime",
        default: "",
        description:
          "The requested start date. Setting it makes estimated_start_date_method custom; clearing it falls back to asap.",
      },
      {
        displayName: "Estimated Start Date Method",
        name: "updateservicerequest_b_estimated_start_date_method",
        type: "options",
        default: "asap",
        options: [
          {
            name: "Asap",
            value: "asap",
          },
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Next Week",
            value: "next_week",
          },
          {
            name: "This Month",
            value: "this_month",
          },
          {
            name: "This Week",
            value: "this_week",
          },
        ],
        description:
          "How to read the requested start date. Supplying estimated_start_date sets this to custom on your behalf.",
      },
      {
        displayName: "Preferred End Time",
        name: "updateservicerequest_b_preferred_end_time",
        type: "string",
        default: "",
        description: "The requested end time, as HH:MM",
      },
      {
        displayName: "Preferred Start Time",
        name: "updateservicerequest_b_preferred_start_time",
        type: "string",
        default: "",
        description:
          "The requested start time, as HH:MM. Setting it makes preferred_time_method custom; clearing it falls back to anytime.",
      },
      {
        displayName: "Preferred Time Method",
        name: "updateservicerequest_b_preferred_time_method",
        type: "options",
        default: "afternoon",
        options: [
          {
            name: "Afternoon",
            value: "afternoon",
          },
          {
            name: "Anytime",
            value: "anytime",
          },
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Evening",
            value: "evening",
          },
          {
            name: "Morning",
            value: "morning",
          },
        ],
        description:
          "The requested time of day. Supplying preferred_start_time sets this to custom on your behalf.",
      },
      {
        displayName: "Quantity",
        name: "updateservicerequest_b_quantity",
        type: "number",
        default: 0,
        description:
          "How much of the rate's unit is being requested. Required to publish a request that names a rate_id. Settled at 1 when the rate is charged as a fixed cost, whatever you send.",
      },
      {
        displayName: "Rate ID",
        name: "updateservicerequest_b_rate_id",
        type: "number",
        default: 0,
        description:
          "A rate belonging to the supplier. Supply it to price the request yourself, so the supplier only accepts or declines; leave it out to ask the supplier to quote. Ignored unless the rate belongs to worker_id, including when no worker_id is given.",
      },
      {
        displayName: "Service IDs",
        name: "updateservicerequest_b_service_ids",
        type: "json",
        default: "[]",
        description:
          "The IDs of the services being requested. Required to publish.",
      },
      {
        displayName: "Upcoming Services Summary Enabled",
        name: "updateservicerequest_b_upcoming_services_summary_enabled",
        type: "boolean",
        default: false,
        description:
          "Whether the supplier sees a summary of the services the client is booked in for over the next fortnight",
      },
      {
        displayName: "Worker ID",
        name: "updateservicerequest_b_worker_id",
        type: "number",
        default: 0,
        description:
          "The ID of the supplier to send the request to. Must be a supplier the company has an active connection to. Required to publish.",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "updatevisit_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisit"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_413",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisit"],
      },
    },
    options: [
      {
        displayName: "Client Transport Distance",
        name: "updatevisit_b_client_transport_distance",
        type: "number",
        default: 0,
        description:
          "Sets the client transport distance. This is the distance travelled during the visit (unit: kilometers).",
      },
      {
        displayName: "Client Transport Note",
        name: "updatevisit_b_client_transport_note",
        type: "string",
        default: "",
        description:
          "A note describing the client transport performed during the visit",
      },
      {
        displayName: "Client Transport Rate ID",
        name: "updatevisit_b_client_transport_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the client transport rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect client transport, there will be no invoices generated for client transport.",
      },
      {
        displayName: "Custom Attributes",
        name: "updatevisit_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this visit",
      },
      {
        displayName: "Estimated Travel Distance",
        name: "updatevisit_b_estimated_travel_distance",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel distance. This is how far it is to travel to the visit location (unit: kilometers).",
      },
      {
        displayName: "Estimated Travel Time",
        name: "updatevisit_b_estimated_travel_time",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel time. This is how long it takes to travel to the visit location (unit: seconds).",
      },
      {
        displayName: "Outlet ID",
        name: "updatevisit_b_outlet_id",
        type: "number",
        default: 0,
        description:
          "Outlet ID to associate to this visit. Applicable only if the client is on CHSP funding scheme.",
      },
      {
        displayName: "Predict Worker Travel",
        name: "updatevisit_b_predict_worker_travel",
        type: "boolean",
        default: false,
        description:
          "Whether when this attribute is set to true, Lookout uses Google Maps API to fill estimated_travel_time and estimated_travel_distance regardless of these attributes being provided in the payload",
      },
      {
        displayName: "Projected End Time",
        name: "updatevisit_b_projected_end_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Projected Start Time",
        name: "updatevisit_b_projected_start_time",
        type: "dateTime",
        default: "",
        description: "Timestamp must be in ISO-8601 format",
      },
      {
        displayName: "Provider Travel Distance Rate ID",
        name: "updatevisit_b_provider_travel_distance_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel distance rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel distance, there will be no invoices generated for worker travel distance.",
      },
      {
        displayName: "Provider Travel Time Rate ID",
        name: "updatevisit_b_provider_travel_time_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel time rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel time, there will be no invoices generated for worker travel time.",
      },
      {
        displayName: "Rate ID",
        name: "updatevisit_b_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the rate for the visit. This is the only pricing lever on a visit , a visit stores no price of its own. The visit's projected_price and actual_price are derived from the rate: its suggested_price is used, unless the worker has their own price for that rate, in which case theirs applies. A price already agreed for that worker and client takes precedence over both. No pricing needs to be in place beforehand. Sending a rate_id prices the visit rather than failing, including when a worker is assigned to a vacant visit in the same request. The request is still rejected when the rate does not suit the worker's engagement type, or when the worker and the client are marked as incompatible.",
      },
      {
        displayName: "Rate Locked",
        name: "updatevisit_b_rate_locked",
        type: "boolean",
        default: false,
        description:
          "Whether or not the rate will be recalculated if the visit is updated and there is a more appropriate variant available. True means the rate will not be recalculated.",
      },
      {
        displayName: "Rate Locked Reason",
        name: "updatevisit_b_rate_locked_reason",
        type: "string",
        default: "",
        description:
          "The reason for locking the rate. Required when rate_locked is set to true.",
      },
      {
        displayName: "Service IDs",
        name: "updatevisit_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Use Visit Rate For Provider Travel Time",
        name: "updatevisit_b_use_visit_rate_for_provider_travel_time",
        type: "boolean",
        default: false,
        description:
          "Whether sets provider travel time rate (provider_travel_time_rate_id) to null and uses rate (rate_id) to invoice for provider travel time",
      },
      {
        displayName: "Worker ID",
        name: "updatevisit_b_worker_id",
        type: "number",
        default: 0,
        description:
          "Sets the visit to vacant (with no worker) when worker_id is null",
      },
    ],
  },

  {
    displayName: "Visit ID",
    name: "updatevisitfunding_p_visit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitfunding"],
      },
    },
    description: "The visit ID to use in the request path",
  },

  {
    displayName: "Member ID",
    name: "updatevisitfunding_b_member_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitfunding"],
      },
    },
    description:
      "The ID of the member to change the visit to. Must belong to the same profile as the visit's current member.",
  },

  {
    displayName: "Recurrence ID",
    name: "updatevisitrecurrence_p_recurrence_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitrecurrence"],
      },
    },
    description: "The recurrence ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_404",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatevisitrecurrence"],
      },
    },
    options: [
      {
        displayName: "Client Transport Rate ID",
        name: "updatevisitrecurrence_b_client_transport_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the client transport rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect client transport, there will be no invoices generated for client transport.",
      },
      {
        displayName: "Commencement Date",
        name: "updatevisitrecurrence_b_commencement_date",
        type: "dateTime",
        default: "",
        description:
          "Defines the date of when the recurring visits will start. The date must be greater than the client's commencement date and greater than the beginning of the week.",
      },
      {
        displayName: "Concluding Date",
        name: "updatevisitrecurrence_b_concluding_date",
        type: "dateTime",
        default: "",
        description: "Defines the date of when the recurring visits will stop",
      },
      {
        displayName: "Custom Attributes",
        name: "updatevisitrecurrence_b_custom_attributes",
        type: "json",
        default: "[]",
        description:
          "List of custom attribute values to associate to this visit",
      },
      {
        displayName: "End Time",
        name: "updatevisitrecurrence_b_end_time",
        type: "string",
        default: "",
        description:
          "Time only. Acceptable value format: 10:03, 1003, 10am, 10:03 am.",
      },
      {
        displayName: "Estimated Travel Distance",
        name: "updatevisitrecurrence_b_estimated_travel_distance",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel distance. This is how far it is to travel to the visit location (unit: kilometers).",
      },
      {
        displayName: "Estimated Travel Time",
        name: "updatevisitrecurrence_b_estimated_travel_time",
        type: "number",
        default: 0,
        description:
          "Sets the projected travel time. This is how long it takes to travel to the visit location (unit: seconds).",
      },
      {
        displayName: "Estimated Travel Time Locked",
        name: "updatevisitrecurrence_b_estimated_travel_time_locked",
        type: "boolean",
        default: false,
        description:
          "Whether when true, visits scheduled from this recurrence keep estimated_travel_time rather than having it recalculated from the visit before each one. Travel can still be recalculated later when a visit before one of them changes. Changing the worker or clearing the travel time sets it back to false.",
      },
      {
        displayName: "Interval",
        name: "updatevisitrecurrence_b_interval",
        type: "number",
        default: 0,
        description:
          "How often this visit repeats. 1 means every week, 2 every 2 weeks and so forth.",
      },
      {
        displayName: "On Days",
        name: "updatevisitrecurrence_b_on_days",
        type: "json",
        default: "[]",
        description:
          "List of days of the week that this recurring visit should occur",
      },
      {
        displayName: "Outlet ID",
        name: "updatevisitrecurrence_b_outlet_id",
        type: "number",
        default: 0,
        description:
          "Outlet ID to associate to this visit. Applicable only if the client is on CHSP funding scheme.",
      },
      {
        displayName: "Predict Worker Travel",
        name: "updatevisitrecurrence_b_predict_worker_travel",
        type: "boolean",
        default: false,
        description:
          "Whether when this attribute is set to true, Lookout uses Google Maps API to fill estimated_travel_time and estimated_travel_distance regardless of these attributes being provided in the payload",
      },
      {
        displayName: "Provider Travel Distance Rate ID",
        name: "updatevisitrecurrence_b_provider_travel_distance_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel distance rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel distance, there will be no invoices generated for worker travel distance.",
      },
      {
        displayName: "Provider Travel Time Rate ID",
        name: "updatevisitrecurrence_b_provider_travel_time_rate_id",
        type: "number",
        default: 0,
        description:
          "Sets the provider travel time rate. The API accepts and saves the attribute. However, if the membership plan for the client or the helper is configured to not collect provider travel time, there will be no invoices generated for worker travel time.",
      },
      {
        displayName: "Rate ID",
        name: "updatevisitrecurrence_b_rate_id",
        type: "number",
        default: 0,
        description: "Sets the rate ID",
      },
      {
        displayName: "Rate Locked",
        name: "updatevisitrecurrence_b_rate_locked",
        type: "boolean",
        default: false,
        description:
          "Whether or not the rate will be recalculated if the visit is updated and there is a more appropriate variant available. True means the rate will not be recalculated.",
      },
      {
        displayName: "Rate Locked Reason",
        name: "updatevisitrecurrence_b_rate_locked_reason",
        type: "string",
        default: "",
        description:
          "The reason for locking the rate. Required when rate_locked is set to true.",
      },
      {
        displayName: "Service IDs",
        name: "updatevisitrecurrence_b_service_ids",
        type: "json",
        default: "[]",
        description: "Sets the service IDs",
      },
      {
        displayName: "Start Time",
        name: "updatevisitrecurrence_b_start_time",
        type: "string",
        default: "",
        description:
          "Time only. Acceptable value format: 09:03, 0903, 9am, 9:03 am.",
      },
      {
        displayName: "Use Visit Rate For Provider Travel Time",
        name: "updatevisitrecurrence_b_use_visit_rate_for_provider_travel_time",
        type: "boolean",
        default: false,
        description:
          "Whether sets provider travel time rate (provider_travel_time_rate_id) to null and uses rate (rate_id) to invoice for provider travel time",
      },
      {
        displayName: "Worker ID",
        name: "updatevisitrecurrence_b_worker_id",
        type: "number",
        default: 0,
        description:
          "Sets the visit to vacant (with no worker) when worker_id is null",
      },
    ],
  },
];
