import type { INodeProperties } from 'n8n-workflow';

const resource = 'carePlanningClinical';

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [resource],
			},
		},
		options: [
			{
				name: 'Archive Care Plan Template',
				value: 'archivecareplantemplate',
				action: 'Archive care plan template',
			},
			{
				name: 'Create Care Plan Template',
				value: 'createcareplantemplate',
				action: 'Create care plan template',
			},
			{
				name: 'Create Help Plan (Care Plan) Category',
				value: 'createhelpplancategory',
				action: 'Create help plan care plan category',
			},
			{
				name: 'Create Incident',
				value: 'createincident',
				action: 'Create incident',
			},
			{
				name: 'Get Care Plan Template',
				value: 'getcareplantemplate',
				action: 'Get care plan template',
			},
			{
				name: 'List All Care Plan Templates',
				value: 'getcareplantemplates',
				action: 'List all care plan templates',
			},
			{
				name: 'List All Help Plan (Care Plan) Categories',
				value: 'gethelpplancategories',
				action: 'List all help plan care plan categories',
			},
			{
				name: 'List All Help Plan (Care Plan) Risk Categories',
				value: 'gethelpplanriskcategories',
				action: 'List all help plan care plan risk categories',
			},
			{
				name: 'List All Incidents',
				value: 'getincidents',
				action: 'List all incidents',
			},
			{
				name: 'Retrieve Help Plan (Care Plan) Category',
				value: 'gethelpplancategory',
				action: 'Retrieve help plan care plan category',
			},
			{
				name: 'Retrieve Help Plan (Care Plan) Risk Category',
				value: 'gethelpplanriskcategory',
				action: 'Retrieve help plan care plan risk category',
			},
			{
				name: 'Retrieve Incident',
				value: 'getincident',
				action: 'Retrieve incident',
			},
			{
				name: 'Unarchive Care Plan Template',
				value: 'unarchivecareplantemplate',
				action: 'Unarchive care plan template',
			},
			{
				name: 'Update Care Plan Template',
				value: 'updatecareplantemplate',
				action: 'Update care plan template',
			},
			{
				name: 'Update Help Plan (Care Plan) Category',
				value: 'updatehelpplancategory',
				action: 'Update help plan care plan category',
			},
			{
				name: 'Upload Supporting Image To An Incident',
				value: 'createincidentsupportingimage',
				action: 'Upload supporting image to an incident',
			},
		],
		default: 'archivecareplantemplate',
	},

	{
		displayName: 'Care Plan Template ID',
		name: 'archivecareplantemplate_p_care_plan_template_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivecareplantemplate'],
			},
		},
		description: 'The care Plan Template ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archivecareplantemplate_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivecareplantemplate'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Name',
		name: 'createcareplantemplate_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcareplantemplate'],
			},
		},
		description: 'The name of the care plan template',
	},

	{
		displayName: 'Key',
		name: 'createcareplantemplate_b_key',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcareplantemplate'],
			},
		},
		description: 'A unique key for the care plan template within the company. Lowercase letters, numbers and hyphens only.',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_104',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcareplantemplate'],
			},
		},
		options: [
		{
			displayName: 'Entries',
			name: 'createcareplantemplate_b_entries',
			type: 'json',
			default: '[]',
			description: 'The entries (prompts) that make up the template, grouped by help plan category. Replaces the full set on each request.',
		},
		],
	},

	{
		displayName: 'Key',
		name: 'createhelpplancategory_b_key',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createhelpplancategory'],
			},
		},
		description: 'The machine-readable key for the help plan (care plan) category',
	},

	{
		displayName: 'Title',
		name: 'createhelpplancategory_b_title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createhelpplancategory'],
			},
		},
		description: 'The human-readable title for the help plan (care plan) category',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_110',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createhelpplancategory'],
			},
		},
		options: [
		{
			displayName: 'Required',
			name: 'createhelpplancategory_b_required',
			type: 'boolean',
			default: false,
			description: 'Whether entries in this category are required for a complete help plan (care plan)',
		},
		{
			displayName: 'Subtitle',
			name: 'createhelpplancategory_b_subtitle',
			type: 'string',
			default: '',
			description: 'The optional subtitle for the help plan (care plan) category',
		},
		],
	},

	{
		displayName: 'Reporter ID',
		name: 'createincident_b_reporter_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		description: 'Sets the reporter ID',
	},

	{
		displayName: 'Ticket ID',
		name: 'createincident_b_ticket_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		description: 'Sets the ticket ID',
	},

	{
		displayName: 'Occurred At',
		name: 'createincident_b_occurred_at',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		description: 'Sets the occurred At',
	},

	{
		displayName: 'Reported At',
		name: 'createincident_b_reported_at',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		description: 'Sets the reported At',
	},

	{
		displayName: 'Description',
		name: 'createincident_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		description: 'Sets the description',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_115',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincident'],
			},
		},
		options: [
		{
			displayName: 'Location',
			name: 'createincident_b_location',
			type: 'options',
			default: 'client_home',
			options: [
				{
					name: 'Client Home',
					value: 'client_home',
				},
				{
					name: 'Hospital',
					value: 'hospital',
				},
				{
					name: 'Other',
					value: 'other',
				},
				{
					name: 'Outside Home',
					value: 'outside_home',
				},
				{
					name: 'Respite',
					value: 'respite',
				},
			],
			description: 'Sets the location',
		},
		{
			displayName: 'Related Persons',
			name: 'createincident_b_related_persons',
			type: 'json',
			default: '[]',
			description: 'List any persons who witnessed, or who were involved with, the incident',
		},
		],
	},

	{
		displayName: 'Incident ID',
		name: 'createincidentsupportingimage_p_incident_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createincidentsupportingimage'],
			},
		},
		description: 'The incident ID to use in the request path',
	},

	{
		displayName: 'Care Plan Template ID',
		name: 'getcareplantemplate_p_care_plan_template_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcareplantemplate'],
			},
		},
		description: 'The care Plan Template ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getcareplantemplates_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcareplantemplates'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getcareplantemplates_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcareplantemplates'],
				getcareplantemplates_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_103',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcareplantemplates'],
			},
		},
		options: [
		{
			displayName: 'Archived',
			name: 'getcareplantemplates_q_archived',
			type: 'boolean',
			default: false,
			description: 'Whether filter by archived value. Read more.',
		},
		{
			displayName: 'Archived At',
			name: 'getcareplantemplates_q_archived_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getcareplantemplates_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Key',
			name: 'getcareplantemplates_q_key',
			type: 'json',
			default: '{}',
			description: 'Filter by Key. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getcareplantemplates_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Return All',
		name: 'gethelpplancategories_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplancategories'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'gethelpplancategories_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplancategories'],
				gethelpplancategories_return_all: [false],
			},
		},
	},

	{
		displayName: 'Help Plan Category ID',
		name: 'gethelpplancategory_p_help_plan_category_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplancategory'],
			},
		},
		description: 'The help Plan Category ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'gethelpplanriskcategories_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplanriskcategories'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'gethelpplanriskcategories_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplanriskcategories'],
				gethelpplanriskcategories_return_all: [false],
			},
		},
	},

	{
		displayName: 'Help Plan Risk Category ID',
		name: 'gethelpplanriskcategory_p_help_plan_risk_category_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gethelpplanriskcategory'],
			},
		},
		description: 'The help Plan Risk Category ID to use in the request path',
	},

	{
		displayName: 'Incident ID',
		name: 'getincident_p_incident_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getincident'],
			},
		},
		description: 'The incident ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getincidents_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getincidents'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getincidents_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getincidents'],
				getincidents_return_all: [false],
			},
		},
	},

	{
		displayName: 'Care Plan Template ID',
		name: 'unarchivecareplantemplate_p_care_plan_template_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchivecareplantemplate'],
			},
		},
		description: 'The care Plan Template ID to use in the request path',
	},

	{
		displayName: 'Care Plan Template ID',
		name: 'updatecareplantemplate_p_care_plan_template_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecareplantemplate'],
			},
		},
		description: 'The care Plan Template ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_106',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecareplantemplate'],
			},
		},
		options: [
		{
			displayName: 'Entries',
			name: 'updatecareplantemplate_b_entries',
			type: 'json',
			default: '[]',
			description: 'The entries (prompts) that make up the template, grouped by help plan category. Replaces the full set on each request.',
		},
		{
			displayName: 'Key',
			name: 'updatecareplantemplate_b_key',
			type: 'string',
			default: '',
			description: 'A unique key for the care plan template within the company. Lowercase letters, numbers and hyphens only.',
		},
		{
			displayName: 'Name',
			name: 'updatecareplantemplate_b_name',
			type: 'string',
			default: '',
			description: 'The name of the care plan template',
		},
		],
	},

	{
		displayName: 'Help Plan Category ID',
		name: 'updatehelpplancategory_p_help_plan_category_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatehelpplancategory'],
			},
		},
		description: 'The help Plan Category ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_112',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatehelpplancategory'],
			},
		},
		options: [
		{
			displayName: 'Key',
			name: 'updatehelpplancategory_b_key',
			type: 'string',
			default: '',
			description: 'The machine-readable key for the help plan (care plan) category',
		},
		{
			displayName: 'Required',
			name: 'updatehelpplancategory_b_required',
			type: 'boolean',
			default: false,
			description: 'Whether entries in this category are required for a complete help plan (care plan)',
		},
		{
			displayName: 'Subtitle',
			name: 'updatehelpplancategory_b_subtitle',
			type: 'string',
			default: '',
			description: 'The optional subtitle for the help plan (care plan) category',
		},
		{
			displayName: 'Title',
			name: 'updatehelpplancategory_b_title',
			type: 'string',
			default: '',
			description: 'The human-readable title for the help plan (care plan) category',
		},
		],
	},
];
