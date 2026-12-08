import type { INodeProperties } from "n8n-workflow";

const resource = "workflows";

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
        name: "Archive Ticket",
        value: "archiveticket",
        action: "Archive ticket",
      },
      {
        name: "Complete Ticket Todo",
        value: "completetickettodo",
        action: "Complete ticket todo",
      },
      {
        name: "Create Ticket",
        value: "createticket",
        action: "Create ticket",
      },
      {
        name: "Create Ticket Category",
        value: "createticketcategory",
        action: "Create ticket category",
      },
      {
        name: "Create Ticket Comment",
        value: "createticketcomment",
        action: "Create ticket comment",
      },
      {
        name: "Create Ticket Tag",
        value: "createtickettag",
        action: "Create ticket tag",
      },
      {
        name: "Create Ticket Template",
        value: "createtickettemplate",
        action: "Create ticket template",
      },
      {
        name: "Create Ticket Template Todo",
        value: "createtickettemplatetodo",
        action: "Create ticket template todo",
      },
      {
        name: "Create Ticket Todo",
        value: "createtickettodo",
        action: "Create ticket todo",
      },
      {
        name: "Delete Ticket Comment",
        value: "deleteticketcomment",
        action: "Delete ticket comment",
      },
      {
        name: "List All Snoozes On A Ticket",
        value: "getticketsnoozes",
        action: "List all snoozes on a ticket",
      },
      {
        name: "List All Ticket Categories",
        value: "getticketcategories",
        action: "List all ticket categories",
      },
      {
        name: "List All Ticket Comments",
        value: "getticketcomments",
        action: "List all ticket comments",
      },
      {
        name: "List All Ticket Tags",
        value: "gettickettags",
        action: "List all ticket tags",
      },
      {
        name: "List All Ticket Template Todos",
        value: "gettickettemplatetodos",
        action: "List all ticket template todos",
      },
      {
        name: "List All Ticket Templates",
        value: "gettickettemplates",
        action: "List all ticket templates",
      },
      {
        name: "List All Ticket Todos",
        value: "gettickettodos",
        action: "List all ticket todos",
      },
      {
        name: "List All Tickets",
        value: "gettickets",
        action: "List all tickets",
      },
      {
        name: "Mark Ticket Complete",
        value: "markticketcomplete",
        action: "Mark ticket complete",
      },
      {
        name: "Mark Ticket Incomplete",
        value: "markticketincomplete",
        action: "Mark ticket incomplete",
      },
      {
        name: "Retrieve Ticket",
        value: "getticket",
        action: "Retrieve ticket",
      },
      {
        name: "Retrieve Ticket Comment",
        value: "getticketcomment",
        action: "Retrieve ticket comment",
      },
      {
        name: "Retrieve Ticket Template",
        value: "gettickettemplate",
        action: "Retrieve ticket template",
      },
      {
        name: "Retrieve Ticket Todo",
        value: "gettickettodo",
        action: "Retrieve ticket todo",
      },
      {
        name: "Snooze Ticket - Modern",
        value: "snoozeticket",
        action: "Snooze ticket modern",
      },
      {
        name: "Unarchive Ticket",
        value: "unarchiveticket",
        action: "Unarchive ticket",
      },
      {
        name: "Uncomplete Ticket Todo",
        value: "uncompletetickettodo",
        action: "Uncomplete ticket todo",
      },
      {
        name: "Unsnooze Ticket - Modern",
        value: "unsnoozeticket",
        action: "Unsnooze ticket modern",
      },
      {
        name: "Update Ticket",
        value: "updateticket",
        action: "Update ticket",
      },
      {
        name: "Update Ticket Todo",
        value: "updatetickettodo",
        action: "Update ticket todo",
      },
    ],
    default: "archiveticket",
  },

  {
    displayName: "Ticket ID",
    name: "archiveticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Ticket Todo ID",
    name: "completetickettodo_p_ticket_todo_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["completetickettodo"],
      },
    },
    description: "The ticket Todo ID to use in the request path",
  },

  {
    displayName: "Subject ID",
    name: "createticket_b_subject_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticket"],
      },
    },
    description:
      "ID of the ticket subject. Both subject_id and subject_type are required if one is used.",
  },

  {
    displayName: "Subject Type",
    name: "createticket_b_subject_type",
    type: "options",
    required: true,
    default: "client",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticket"],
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
    description:
      "Type of the ticket subject. Both subject_id and subject_type are required if one is used.",
  },

  {
    displayName: "Ticket Template ID",
    name: "createticket_b_ticket_template_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticket"],
      },
    },
    description: "Sets the ticket Template ID",
  },

  {
    displayName: "Additional Fields",
    name: "fields_430",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticket"],
      },
    },
    options: [
      {
        displayName: "Assignee IDs",
        name: "createticket_b_assignee_ids",
        type: "json",
        default: "[]",
        description: "Sets the assignee IDs",
      },
      {
        displayName: "Author ID",
        name: "createticket_b_author_id",
        type: "number",
        default: 0,
        description: "Sets the author ID",
      },
      {
        displayName: "Due At",
        name: "createticket_b_due_at",
        type: "string",
        default: "",
        description: "Sets the due At",
      },
      {
        displayName: "Note",
        name: "createticket_b_note",
        type: "string",
        default: "",
        description: "Sets the note",
      },
      {
        displayName: "Priority",
        name: "createticket_b_priority",
        type: "boolean",
        default: false,
        description: "Whether to set the priority",
      },
      {
        displayName: "Tag IDs",
        name: "createticket_b_tag_ids",
        type: "json",
        default: "[]",
        description: "Sets the tag IDs",
      },
      {
        displayName: "Title",
        name: "createticket_b_title",
        type: "string",
        default: "",
        description: "Sets the title",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createticketcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticketcategory"],
      },
    },
    description: "The name of the ticket category",
  },

  {
    displayName: "Ticket ID",
    name: "createticketcomment_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticketcomment"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Content",
    name: "createticketcomment_b_content",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticketcomment"],
      },
    },
    description: "Sets the content",
  },

  {
    displayName: "Additional Fields",
    name: "fields_441",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createticketcomment"],
      },
    },
    options: [
      {
        displayName: "Author ID",
        name: "createticketcomment_b_author_id",
        type: "number",
        default: 0,
        description: "Sets the author ID",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createtickettag_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettag"],
      },
    },
    description: "The name of the ticket tag",
  },

  {
    displayName: "Additional Fields",
    name: "fields_423",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettag"],
      },
    },
    options: [
      {
        displayName: "Background Color",
        name: "createtickettag_b_background_color",
        type: "options",
        default: "#06B6D4",
        options: [
          {
            name: "#06B6D4",
            value: "#06B6D4",
          },
          {
            name: "#0EA5E9",
            value: "#0EA5E9",
          },
          {
            name: "#10B981",
            value: "#10B981",
          },
          {
            name: "#14B8A6",
            value: "#14B8A6",
          },
          {
            name: "#1C1C1E",
            value: "#1C1C1E",
          },
          {
            name: "#22C55E",
            value: "#22C55E",
          },
          {
            name: "#3A3A3C",
            value: "#3A3A3C",
          },
          {
            name: "#3B82F6",
            value: "#3B82F6",
          },
          {
            name: "#6366F1",
            value: "#6366F1",
          },
          {
            name: "#84CC16",
            value: "#84CC16",
          },
          {
            name: "#8B5CF6",
            value: "#8B5CF6",
          },
          {
            name: "#8E8E93",
            value: "#8E8E93",
          },
          {
            name: "#A855F7",
            value: "#A855F7",
          },
          {
            name: "#D946EF",
            value: "#D946EF",
          },
          {
            name: "#EAB308",
            value: "#EAB308",
          },
          {
            name: "#EC4899",
            value: "#EC4899",
          },
          {
            name: "#EF4444",
            value: "#EF4444",
          },
          {
            name: "#F43F5E",
            value: "#F43F5E",
          },
          {
            name: "#F59E0B",
            value: "#F59E0B",
          },
          {
            name: "#F97316",
            value: "#F97316",
          },
        ],
        description: "The colour of the ticket tag",
      },
    ],
  },

  {
    displayName: "Name",
    name: "createtickettemplate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplate"],
      },
    },
    description: "The name of the ticket template",
  },

  {
    displayName: "Ticket Category ID",
    name: "createtickettemplate_b_ticket_category_id",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplate"],
      },
    },
    description: "The ID of the ticket category for this ticket template",
  },

  {
    displayName: "Additional Fields",
    name: "fields_424",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplate"],
      },
    },
    options: [
      {
        displayName: "Addons",
        name: "createtickettemplate_b_addons",
        type: "json",
        default: "[]",
        description: "The addons to associate with the ticket",
      },
      {
        displayName: "Assigned Roles",
        name: "createtickettemplate_b_assigned_roles",
        type: "json",
        default: "[]",
        description:
          "The community role used to select a staffer to assign to the ticket. The template requires either an assignee or an assigned role.",
      },
      {
        displayName: "Assignee Profile IDs",
        name: "createtickettemplate_b_assignee_profile_ids",
        type: "json",
        default: "[]",
        description:
          "The list of profile IDs to assign this ticket template to. The template requires either an assignee or an assigned role.",
      },
      {
        displayName: "Note",
        name: "createtickettemplate_b_note",
        type: "string",
        default: "",
        description: "The template note in simple HTML format",
      },
      {
        displayName: "Tag IDs",
        name: "createtickettemplate_b_tag_ids",
        type: "json",
        default: "[]",
        description: "The ticket tag IDs to associate with the ticket",
      },
    ],
  },

  {
    displayName: "Ticket Template ID",
    name: "createtickettemplatetodo_p_ticket_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplatetodo"],
      },
    },
    description: "The ticket Template ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createtickettemplatetodo_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplatetodo"],
      },
    },
    description: "The title of the todo",
  },

  {
    displayName: "Additional Fields",
    name: "fields_428",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettemplatetodo"],
      },
    },
    options: [
      {
        displayName: "Note",
        name: "createtickettemplatetodo_b_note",
        type: "string",
        default: "",
        description: "The subtitle text under the todo title",
      },
      {
        displayName: "Order",
        name: "createtickettemplatetodo_b_order",
        type: "number",
        default: 0,
        description: "The position of the todo in the ticket template",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "createtickettodo_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettodo"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Title",
    name: "createtickettodo_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettodo"],
      },
    },
    description: "Sets the title",
  },

  {
    displayName: "Additional Fields",
    name: "fields_445",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createtickettodo"],
      },
    },
    options: [
      {
        displayName: "Note",
        name: "createtickettodo_b_note",
        type: "string",
        default: "",
        description: "The subtitle text under the todo title",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "deleteticketcomment_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteticketcomment"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "deleteticketcomment_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteticketcomment"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "getticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getticketcategories_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcategories"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getticketcategories_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcategories"],
        getticketcategories_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_420",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcategories"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getticketcategories_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys name.",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "getticketcomment_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomment"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "ID",
    name: "getticketcomment_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomment"],
      },
    },
    description: "The iD to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "getticketcomments_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomments"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getticketcomments_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomments"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getticketcomments_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomments"],
        getticketcomments_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_440",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketcomments"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "getticketcomments_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys body, full_name.",
      },
    ],
  },

  {
    displayName: "Return All",
    name: "gettickets_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickets"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gettickets_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickets"],
        gettickets_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_429",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickets"],
      },
    },
    options: [
      {
        displayName: "Archived At",
        name: "gettickets_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Author ID",
        name: "gettickets_q_author_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Author ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Completed",
        name: "gettickets_q_completed",
        type: "boolean",
        default: false,
        description: "Whether filter by completed value. Read more.",
      },
      {
        displayName: "Created At",
        name: "gettickets_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Due At",
        name: "gettickets_q_due_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Due At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "gettickets_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys title.",
      },
      {
        displayName: "Subject ID",
        name: "gettickets_q_subject_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Subject ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Subject Type",
        name: "gettickets_q_subject_type",
        type: "string",
        default: "",
        description: "Filter by subject_type value. Read more.",
      },
      {
        displayName: "Ticket Category IDs",
        name: "gettickets_q_ticket_category_ids",
        type: "json",
        default: "[]",
        description:
          "Filter by Ticket Category IDs. Provide a JSON array of values.",
      },
      {
        displayName: "Ticket Tag Names",
        name: "gettickets_q_ticket_tag_names",
        type: "json",
        default: "[]",
        description:
          "Filter by Ticket Tag Names. Provide a JSON array of values.",
      },
      {
        displayName: "Ticket Template ID",
        name: "gettickets_q_ticket_template_id",
        type: "json",
        default: "{}",
        description:
          "Filter by Ticket Template ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Ticket Template IDs",
        name: "gettickets_q_ticket_template_ids",
        type: "json",
        default: "[]",
        description:
          "Filter by Ticket Template IDs. Provide a JSON array of values.",
      },
      {
        displayName: "Updated At",
        name: "gettickets_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "getticketsnoozes_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketsnoozes"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "getticketsnoozes_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketsnoozes"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "getticketsnoozes_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getticketsnoozes"],
        getticketsnoozes_return_all: [false],
      },
    },
  },

  {
    displayName: "Return All",
    name: "gettickettags_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettags"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gettickettags_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettags"],
        gettickettags_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_422",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettags"],
      },
    },
    options: [
      {
        displayName: "Search",
        name: "gettickettags_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys name.",
      },
    ],
  },

  {
    displayName: "Ticket Template ID",
    name: "gettickettemplate_p_ticket_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplate"],
      },
    },
    description: "The ticket Template ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "gettickettemplates_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplates"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gettickettemplates_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplates"],
        gettickettemplates_return_all: [false],
      },
    },
  },

  {
    displayName: "Filters",
    name: "filters_425",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplates"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "gettickettemplates_q_archived",
        type: "boolean",
        default: false,
        description: "Whether filter by archived value. Read more.",
      },
      {
        displayName: "Archived At",
        name: "gettickettemplates_q_archived_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Created At",
        name: "gettickettemplates_q_created_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
      {
        displayName: "Search",
        name: "gettickettemplates_q_q",
        type: "json",
        default: "{}",
        description:
          "Filter by Search. Provide a JSON object with the keys label, name.",
      },
      {
        displayName: "Updated At",
        name: "gettickettemplates_q_updated_at",
        type: "json",
        default: "{}",
        description:
          "Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.",
      },
    ],
  },

  {
    displayName: "Ticket Template ID",
    name: "gettickettemplatetodos_p_ticket_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplatetodos"],
      },
    },
    description: "The ticket Template ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "gettickettemplatetodos_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplatetodos"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gettickettemplatetodos_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettemplatetodos"],
        gettickettemplatetodos_return_all: [false],
      },
    },
  },

  {
    displayName: "Ticket Todo ID",
    name: "gettickettodo_p_ticket_todo_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettodo"],
      },
    },
    description: "The ticket Todo ID to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "gettickettodos_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettodos"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Return All",
    name: "gettickettodos_return_all",
    type: "boolean",
    default: false,
    description: "Whether to return all results or only up to a given limit",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettodos"],
      },
    },
  },

  {
    displayName: "Limit",
    name: "gettickettodos_limit",
    type: "number",
    default: 50,
    description: "Max number of results to return",
    typeOptions: {
      minValue: 1,
    },
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettickettodos"],
        gettickettodos_return_all: [false],
      },
    },
  },

  {
    displayName: "Ticket ID",
    name: "markticketcomplete_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["markticketcomplete"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "markticketincomplete_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["markticketincomplete"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "snoozeticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["snoozeticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Visible On",
    name: "snoozeticket_b_visible_on",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["snoozeticket"],
      },
    },
    description: "Sets the visible On",
  },

  {
    displayName: "Profile ID",
    name: "snoozeticket_b_profile_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["snoozeticket"],
      },
    },
    description: "Sets the profile ID",
  },

  {
    displayName: "Additional Fields",
    name: "fields_438",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["snoozeticket"],
      },
    },
    options: [
      {
        displayName: "Global",
        name: "snoozeticket_b_global",
        type: "boolean",
        default: false,
        description:
          "Whether the ticket is hidden from everybody, rather than from the profile given in profile_id alone. Send false to hide it from that profile alone, which needs a profile_id to name them. Omitted, the ticket is hidden from everybody, unless the ticket uplift is on for the company and a profile_id is given, in which case it is hidden from that profile alone. Without the ticket uplift a ticket is only ever hidden from everybody, and this field is ignored.",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "unarchiveticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchiveticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Ticket Todo ID",
    name: "uncompletetickettodo_p_ticket_todo_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uncompletetickettodo"],
      },
    },
    description: "The ticket Todo ID to use in the request path",
  },

  {
    displayName: "Ticket ID",
    name: "unsnoozeticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unsnoozeticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Additional Fields",
    name: "fields_439",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unsnoozeticket"],
      },
    },
    options: [
      {
        displayName: "Global",
        name: "unsnoozeticket_b_global",
        type: "boolean",
        default: false,
        description:
          "Whether the ticket wakes for everybody, rather than for the profile given in profile_id alone. Send false to clear that profile's own snooze and leave any snooze on everybody running, which needs a profile_id to name them. Omitted, the ticket wakes for everybody, unless the ticket uplift is on for the company and a profile_id is given, in which case only that profile's own snooze is cleared. Without the ticket uplift a ticket only ever wakes for everybody, and this field is ignored.",
      },
      {
        displayName: "Profile ID",
        name: "unsnoozeticket_b_profile_id",
        type: "string",
        default: "",
        description: "Sets the profile ID",
      },
    ],
  },

  {
    displayName: "Ticket ID",
    name: "updateticket_p_ticket_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateticket"],
      },
    },
    description: "The ticket ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_432",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateticket"],
      },
    },
    options: [
      {
        displayName: "Assignee IDs",
        name: "updateticket_b_assignee_ids",
        type: "json",
        default: "[]",
        description: "Sets the assignee IDs",
      },
      {
        displayName: "Author ID",
        name: "updateticket_b_author_id",
        type: "number",
        default: 0,
        description: "Sets the author ID",
      },
      {
        displayName: "Due At",
        name: "updateticket_b_due_at",
        type: "string",
        default: "",
        description: "Sets the due At",
      },
      {
        displayName: "Note",
        name: "updateticket_b_note",
        type: "string",
        default: "",
        description: "Sets the note",
      },
      {
        displayName: "Priority",
        name: "updateticket_b_priority",
        type: "boolean",
        default: false,
        description: "Whether to set the priority",
      },
      {
        displayName: "Subject ID",
        name: "updateticket_b_subject_id",
        type: "number",
        default: 0,
        description:
          "ID of the ticket subject. Both subject_id and subject_type are required if one is used.",
      },
      {
        displayName: "Subject Type",
        name: "updateticket_b_subject_type",
        type: "options",
        default: "client",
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
        description:
          "Type of the ticket subject. Both subject_id and subject_type are required if one is used.",
      },
      {
        displayName: "Tag IDs",
        name: "updateticket_b_tag_ids",
        type: "json",
        default: "[]",
        description: "Sets the tag IDs",
      },
      {
        displayName: "Ticket Category ID",
        name: "updateticket_b_ticket_category_id",
        type: "number",
        default: 0,
        description: "Sets the ticket Category ID",
      },
      {
        displayName: "Title",
        name: "updateticket_b_title",
        type: "string",
        default: "",
        description: "Sets the title",
      },
    ],
  },

  {
    displayName: "Ticket Todo ID",
    name: "updatetickettodo_p_ticket_todo_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatetickettodo"],
      },
    },
    description: "The ticket Todo ID to use in the request path",
  },

  {
    displayName: "Update Fields",
    name: "fields_447",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatetickettodo"],
      },
    },
    options: [
      {
        displayName: "Note",
        name: "updatetickettodo_b_note",
        type: "string",
        default: "",
        description: "The subtitle text under the todo title",
      },
      {
        displayName: "Order",
        name: "updatetickettodo_b_order",
        type: "number",
        default: 0,
        description: "Sets the order",
      },
      {
        displayName: "Title",
        name: "updatetickettodo_b_title",
        type: "string",
        default: "",
        description: "Sets the title",
      },
    ],
  },
];
