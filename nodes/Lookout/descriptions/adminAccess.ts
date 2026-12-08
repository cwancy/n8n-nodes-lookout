import type { INodeProperties } from 'n8n-workflow';

const resource = 'adminAccess';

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
				name: 'Archive Community',
				value: 'archivecommunity',
				action: 'Archive community',
			},
			{
				name: 'Create Community',
				value: 'createcommunity',
				action: 'Create community',
			},
			{
				name: 'Create Community Role',
				value: 'createcommunityrole',
				action: 'Create community role',
			},
			{
				name: 'Create Staffer',
				value: 'createstaffer',
				action: 'Create staffer',
			},
			{
				name: 'Delete Community Role',
				value: 'deletecommunityrole',
				action: 'Delete community role',
			},
			{
				name: 'Delete Staffer',
				value: 'deletestaffer',
				action: 'Delete staffer',
			},
			{
				name: 'List All Access Roles',
				value: 'getaccessroles',
				action: 'List all access roles',
			},
			{
				name: 'List All Communities',
				value: 'getcommunities',
				action: 'List all communities',
			},
			{
				name: 'List All Staffers',
				value: 'getstaffers',
				action: 'List all staffers',
			},
			{
				name: 'Retrieve Access Role',
				value: 'getaccessrole',
				action: 'Retrieve access role',
			},
			{
				name: 'Retrieve Community',
				value: 'getcommunity',
				action: 'Retrieve community',
			},
			{
				name: 'Retrieve Community Role',
				value: 'getcommunityrole',
				action: 'Retrieve community role',
			},
			{
				name: 'Retrieve Staffer',
				value: 'getstaffer',
				action: 'Retrieve staffer',
			},
			{
				name: 'Unarchive Community',
				value: 'unarchivecommunity',
				action: 'Unarchive community',
			},
			{
				name: 'Update Community',
				value: 'updatecommunity',
				action: 'Update community',
			},
			{
				name: 'Update Community Role',
				value: 'updatecommunityrole',
				action: 'Update community role',
			},
			{
				name: 'Update Staffer',
				value: 'updatestaffer',
				action: 'Update staffer',
			},
			{
				name: 'Update Staffer Access Role',
				value: 'updatestafferaccessrole',
				action: 'Update staffer access role',
			},
		],
		default: 'archivecommunity',
	},

	{
		displayName: 'Community ID',
		name: 'archivecommunity_p_community_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivecommunity'],
			},
		},
		description: 'The community ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archivecommunity_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivecommunity'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Name',
		name: 'createcommunity_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunity'],
			},
		},
		description: 'Sets the name',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_3',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunity'],
			},
		},
		options: [
		{
			displayName: 'Custom Attributes',
			name: 'createcommunity_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this profile',
		},
		],
	},

	{
		displayName: 'Community ID',
		name: 'createcommunityrole_b_community_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		description: 'Community ID to associate to this community role',
	},

	{
		displayName: 'Staffer ID',
		name: 'createcommunityrole_b_staffer_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		description: 'Staffer ID to associate to this community role',
	},

	{
		displayName: 'Access Level',
		name: 'createcommunityrole_b_access_level',
		type: 'options',
		required: true,
		default: 'full',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		options: [
			{
				name: 'Full',
				value: 'full',
			},
			{
				name: 'Restricted',
				value: 'restricted',
			},
		],
		description: 'Whether the staffer has full or restricted (read-only) access to this community',
	},

	{
		displayName: 'Name',
		name: 'createcommunityrole_b_name',
		type: 'options',
		required: true,
		default: 'care',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		options: [
			{
				name: 'Care',
				value: 'care',
			},
			{
				name: 'Clinical',
				value: 'clinical',
			},
			{
				name: 'Workforce',
				value: 'workforce',
			},
		],
		description: 'The type of role held by this staffer in the community. One of care management (care), workforce or clinical.',
	},

	{
		displayName: 'Title',
		name: 'createcommunityrole_b_title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		description: 'The title of the role held by this staffer in the community. e.g. Care Manager.',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_8',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createcommunityrole'],
			},
		},
		options: [
		{
			displayName: 'Is Public Role',
			name: 'createcommunityrole_b_is_public_role',
			type: 'boolean',
			default: false,
			description: 'Whether this role is publicly visible to the community members and helpers',
		},
		],
	},

	{
		displayName: 'Profile ID',
		name: 'createstaffer_b_profile_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createstaffer'],
			},
		},
		description: 'Profile ID to associate to this staffer',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_12',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createstaffer'],
			},
		},
		options: [
		{
			displayName: 'Bio',
			name: 'createstaffer_b_bio',
			type: 'string',
			default: '',
			description: 'Sets the bio',
		},
		{
			displayName: 'Custom Attributes',
			name: 'createstaffer_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this staffer',
		},
		{
			displayName: 'Telephone',
			name: 'createstaffer_b_telephone',
			type: 'string',
			default: '',
			description: 'Sets the telephone',
		},
		],
	},

	{
		displayName: 'Community Role ID',
		name: 'deletecommunityrole_p_community_role_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletecommunityrole'],
			},
		},
		description: 'The community Role ID to use in the request path',
	},

	{
		displayName: 'Staffer ID',
		name: 'deletestaffer_p_staffer_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletestaffer'],
			},
		},
		description: 'The staffer ID to use in the request path',
	},

	{
		displayName: 'Access Role ID',
		name: 'getaccessrole_p_access_role_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getaccessrole'],
			},
		},
		description: 'The access Role ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getaccessroles_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getaccessroles'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getaccessroles_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getaccessroles'],
				getaccessroles_return_all: [false],
			},
		},
	},

	{
		displayName: 'Community ID',
		name: 'getcommunity_p_community_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcommunity'],
			},
		},
		description: 'The community ID to use in the request path',
	},

	{
		displayName: 'Community Role ID',
		name: 'getcommunityrole_p_community_role_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getcommunityrole'],
			},
		},
		description: 'The community Role ID to use in the request path',
	},

	{
		displayName: 'Staffer ID',
		name: 'getstaffer_p_staffer_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getstaffer'],
			},
		},
		description: 'The staffer ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getstaffers_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getstaffers'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getstaffers_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getstaffers'],
				getstaffers_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_13',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getstaffers'],
			},
		},
		options: [
		{
			displayName: 'Search',
			name: 'getstaffers_q_q',
			type: 'json',
			default: '{}',
			description: 'Filter by Search. Provide a JSON object with the keys email, full_name.',
		},
		],
	},

	{
		displayName: 'Community ID',
		name: 'unarchivecommunity_p_community_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchivecommunity'],
			},
		},
		description: 'The community ID to use in the request path',
	},

	{
		displayName: 'Community ID',
		name: 'updatecommunity_p_community_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecommunity'],
			},
		},
		description: 'The community ID to use in the request path',
	},

	{
		displayName: 'Name',
		name: 'updatecommunity_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecommunity'],
			},
		},
		description: 'Sets the name',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_5',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecommunity'],
			},
		},
		options: [
		{
			displayName: 'Custom Attributes',
			name: 'updatecommunity_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this profile',
		},
		],
	},

	{
		displayName: 'Community Role ID',
		name: 'updatecommunityrole_p_community_role_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecommunityrole'],
			},
		},
		description: 'The community Role ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_10',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatecommunityrole'],
			},
		},
		options: [
		{
			displayName: 'Access Level',
			name: 'updatecommunityrole_b_access_level',
			type: 'options',
			default: 'full',
			options: [
				{
					name: 'Full',
					value: 'full',
				},
				{
					name: 'Restricted',
					value: 'restricted',
				},
			],
			description: 'Whether the staffer has full or restricted (read-only) access to this community',
		},
		{
			displayName: 'Community ID',
			name: 'updatecommunityrole_b_community_id',
			type: 'number',
			default: 0,
			description: 'Community ID to associate to this community role',
		},
		{
			displayName: 'Is Public Role',
			name: 'updatecommunityrole_b_is_public_role',
			type: 'boolean',
			default: false,
			description: 'Whether this role is publicly visible to the community members and helpers',
		},
		{
			displayName: 'Name',
			name: 'updatecommunityrole_b_name',
			type: 'options',
			default: 'care',
			options: [
				{
					name: 'Care',
					value: 'care',
				},
				{
					name: 'Clinical',
					value: 'clinical',
				},
				{
					name: 'Workforce',
					value: 'workforce',
				},
			],
			description: 'The type of role held by this staffer in the community. One of care management (care), workforce or clinical.',
		},
		{
			displayName: 'Staffer ID',
			name: 'updatecommunityrole_b_staffer_id',
			type: 'number',
			default: 0,
			description: 'Staffer ID to associate to this community role',
		},
		{
			displayName: 'Title',
			name: 'updatecommunityrole_b_title',
			type: 'string',
			default: '',
			description: 'The title of the role held by this staffer in the community. e.g. Care Manager.',
		},
		],
	},

	{
		displayName: 'Staffer ID',
		name: 'updatestaffer_p_staffer_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatestaffer'],
			},
		},
		description: 'The staffer ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_16',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatestaffer'],
			},
		},
		options: [
		{
			displayName: 'Bio',
			name: 'updatestaffer_b_bio',
			type: 'string',
			default: '',
			description: 'Sets the bio',
		},
		{
			displayName: 'Custom Attributes',
			name: 'updatestaffer_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this staffer',
		},
		{
			displayName: 'Profile ID',
			name: 'updatestaffer_b_profile_id',
			type: 'number',
			default: 0,
			description: 'Profile ID to associate to this staffer',
		},
		{
			displayName: 'Telephone',
			name: 'updatestaffer_b_telephone',
			type: 'string',
			default: '',
			description: 'Sets the telephone',
		},
		],
	},

	{
		displayName: 'Staffer ID',
		name: 'updatestafferaccessrole_p_staffer_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatestafferaccessrole'],
			},
		},
		description: 'The staffer ID to use in the request path',
	},

	{
		displayName: 'Access Role ID',
		name: 'updatestafferaccessrole_b_access_role_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatestafferaccessrole'],
			},
		},
		description: 'Sets the access Role ID',
	},
];
