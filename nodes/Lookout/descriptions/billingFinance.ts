import type { INodeProperties } from 'n8n-workflow';

const resource = 'billingFinance';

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
				name: 'Accept A Purchase Order Line Change Request',
				value: 'acceptpurchaseorderlinechangerequest',
				action: 'Accept a purchase order line change request',
			},
			{
				name: 'Add Or Update A Purchase Order Line Tracking Link',
				value: 'addpurchaseorderlinetrackinglink',
				action: 'Add or update a purchase order line tracking link',
			},
			{
				name: 'Archive Client Transport Rate',
				value: 'archiveclienttransportrate',
				action: 'Archive client transport rate',
			},
			{
				name: 'Archive Membership Plan',
				value: 'archivemembershipplan',
				action: 'Archive membership plan',
			},
			{
				name: 'Archive Provider Travel Rate',
				value: 'archiveprovidertravelrate',
				action: 'Archive provider travel rate',
			},
			{
				name: 'Archive Visit Rate',
				value: 'archiverate',
				action: 'Archive visit rate',
			},
			{
				name: 'Cancel A Purchase Order Line',
				value: 'cancelpurchaseorderline',
				action: 'Cancel a purchase order line',
			},
			{
				name: 'Complete A Purchase Order Line',
				value: 'completepurchaseorderline',
				action: 'Complete a purchase order line',
			},
			{
				name: 'Create A Purchase Order Line\'s Must Do',
				value: 'createpurchaseorderlinemustdo',
				action: 'Create a purchase order lines must do',
			},
			{
				name: 'Create A Smart Rate',
				value: 'createsmartrates',
				action: 'Create a smart rate',
			},
			{
				name: 'Create Budget',
				value: 'createbudget',
				action: 'Create budget',
			},
			{
				name: 'Create Budget Expense',
				value: 'createbudgetexpense',
				action: 'Create budget expense',
			},
			{
				name: 'Create Budget Income',
				value: 'createbudgetincome',
				action: 'Create budget income',
			},
			{
				name: 'Create Budget Service Plan',
				value: 'createbudgetserviceplan',
				action: 'Create budget service plan',
			},
			{
				name: 'Create Client Transport Rate',
				value: 'createclienttransportrate',
				action: 'Create client transport rate',
			},
			{
				name: 'Create Invoice',
				value: 'createinvoice',
				action: 'Create invoice',
			},
			{
				name: 'Create Invoice Line',
				value: 'createinvoiceline',
				action: 'Create invoice line',
			},
			{
				name: 'Create Membership Plan',
				value: 'createmembershipplan',
				action: 'Create membership plan',
			},
			{
				name: 'Create Provider Travel Rate',
				value: 'createprovidertravelrate',
				action: 'Create provider travel rate',
			},
			{
				name: 'Create Purchase Order',
				value: 'createpurchaseorder',
				action: 'Create purchase order',
			},
			{
				name: 'Create Purchase Order Line',
				value: 'createpurchaseorderline',
				action: 'Create purchase order line',
			},
			{
				name: 'Create Supplier Invoice For Purchase Order',
				value: 'createpurchaseordersupplierinvoice',
				action: 'Create supplier invoice for purchase order',
			},
			{
				name: 'Create Visit Rate',
				value: 'createrate',
				action: 'Create visit rate',
			},
			{
				name: 'Delete A Must Do From A Purchase Order Line',
				value: 'deletepurchaseorderlinemustdo',
				action: 'Delete a must do from a purchase order line',
			},
			{
				name: 'Delete Budget',
				value: 'deletebudget',
				action: 'Delete budget',
			},
			{
				name: 'Delete Budget Expense',
				value: 'deletebudgetexpense',
				action: 'Delete budget expense',
			},
			{
				name: 'Delete Budget Income',
				value: 'deletebudgetincome',
				action: 'Delete budget income',
			},
			{
				name: 'Delete Budget Service Plan',
				value: 'deletebudgetserviceplan',
				action: 'Delete budget service plan',
			},
			{
				name: 'Delete Invoice',
				value: 'deleteinvoice',
				action: 'Delete invoice',
			},
			{
				name: 'Delete Invoice Line',
				value: 'deleteinvoiceline',
				action: 'Delete invoice line',
			},
			{
				name: 'Delete Purchase Order',
				value: 'deletepurchaseorder',
				action: 'Delete purchase order',
			},
			{
				name: 'Delete Purchase Order Line',
				value: 'deletepurchaseorderline',
				action: 'Delete purchase order line',
			},
			{
				name: 'Delete Smart Rate',
				value: 'deletesmartrates',
				action: 'Delete smart rate',
			},
			{
				name: 'List All Billing Runs',
				value: 'getbillingruns',
				action: 'List all billing runs',
			},
			{
				name: 'List All Budgets',
				value: 'getbudgets',
				action: 'List all budgets',
			},
			{
				name: 'List All Change Requests For A Purchase Order Line',
				value: 'getpurchaseorderlinechangerequests',
				action: 'List all change requests for a purchase order line',
			},
			{
				name: 'List All Invoices',
				value: 'getinvoices',
				action: 'List all invoices',
			},
			{
				name: 'List All Membership Plans',
				value: 'getmembershipplans',
				action: 'List all membership plans',
			},
			{
				name: 'List All Purchase Orders',
				value: 'getpurchaseorders',
				action: 'List all purchase orders',
			},
			{
				name: 'List All Smart Rates',
				value: 'getsmartrates',
				action: 'List all smart rates',
			},
			{
				name: 'List All Supplier Invoices For Purchase Order',
				value: 'getpurchaseordersupplierinvoices',
				action: 'List all supplier invoices for purchase order',
			},
			{
				name: 'List All Taxes',
				value: 'gettaxes',
				action: 'List all taxes',
			},
			{
				name: 'List All Visit Rates',
				value: 'getrates',
				action: 'List all visit rates',
			},
			{
				name: 'List Client Transport Rates',
				value: 'getclienttransportrates',
				action: 'List client transport rates',
			},
			{
				name: 'List Provider Travel Rates',
				value: 'getprovidertravelrates',
				action: 'List provider travel rates',
			},
			{
				name: 'List Purchase Order Lines',
				value: 'listpurchaseorderlines',
				action: 'List purchase order lines',
			},
			{
				name: 'List The Messages On A Purchase Order',
				value: 'getpurchaseordermessages',
				action: 'List the messages on a purchase order',
			},
			{
				name: 'Publish An Invoice',
				value: 'publishinvoice',
				action: 'Publish an invoice',
			},
			{
				name: 'Reconcile Supplier Invoice For Purchase Order',
				value: 'reconcilepurchaseordersupplierinvoice',
				action: 'Reconcile supplier invoice for purchase order',
			},
			{
				name: 'Reject A Purchase Order Line Change Request',
				value: 'rejectpurchaseorderlinechangerequest',
				action: 'Reject a purchase order line change request',
			},
			{
				name: 'Remove A Purchase Order Line Tracking Link',
				value: 'removepurchaseorderlinetrackinglink',
				action: 'Remove a purchase order line tracking link',
			},
			{
				name: 'Retrieve A Billing Run',
				value: 'getbillingrun',
				action: 'Retrieve a billing run',
			},
			{
				name: 'Retrieve A Purchase Order Line Change Request',
				value: 'getpurchaseorderlinechangerequest',
				action: 'Retrieve a purchase order line change request',
			},
			{
				name: 'Retrieve An Invoice',
				value: 'getinvoice',
				action: 'Retrieve an invoice',
			},
			{
				name: 'Retrieve Budget',
				value: 'getbudget',
				action: 'Retrieve budget',
			},
			{
				name: 'Retrieve Budget Expense',
				value: 'getbudgetexpense',
				action: 'Retrieve budget expense',
			},
			{
				name: 'Retrieve Budget Income',
				value: 'getbudgetincome',
				action: 'Retrieve budget income',
			},
			{
				name: 'Retrieve Budget Service Plan',
				value: 'getbudgetserviceplan',
				action: 'Retrieve budget service plan',
			},
			{
				name: 'Retrieve Client Transport Rate',
				value: 'getclienttransportrate',
				action: 'Retrieve client transport rate',
			},
			{
				name: 'Retrieve Membership Plan',
				value: 'getmembershipplan',
				action: 'Retrieve membership plan',
			},
			{
				name: 'Retrieve Provider Travel Rate',
				value: 'getprovidertravelrate',
				action: 'Retrieve provider travel rate',
			},
			{
				name: 'Retrieve Purchase Order',
				value: 'getpurchaseorder',
				action: 'Retrieve purchase order',
			},
			{
				name: 'Retrieve Purchase Order Line',
				value: 'getpurchaseorderline',
				action: 'Retrieve purchase order line',
			},
			{
				name: 'Retrieve Purchase Order PDF',
				value: 'getpurchaseorderpdf',
				action: 'Retrieve purchase order PDF',
			},
			{
				name: 'Retrieve Supplier Invoice For Purchase Order',
				value: 'getpurchaseordersupplierinvoice',
				action: 'Retrieve supplier invoice for purchase order',
			},
			{
				name: 'Retrieve Visit Rate',
				value: 'getrate',
				action: 'Retrieve visit rate',
			},
			{
				name: 'Revoke A Purchase Order Line Checkout Link',
				value: 'revokepurchaseorderlinelink',
				action: 'Revoke a purchase order line checkout link',
			},
			{
				name: 'Show Statement Preferences',
				value: 'getbillingrecipientstatementpreferences',
				action: 'Show statement preferences',
			},
			{
				name: 'Unarchive Client Transport Rate',
				value: 'unarchiveclienttransportrate',
				action: 'Unarchive client transport rate',
			},
			{
				name: 'Unarchive Membership Plan',
				value: 'unarchivemembershipplan',
				action: 'Unarchive membership plan',
			},
			{
				name: 'Unarchive Provider Travel Rate',
				value: 'unarchiveprovidertravelrate',
				action: 'Unarchive provider travel rate',
			},
			{
				name: 'Unarchive Visit Rate',
				value: 'unarchiverate',
				action: 'Unarchive visit rate',
			},
			{
				name: 'Update An Invoice',
				value: 'updateinvoice',
				action: 'Update an invoice',
			},
			{
				name: 'Update Budget',
				value: 'updatebudget',
				action: 'Update budget',
			},
			{
				name: 'Update Budget Expense',
				value: 'updatebudgetexpense',
				action: 'Update budget expense',
			},
			{
				name: 'Update Budget Income',
				value: 'updatebudgetincome',
				action: 'Update budget income',
			},
			{
				name: 'Update Budget Service Plan',
				value: 'updatebudgetserviceplan',
				action: 'Update budget service plan',
			},
			{
				name: 'Update Client Transport Rate',
				value: 'updateclienttransportrate',
				action: 'Update client transport rate',
			},
			{
				name: 'Update Invoice Line',
				value: 'updateinvoiceline',
				action: 'Update invoice line',
			},
			{
				name: 'Update Membership Plan',
				value: 'updatemembershipplan',
				action: 'Update membership plan',
			},
			{
				name: 'Update Provider Travel Rate',
				value: 'updateprovidertravelrate',
				action: 'Update provider travel rate',
			},
			{
				name: 'Update Purchase Order',
				value: 'updatepurchaseorder',
				action: 'Update purchase order',
			},
			{
				name: 'Update Purchase Order Line',
				value: 'updatepurchaseorderline',
				action: 'Update purchase order line',
			},
			{
				name: 'Update Statement Preferences',
				value: 'updatebillingrecipientstatementpreferences',
				action: 'Update statement preferences',
			},
			{
				name: 'Update Visit Rate',
				value: 'updaterate',
				action: 'Update visit rate',
			},
		],
		default: 'acceptpurchaseorderlinechangerequest',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'acceptpurchaseorderlinechangerequest_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['acceptpurchaseorderlinechangerequest'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'acceptpurchaseorderlinechangerequest_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['acceptpurchaseorderlinechangerequest'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Change Request ID',
		name: 'acceptpurchaseorderlinechangerequest_p_change_request_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['acceptpurchaseorderlinechangerequest'],
			},
		},
		description: 'The change Request ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'addpurchaseorderlinetrackinglink_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['addpurchaseorderlinetrackinglink'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'addpurchaseorderlinetrackinglink_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['addpurchaseorderlinetrackinglink'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Tracking Link',
		name: 'addpurchaseorderlinetrackinglink_b_tracking_link',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['addpurchaseorderlinetrackinglink'],
			},
		},
		description: 'The tracking link URL for the purchase order line',
	},

	{
		displayName: 'Client Transport Rate ID',
		name: 'archiveclienttransportrate_p_client_transport_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiveclienttransportrate'],
			},
		},
		description: 'The client Transport Rate ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archiveclienttransportrate_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiveclienttransportrate'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Membership Plan ID',
		name: 'archivemembershipplan_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivemembershipplan'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archivemembershipplan_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archivemembershipplan'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Provider Travel Rate ID',
		name: 'archiveprovidertravelrate_p_provider_travel_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiveprovidertravelrate'],
			},
		},
		description: 'The provider Travel Rate ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archiveprovidertravelrate_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiveprovidertravelrate'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Rate ID',
		name: 'archiverate_p_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiverate'],
			},
		},
		description: 'The rate ID to use in the request path',
	},

	{
		displayName: 'Archived At',
		name: 'archiverate_b_archived_at',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['archiverate'],
			},
		},
		description: 'Timestamp in ISO-8601 format',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'cancelpurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['cancelpurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'cancelpurchaseorderline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['cancelpurchaseorderline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Note',
		name: 'cancelpurchaseorderline_b_note',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['cancelpurchaseorderline'],
			},
		},
		description: 'A note regarding the cancellation',
	},

	{
		displayName: 'Cancelation Reason ID',
		name: 'cancelpurchaseorderline_b_cancelation_reason_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['cancelpurchaseorderline'],
			},
		},
		description: 'The ID of the cancellation reason',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'completepurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['completepurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'completepurchaseorderline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['completepurchaseorderline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Delivered At',
		name: 'completepurchaseorderline_b_delivered_at',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['completepurchaseorderline'],
			},
		},
		description: 'The service delivery completion date/time for the purchase order line',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_90',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['completepurchaseorderline'],
			},
		},
		options: [
		{
			displayName: 'Check Out Note',
			name: 'completepurchaseorderline_b_check_out_note',
			type: 'string',
			default: '',
			description: 'A note regarding the completion of the purchase order line',
		},
		{
			displayName: 'Checked In At',
			name: 'completepurchaseorderline_b_checked_in_at',
			type: 'string',
			default: '',
			description: 'The check-in date/time for the purchase order line service delivery',
		},
		],
	},

	{
		displayName: 'Funding Scheme Type',
		name: 'createbudget_b_funding_scheme_type',
		type: 'options',
		required: true,
		default: 'custom',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudget'],
			},
		},
		options: [
			{
				name: 'Custom',
				value: 'custom',
			},
			{
				name: 'Hcp',
				value: 'hcp',
			},
			{
				name: 'NDIS',
				value: 'ndis',
			},
			{
				name: 'Private Funding',
				value: 'private_funding',
			},
			{
				name: 'Sah',
				value: 'sah',
			},
		],
		description: '(Optional) If not provided, it defaults to support at home',
	},

	{
		displayName: 'Start Date',
		name: 'createbudget_b_start_date',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudget'],
			},
		},
		description: 'The date the budget will start on. Format: YYYY-MM-DD.',
	},

	{
		displayName: 'End Date',
		name: 'createbudget_b_end_date',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudget'],
			},
		},
		description: 'The date the budget will end on. Format: YYYY-MM-DD.',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_35',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudget'],
			},
		},
		options: [
		{
			displayName: 'Client ID',
			name: 'createbudget_b_client_id',
			type: 'number',
			default: 0,
			description: 'Client ID to associcate with the budget',
		},
		{
			displayName: 'Client Name',
			name: 'createbudget_b_client_name',
			type: 'string',
			default: '',
			description: 'The name of the member',
		},
		{
			displayName: 'Description',
			name: 'createbudget_b_description',
			type: 'string',
			default: '',
			description: 'Description for the budget',
		},
		{
			displayName: 'Everyday Living Contribution Percentage',
			name: 'createbudget_b_everyday_living_contribution_percentage',
			type: 'number',
			default: 0,
			description: 'The everday living contribution rate amount the member will pay',
		},
		{
			displayName: 'Funding Scheme Classification',
			name: 'createbudget_b_funding_scheme_classification',
			type: 'json',
			default: '{}',
			description: 'The classification that is associated with funding scheme type',
		},
		{
			displayName: 'Independence Contribution Percentage',
			name: 'createbudget_b_independence_contribution_percentage',
			type: 'number',
			default: 0,
			description: 'The independence contribution rate amount the member will pay',
		},
		{
			displayName: 'Interim',
			name: 'createbudget_b_interim',
			type: 'boolean',
			default: false,
			description: 'Whether the budget is for an interim funded member. Only applies to ongoing Support at Home budgets.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'createbudgetexpense_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetexpense'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Description',
		name: 'createbudgetexpense_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetexpense'],
			},
		},
		description: 'Description for the budget income/expense',
	},

	{
		displayName: 'Amount',
		name: 'createbudgetexpense_b_amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetexpense'],
			},
		},
		description: 'The amount of the budget income/expense',
	},

	{
		displayName: 'Interval',
		name: 'createbudgetexpense_b_interval',
		type: 'options',
		required: true,
		default: 'daily',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetexpense'],
			},
		},
		options: [
			{
				name: 'Daily',
				value: 'daily',
			},
			{
				name: 'Fortnightly',
				value: 'fortnightly',
			},
			{
				name: 'Implicit',
				value: 'implicit',
			},
			{
				name: 'Monthly',
				value: 'monthly',
			},
			{
				name: 'No',
				value: 'no',
			},
			{
				name: 'Once',
				value: 'once',
			},
			{
				name: 'Quarterly',
				value: 'quarterly',
			},
			{
				name: 'Weekly',
				value: 'weekly',
			},
		],
		description: 'The frequency of the budget income/expense',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_22',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetexpense'],
			},
		},
		options: [
		{
			displayName: 'Key',
			name: 'createbudgetexpense_b_key',
			type: 'string',
			default: '',
			description: 'Key for the budget income/expense. Used to denote particular income/expense contexts within funding schemes.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'createbudgetincome_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetincome'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Description',
		name: 'createbudgetincome_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetincome'],
			},
		},
		description: 'Description for the budget income/expense',
	},

	{
		displayName: 'Amount',
		name: 'createbudgetincome_b_amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetincome'],
			},
		},
		description: 'The amount of the budget income/expense',
	},

	{
		displayName: 'Interval',
		name: 'createbudgetincome_b_interval',
		type: 'options',
		required: true,
		default: 'daily',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetincome'],
			},
		},
		options: [
			{
				name: 'Daily',
				value: 'daily',
			},
			{
				name: 'Fortnightly',
				value: 'fortnightly',
			},
			{
				name: 'Implicit',
				value: 'implicit',
			},
			{
				name: 'Monthly',
				value: 'monthly',
			},
			{
				name: 'No',
				value: 'no',
			},
			{
				name: 'Once',
				value: 'once',
			},
			{
				name: 'Quarterly',
				value: 'quarterly',
			},
			{
				name: 'Weekly',
				value: 'weekly',
			},
		],
		description: 'The frequency of the budget income/expense',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_26',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetincome'],
			},
		},
		options: [
		{
			displayName: 'Key',
			name: 'createbudgetincome_b_key',
			type: 'string',
			default: '',
			description: 'Key for the budget income/expense. Used to denote particular income/expense contexts within funding schemes.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'createbudgetserviceplan_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetserviceplan'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'External ID',
		name: 'createbudgetserviceplan_b_external_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetserviceplan'],
			},
		},
		description: 'The external identifier used for the allocation of these services. For support at home this would be the service code (e.g. SERV-0001).',
	},

	{
		displayName: 'Provisional Price',
		name: 'createbudgetserviceplan_b_provisional_price',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetserviceplan'],
			},
		},
		description: 'An estimated cost for this service or item',
	},

	{
		displayName: 'Start Date',
		name: 'createbudgetserviceplan_b_start_date',
		type: 'dateTime',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetserviceplan'],
			},
		},
		description: 'The date the service plan will start on. Format: YYYY-MM-DD.',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_30',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createbudgetserviceplan'],
			},
		},
		options: [
		{
			displayName: 'Client Transport Distance',
			name: 'createbudgetserviceplan_b_client_transport_distance',
			type: 'string',
			default: '',
			description: 'The distance (in kilometres) applied to the client transport rate per recurrence',
		},
		{
			displayName: 'Client Transport Rate ID',
			name: 'createbudgetserviceplan_b_client_transport_rate_id',
			type: 'number',
			default: 0,
			description: 'Client transport rate ID associated with this service plan',
		},
		{
			displayName: 'Delivery Window Type',
			name: 'createbudgetserviceplan_b_delivery_window_type',
			type: 'options',
			default: 'am',
			options: [
				{
					name: 'Am',
					value: 'am',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Pm',
					value: 'pm',
				},
			],
			description: 'The delivery window type of the service or item to be delivered. A custom type requires the start time and end time.',
		},
		{
			displayName: 'Description',
			name: 'createbudgetserviceplan_b_description',
			type: 'string',
			default: '',
			description: 'Description of the service plan',
		},
		{
			displayName: 'Duration',
			name: 'createbudgetserviceplan_b_duration',
			type: 'string',
			default: '',
			description: 'The duration (in minutes) of the service being provided. Hourly rates will be multiplied by the duration.',
		},
		{
			displayName: 'End Date',
			name: 'createbudgetserviceplan_b_end_date',
			type: 'dateTime',
			default: '',
			description: 'The date the service plan will end on. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'End Time',
			name: 'createbudgetserviceplan_b_end_time',
			type: 'string',
			default: '',
			description: 'The end time of the delivery window for the service or item. Format: HH:MM in 24hr format.',
		},
		{
			displayName: 'Interval',
			name: 'createbudgetserviceplan_b_interval',
			type: 'options',
			default: 'monthly',
			options: [
				{
					name: 'Monthly',
					value: 'monthly',
				},
				{
					name: 'Weekly',
					value: 'weekly',
				},
			],
			description: 'The interval at which the service recurs (e.g. weekly, monthly)',
		},
		{
			displayName: 'Interval End Date',
			name: 'createbudgetserviceplan_b_interval_end_date',
			type: 'string',
			default: '',
			description: 'The end date of the recurrence. Leave empty for an ongoing service with no end date. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'Interval End Type',
			name: 'createbudgetserviceplan_b_interval_end_type',
			type: 'options',
			default: 'none',
			options: [
				{
					name: 'None',
					value: 'none',
				},
				{
					name: 'Specific Date',
					value: 'specific_date',
				},
			],
			description: 'The end date of the service when applicable (e.g. specific_date)',
		},
		{
			displayName: 'Interval Frequency',
			name: 'createbudgetserviceplan_b_interval_frequency',
			type: 'number',
			default: 0,
			description: 'How often the service repeats. For weekly recurrences, 1 means every week, 2 means every 2 weeks, and so on.',
		},
		{
			displayName: 'Product ID',
			name: 'createbudgetserviceplan_b_product_id',
			type: 'number',
			default: 0,
			description: 'The ID of the product used to calculate the cost of the service or item',
		},
		{
			displayName: 'Provider Travel Distance',
			name: 'createbudgetserviceplan_b_provider_travel_distance',
			type: 'number',
			default: 0,
			description: 'The distance applied to the provier travel distance rate in km per recurrence',
		},
		{
			displayName: 'Provider Travel Distance Rate ID',
			name: 'createbudgetserviceplan_b_provider_travel_distance_rate_id',
			type: 'number',
			default: 0,
			description: 'The provider travel distance rate ID associcated with this service plan',
		},
		{
			displayName: 'Provider Travel Minutes',
			name: 'createbudgetserviceplan_b_provider_travel_minutes',
			type: 'string',
			default: '',
			description: 'The time applied to the provider travel time rate in minutes per recurrence (e.g. 30 for 30 minutes)',
		},
		{
			displayName: 'Provider Travel Time Rate ID',
			name: 'createbudgetserviceplan_b_provider_travel_time_rate_id',
			type: 'number',
			default: 0,
			description: 'The provider travel time rate ID associcated with this service plan',
		},
		{
			displayName: 'Service IDs',
			name: 'createbudgetserviceplan_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'The service ID(s) this service plan is allocated to (e.g. [1])',
		},
		{
			displayName: 'Start Time',
			name: 'createbudgetserviceplan_b_start_time',
			type: 'string',
			default: '',
			description: 'The start time of the delivery window for the service or item. Format: HH:MM in 24hr format.',
		},
		{
			displayName: 'Timeframe',
			name: 'createbudgetserviceplan_b_timeframe',
			type: 'options',
			default: 'no',
			options: [
				{
					name: 'No',
					value: 'no',
				},
				{
					name: 'Specific',
					value: 'specific',
				},
			],
			description: 'To indicate whether the service plan has a specific timeframe or not',
		},
		{
			displayName: 'Weekdays',
			name: 'createbudgetserviceplan_b_weekdays',
			type: 'options',
			default: 'fri',
			options: [
				{
					name: 'Fri',
					value: 'fri',
				},
				{
					name: 'Mon',
					value: 'mon',
				},
				{
					name: 'Sat',
					value: 'sat',
				},
				{
					name: 'Sun',
					value: 'sun',
				},
				{
					name: 'Thu',
					value: 'thu',
				},
				{
					name: 'Tue',
					value: 'tue',
				},
				{
					name: 'Wed',
					value: 'wed',
				},
			],
			description: 'The days of the week this recurrence applies to if interval is weekly',
		},
		],
	},

	{
		displayName: 'Name',
		name: 'createclienttransportrate_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The name of the client transport rate',
	},

	{
		displayName: 'Description',
		name: 'createclienttransportrate_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The description for the client transport rate',
	},

	{
		displayName: 'Suggested Price Cents',
		name: 'createclienttransportrate_b_suggested_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for the client transport rate.',
	},

	{
		displayName: 'Company Percentage',
		name: 'createclienttransportrate_b_company_percentage',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The percentage of the rate that will go towards your company fee',
	},

	{
		displayName: 'Unregistered Tax ID',
		name: 'createclienttransportrate_b_unregistered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
	},

	{
		displayName: 'Registered Tax ID',
		name: 'createclienttransportrate_b_registered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_40',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createclienttransportrate'],
			},
		},
		options: [
		{
			displayName: 'External ID',
			name: 'createclienttransportrate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'createclienttransportrate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this client transport rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'createclienttransportrate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this client transport rate (taxed)',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'createclienttransportrate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this client transport rate\'s price in cents',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'createclienttransportrate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this client transport rate\'s price in cents',
		},
		],
	},

	{
		displayName: 'Issuer',
		name: 'createinvoice_b_issuer',
		type: 'json',
		required: true,
		default: '{}',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoice'],
			},
		},
		description: 'Sets the issuer',
	},

	{
		displayName: 'Recipient',
		name: 'createinvoice_b_recipient',
		type: 'json',
		required: true,
		default: '{}',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoice'],
			},
		},
		description: 'Sets the recipient',
	},

	{
		displayName: 'Type',
		name: 'createinvoice_b_type',
		type: 'options',
		required: true,
		default: 'credit_note',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoice'],
			},
		},
		options: [
			{
				name: 'Credit Note',
				value: 'credit_note',
			},
			{
				name: 'Invoice',
				value: 'invoice',
			},
		],
		description: 'Invoices or credit notes',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_45',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoice'],
			},
		},
		options: [
		{
			displayName: 'Chsp Outlet ID',
			name: 'createinvoice_b_chsp_outlet_id',
			type: 'number',
			default: 0,
			description: 'CHSP outlet ID (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Beverage Count',
			name: 'createinvoice_b_chsp_service_beverage_count',
			type: 'number',
			default: 0,
			description: 'Number of beverages served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Dessert Count',
			name: 'createinvoice_b_chsp_service_dessert_count',
			type: 'number',
			default: 0,
			description: 'Number of desserts served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Engagement Time Minutes',
			name: 'createinvoice_b_chsp_service_engagement_time_minutes',
			type: 'number',
			default: 0,
			description: 'Minutes the client was engaged during the session',
		},
		{
			displayName: 'Chsp Service Extra Item Codes',
			name: 'createinvoice_b_chsp_service_extra_item_codes',
			type: 'json',
			default: '[]',
			description: 'CHSP service extra item codes for Home Modifications (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Items Texture Modified',
			name: 'createinvoice_b_chsp_service_items_texture_modified',
			type: 'boolean',
			default: false,
			description: 'Whether any item served was texture modified. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Light Meal Count',
			name: 'createinvoice_b_chsp_service_light_meal_count',
			type: 'number',
			default: 0,
			description: 'Number of light meals served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Location',
			name: 'createinvoice_b_chsp_service_location',
			type: 'options',
			default: 'community',
			options: [
				{
					name: 'Community',
					value: 'community',
				},
				{
					name: 'Home',
					value: 'home',
				},
				{
					name: 'Omitted',
					value: 'omitted',
				},
			],
			description: 'Where the service was delivered, or omitted where DEX will not accept one for the activity and service type',
		},
		{
			displayName: 'Chsp Service Main Meal Count',
			name: 'createinvoice_b_chsp_service_main_meal_count',
			type: 'number',
			default: 0,
			description: 'Number of main meals served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Meal Cooked Offsite',
			name: 'createinvoice_b_chsp_service_meal_cooked_offsite',
			type: 'boolean',
			default: false,
			description: 'Whether the meal was cooked away from where it was served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Meal Provided',
			name: 'createinvoice_b_chsp_service_meal_provided',
			type: 'boolean',
			default: false,
			description: 'Whether a meal was provided during the session',
		},
		{
			displayName: 'Chsp Service Overnight Support Included',
			name: 'createinvoice_b_chsp_service_overnight_support_included',
			type: 'boolean',
			default: false,
			description: 'Whether the session included overnight support',
		},
		{
			displayName: 'Chsp Service Quantity',
			name: 'createinvoice_b_chsp_service_quantity',
			type: 'number',
			default: 0,
			description: 'CHSP service reportable quantity (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Snack Count',
			name: 'createinvoice_b_chsp_service_snack_count',
			type: 'number',
			default: 0,
			description: 'Number of snacks served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Subcontractor Delivered',
			name: 'createinvoice_b_chsp_service_subcontractor_delivered',
			type: 'boolean',
			default: false,
			description: 'Whether a subcontractor delivered the session',
		},
		{
			displayName: 'Chsp Service Total Cost Cents',
			name: 'createinvoice_b_chsp_service_total_cost_cents',
			type: 'number',
			default: 0,
			description: 'CHSP service reportable total cost in cents (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Trip Distance Kms',
			name: 'createinvoice_b_chsp_service_trip_distance_kms',
			type: 'number',
			default: 0,
			description: 'Whole kilometres travelled, for a transport service',
		},
		{
			displayName: 'Chsp Service Trip Time Minutes',
			name: 'createinvoice_b_chsp_service_trip_time_minutes',
			type: 'number',
			default: 0,
			description: 'Minutes spent travelling, for a transport service',
		},
		{
			displayName: 'Chsp Service Type Government ID',
			name: 'createinvoice_b_chsp_service_type_government_id',
			type: 'number',
			default: 0,
			description: 'CHSP service type government ID (CHSP funded clients only). See https://support.thelookoutway.com/en/articles/6393484-commonwealth-home-support-programme-chsp-service-type-ID-table.',
		},
		{
			displayName: 'Chsp Service Volunteer Delivered',
			name: 'createinvoice_b_chsp_service_volunteer_delivered',
			type: 'boolean',
			default: false,
			description: 'Whether a volunteer delivered the session',
		},
		{
			displayName: 'External ID',
			name: 'createinvoice_b_external_id',
			type: 'string',
			default: '',
			description: 'Free form text',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'createinvoice_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'Type of the client\'s funding scheme to bill the invoice under. Required when the client has several funding schemes; it can be left out when the client has one, and must match that scheme if given. Custom funding schemes can\'t be chosen by type. Only read when the invoice is created or moved to another client.',
		},
		{
			displayName: 'Issued On',
			name: 'createinvoice_b_issued_on',
			type: 'dateTime',
			default: '',
			description: 'Set the date of when the invoice is issued. It must be after the last closed billing run end date.',
		},
		{
			displayName: 'Lines',
			name: 'createinvoice_b_lines',
			type: 'json',
			default: '[]',
			description: 'Sets the lines',
		},
		{
			displayName: 'Service Delivered At',
			name: 'createinvoice_b_service_delivered_at',
			type: 'dateTime',
			default: '',
			description: 'Timestamp must be in ISO-8601 format',
		},
		],
	},

	{
		displayName: 'Invoice ID',
		name: 'createinvoiceline_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Label',
		name: 'createinvoiceline_b_label',
		type: 'options',
		required: true,
		default: 'amount_waived',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		options: [
			{
				name: 'Amount Waived',
				value: 'amount_waived',
			},
			{
				name: 'Basic Daily Fee',
				value: 'basic_daily_fee',
			},
			{
				name: 'Brokerage Service',
				value: 'brokerage_service',
			},
			{
				name: 'Cab Charge',
				value: 'cab_charge',
			},
			{
				name: 'Care Management Fee',
				value: 'care_management_fee',
			},
			{
				name: 'Client Contribution',
				value: 'client_contribution',
			},
			{
				name: 'Client Reimbursement',
				value: 'client_reimbursement',
			},
			{
				name: 'Client Transport Fee',
				value: 'client_transport_fee',
			},
			{
				name: 'Client Transport Platform Fee',
				value: 'client_transport_platform_fee',
			},
			{
				name: 'Group Visit Fee',
				value: 'group_visit_fee',
			},
			{
				name: 'Hcp Claim Settlement',
				value: 'hcp_claim_settlement',
			},
			{
				name: 'Income Tested Fee',
				value: 'income_tested_fee',
			},
			{
				name: 'Manual Adjustment',
				value: 'manual_adjustment',
			},
			{
				name: 'Nursing Fee',
				value: 'nursing_fee',
			},
			{
				name: 'Other',
				value: 'other',
			},
			{
				name: 'Overspend Contribution',
				value: 'overspend_contribution',
			},
			{
				name: 'Package Management Fee',
				value: 'package_management_fee',
			},
			{
				name: 'Payment',
				value: 'payment',
			},
			{
				name: 'Platform Fee',
				value: 'platform_fee',
			},
			{
				name: 'Provider Travel Distance Fee',
				value: 'provider_travel_distance_fee',
			},
			{
				name: 'Provider Travel Distance Platform Fee',
				value: 'provider_travel_distance_platform_fee',
			},
			{
				name: 'Provider Travel Time Fee',
				value: 'provider_travel_time_fee',
			},
			{
				name: 'Provider Travel Time Platform Fee',
				value: 'provider_travel_time_platform_fee',
			},
			{
				name: 'Sah Claim Adjustment',
				value: 'sah_claim_adjustment',
			},
			{
				name: 'Sah Opening Balance Transfer',
				value: 'sah_opening_balance_transfer',
			},
			{
				name: 'Sah Other Provider Usage Transfer',
				value: 'sah_other_provider_usage_transfer',
			},
			{
				name: 'Sah Prior To Sah Commenced Transfer',
				value: 'sah_prior_to_sah_commenced_transfer',
			},
			{
				name: 'Third Party Invoice',
				value: 'third_party_invoice',
			},
			{
				name: 'Time Tracking Fee',
				value: 'time_tracking_fee',
			},
			{
				name: 'Visit Fee',
				value: 'visit_fee',
			},
		],
		description: 'Sets the label',
	},

	{
		displayName: 'Description',
		name: 'createinvoiceline_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		description: 'This field flows to the statements once they\'re generated',
	},

	{
		displayName: 'Unit Type',
		name: 'createinvoiceline_b_unit_type',
		type: 'options',
		required: true,
		default: 'cost',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		options: [
			{
				name: 'Cost',
				value: 'cost',
			},
			{
				name: 'Hours',
				value: 'hours',
			},
			{
				name: 'Item',
				value: 'item',
			},
		],
		description: 'Sets the unit Type',
	},

	{
		displayName: 'Quantity',
		name: 'createinvoiceline_b_quantity',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		description: 'This can be an integer or decimal. Examples: 1, 1.5.',
	},

	{
		displayName: 'Tax ID',
		name: 'createinvoiceline_b_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		description: 'Sets the tax ID',
	},

	{
		displayName: 'Price Cents',
		name: 'createinvoiceline_b_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		description: 'Sets the price Cents',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_50',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createinvoiceline'],
			},
		},
		options: [
		{
			displayName: 'Account Code',
			name: 'createinvoiceline_b_account_code',
			type: 'string',
			default: '',
			description: 'Sets the account Code',
		},
		{
			displayName: 'Client Contribution Amount Cents',
			name: 'createinvoiceline_b_client_contribution_amount_cents',
			type: 'number',
			default: 0,
			description: 'Client contribution amount in cents for SAH services',
		},
		{
			displayName: 'Excluded From Claiming',
			name: 'createinvoiceline_b_excluded_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude this invoice line from all claims. Currently using the field is only supported in Support at Home claims.',
		},
		{
			displayName: 'Extended Description',
			name: 'createinvoiceline_b_extended_description',
			type: 'string',
			default: '',
			description: 'Extended description is only used internally in Lookout',
		},
		{
			displayName: 'External ID',
			name: 'createinvoiceline_b_external_id',
			type: 'string',
			default: '',
			description: 'Deprecated for support at home: Use sah_claiming_code instead. For support at home invoices, set to the fully-qualified claiming code. Non-support at home invoices can use this field as an external identifier.',
		},
		{
			displayName: 'Item Code',
			name: 'createinvoiceline_b_item_code',
			type: 'string',
			default: '',
			description: 'Sets the item Code',
		},
		{
			displayName: 'Paid Externally',
			name: 'createinvoiceline_b_paid_externally',
			type: 'boolean',
			default: false,
			description: 'Whether set to true if this invoice line has already been paid in your finance system. It won\'t appear in future Accounts Payable reports but will still be included in any relevant claims.',
		},
		{
			displayName: 'Sah Claiming Code',
			name: 'createinvoiceline_b_sah_claiming_code',
			type: 'json',
			default: '{}',
			description: 'The claiming code for support at home invoices. This is a required identifier used by Services Australia to validate Support at Home invoice line items. Invoice line items missing a claiming code are not eligible for claiming. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files.',
		},
		{
			displayName: 'Service IDs',
			name: 'createinvoiceline_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'Sets the service IDs',
		},
		],
	},

	{
		displayName: 'Name',
		name: 'createmembershipplan_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createmembershipplan'],
			},
		},
		description: 'The name of the membership plan',
	},

	{
		displayName: 'Care Management Price Cents',
		name: 'createmembershipplan_b_care_management_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createmembershipplan'],
			},
		},
		description: 'The care management price in cents for the membership plan',
	},

	{
		displayName: 'Payment Frequency',
		name: 'createmembershipplan_b_payment_frequency',
		type: 'options',
		required: true,
		default: 'annual',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createmembershipplan'],
			},
		},
		options: [
			{
				name: 'Annual',
				value: 'annual',
			},
			{
				name: 'Daily',
				value: 'daily',
			},
			{
				name: 'Not Applicable',
				value: 'not_applicable',
			},
			{
				name: 'Twelve Weekly',
				value: 'twelve_weekly',
			},
			{
				name: 'Weekly',
				value: 'weekly',
			},
		],
		description: 'The payment frequency of the membership plan',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_58',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createmembershipplan'],
			},
		},
		options: [
		{
			displayName: 'Client Transport Chargeable',
			name: 'createmembershipplan_b_client_transport_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether client transport is chargeable for the membership plan',
		},
		{
			displayName: 'Client Transport Maximum Claimable Kilometers',
			name: 'createmembershipplan_b_client_transport_maximum_claimable_kilometers',
			type: 'number',
			default: 0,
			description: 'The maximum claimable kilometers for client transport',
		},
		{
			displayName: 'Description',
			name: 'createmembershipplan_b_description',
			type: 'string',
			default: '',
			description: 'A description of the membership plan to be displayed to customers',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'createmembershipplan_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'The funding scheme type for the membership plan',
		},
		{
			displayName: 'Package Management Price Cents',
			name: 'createmembershipplan_b_package_management_price_cents',
			type: 'number',
			default: 0,
			description: 'The package management price in cents for the membership plan',
		},
		{
			displayName: 'Provider Travel Distance Chargeable',
			name: 'createmembershipplan_b_provider_travel_distance_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether provider travel distance is chargeable for the membership plan',
		},
		{
			displayName: 'Provider Travel Maximum Claimable Kilometers',
			name: 'createmembershipplan_b_provider_travel_maximum_claimable_kilometers',
			type: 'number',
			default: 0,
			description: 'The maximum claimable kilometers for provider travel',
		},
		{
			displayName: 'Provider Travel Maximum Claimable Minutes',
			name: 'createmembershipplan_b_provider_travel_maximum_claimable_minutes',
			type: 'number',
			default: 0,
			description: 'The maximum claimable minutes for provider travel in minutes',
		},
		{
			displayName: 'Provider Travel Time Chargeable',
			name: 'createmembershipplan_b_provider_travel_time_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether provider travel time is chargeable for the membership plan',
		},
		{
			displayName: 'Tax ID',
			name: 'createmembershipplan_b_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID associated with the membership plan',
		},
		],
	},

	{
		displayName: 'Name',
		name: 'createprovidertravelrate_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The name of the provider travel rate',
	},

	{
		displayName: 'Description',
		name: 'createprovidertravelrate_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The description for the provider travel rate',
	},

	{
		displayName: 'Suggested Price Cents',
		name: 'createprovidertravelrate_b_suggested_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for the provider travel rate.',
	},

	{
		displayName: 'Quantity Type',
		name: 'createprovidertravelrate_b_quantity_type',
		type: 'options',
		required: true,
		default: 'per_hour',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		options: [
			{
				name: 'Per Hour',
				value: 'per_hour',
			},
			{
				name: 'Per Kilometer',
				value: 'per_kilometer',
			},
			{
				name: 'Per Minute',
				value: 'per_minute',
			},
			{
				name: 'Per Visit',
				value: 'per_visit',
			},
		],
		description: 'How this provider travel rate is charged',
	},

	{
		displayName: 'Company Percentage',
		name: 'createprovidertravelrate_b_company_percentage',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The percentage of the rate that will go towards your company fee',
	},

	{
		displayName: 'Unregistered Tax ID',
		name: 'createprovidertravelrate_b_unregistered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
	},

	{
		displayName: 'Registered Tax ID',
		name: 'createprovidertravelrate_b_registered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_64',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createprovidertravelrate'],
			},
		},
		options: [
		{
			displayName: 'External ID',
			name: 'createprovidertravelrate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'createprovidertravelrate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this provider travel rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'createprovidertravelrate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this provider travel rate (taxed)',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'createprovidertravelrate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this provider travel rate\'s price in cents',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'createprovidertravelrate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this provider travel rate\'s price in cents',
		},
		],
	},

	{
		displayName: 'Delivery Address',
		name: 'createpurchaseorder_b_delivery_address',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorder'],
			},
		},
		description: 'Provide a delivery address for this order. Include the full name and contact phone number of delivery recipient.',
	},

	{
		displayName: 'Worker ID',
		name: 'createpurchaseorder_b_worker_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorder'],
			},
		},
		description: 'The ID of the third-party worker to address the order to',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_84',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorder'],
			},
		},
		options: [
		{
			displayName: 'Auto Send',
			name: 'createpurchaseorder_b_auto_send',
			type: 'json',
			default: '{}',
			description: 'Configure automatic sending of the supplier checkout link. Fields will be ignored if there is no active supplier connection.',
		},
		{
			displayName: 'Check In Enabled',
			name: 'createpurchaseorder_b_check_in_enabled',
			type: 'boolean',
			default: false,
			description: 'Whether supplier check-in is required for this purchase order. Ignored if the worker does not have an active supplier connection.',
		},
		{
			displayName: 'Checkout Window',
			name: 'createpurchaseorder_b_checkout_window',
			type: 'options',
			default: 168,
			options: [
				{
					name: '168',
					value: 168,
				},
				{
					name: '48',
					value: 48,
				},
				{
					name: '720',
					value: 720,
				},
			],
			description: 'The window in hours before and after the estimated delivery time during which supplier check-in and check-out is permitted. Fields will be ignored if there is no active supplier connection.',
		},
		{
			displayName: 'Chsp Outlet ID',
			name: 'createpurchaseorder_b_chsp_outlet_id',
			type: 'number',
			default: 0,
			description: 'CHSP outlet ID (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Type Government ID',
			name: 'createpurchaseorder_b_chsp_service_type_government_id',
			type: 'number',
			default: 0,
			description: 'CHSP service type government ID (CHSP funded clients only). See https://support.thelookoutway.com/en/articles/6393484-commonwealth-home-support-programme-chsp-service-type-ID-table.',
		},
		{
			displayName: 'Client ID',
			name: 'createpurchaseorder_b_client_id',
			type: 'number',
			default: 0,
			description: 'The ID of the client receiving the services',
		},
		{
			displayName: 'Custom Attributes',
			name: 'createpurchaseorder_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate',
		},
		{
			displayName: 'Delivery Instructions',
			name: 'createpurchaseorder_b_delivery_instructions',
			type: 'string',
			default: '',
			description: 'Outline any specific delivery instructions for the order. If a quote has been received, include the quote number.',
		},
		{
			displayName: 'Handover Summary Enabled',
			name: 'createpurchaseorder_b_handover_summary_enabled',
			type: 'boolean',
			default: false,
			description: 'Whether a care plan summary can be generated using Lookout Assist. Only available with the Handover summaries agent enabled.',
		},
		{
			displayName: 'Service IDs',
			name: 'createpurchaseorder_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'The IDs of the services associated with this purchase order',
		},
		{
			displayName: 'Ticket ID',
			name: 'createpurchaseorder_b_ticket_id',
			type: 'number',
			default: 0,
			description: 'The ID of the ticket to associate the purchase order with',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'createpurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Description',
		name: 'createpurchaseorderline_b_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'Sets the description',
	},

	{
		displayName: 'Extended Description',
		name: 'createpurchaseorderline_b_extended_description',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'Sets the extended Description',
	},

	{
		displayName: 'Price Cents',
		name: 'createpurchaseorderline_b_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'Sets the price Cents',
	},

	{
		displayName: 'Quantity',
		name: 'createpurchaseorderline_b_quantity',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'Sets the quantity',
	},

	{
		displayName: 'Tax ID',
		name: 'createpurchaseorderline_b_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		description: 'Sets the tax ID',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_70',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderline'],
			},
		},
		options: [
		{
			displayName: 'Actual Delivery Date',
			name: 'createpurchaseorderline_b_actual_delivery_date',
			type: 'string',
			default: '',
			description: 'Sets the actual Delivery Date',
		},
		{
			displayName: 'All Day',
			name: 'createpurchaseorderline_b_all_day',
			type: 'boolean',
			default: false,
			description: 'Whether when this is true, start_time and end_time are both nullified',
		},
		{
			displayName: 'Billable Price Cents',
			name: 'createpurchaseorderline_b_billable_price_cents',
			type: 'number',
			default: 0,
			description: 'The custom billable price to be charged to the member (used when billable_price_method is \'custom\')',
		},
		{
			displayName: 'Billable Price Method',
			name: 'createpurchaseorderline_b_billable_price_method',
			type: 'options',
			default: 'cost',
			options: [
				{
					name: 'Cost',
					value: 'cost',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Pricing Components',
					value: 'pricing_components',
				},
				{
					name: 'Rate',
					value: 'rate',
				},
			],
			description: 'The method used to calculate the billable price. A value is required for this field to apply an automatically calculated service price. pricing_components: Calculate the billable price based on third party supplier overheads and loading. rate: Calculate the billable price via the rate specified at billable_rate_id. custom: Use a custom price specified at billable_price_cents. cost: Pass through the supplier\'s unit price. The billable price of a line already matched to a supplier invoice can still be changed, until the line has been invoiced.',
		},
		{
			displayName: 'Billable Rate ID',
			name: 'createpurchaseorderline_b_billable_rate_id',
			type: 'number',
			default: 0,
			description: 'The ID of the rate used to calculate the billable price (used when billable_price_method is \'rate\')',
		},
		{
			displayName: 'Custom Attributes',
			name: 'createpurchaseorderline_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate',
		},
		{
			displayName: 'End Time',
			name: 'createpurchaseorderline_b_end_time',
			type: 'string',
			default: '',
			description: 'Time only. Acceptable value format: 10:03, 1003, 10am, 10:03 am. These attributes will be nullified when setting all_day to true.',
		},
		{
			displayName: 'Estimated Delivery Date',
			name: 'createpurchaseorderline_b_estimated_delivery_date',
			type: 'string',
			default: '',
			description: 'Sets the estimated Delivery Date',
		},
		{
			displayName: 'Exclude Lines From Claiming',
			name: 'createpurchaseorderline_b_exclude_lines_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude invoice lines created from this purchase order line from all claims. Currently only supported for Support at Home purchase order lines.',
		},
		{
			displayName: 'External ID',
			name: 'createpurchaseorderline_b_external_id',
			type: 'string',
			default: '',
			description: 'For support at home purchase orders, set to the claiming code. This is a required identifier used by Services Australia to validate Support at Home purchase order line items. Purchase order line items missing a claiming code are not eligible for claiming. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files. Non-support at home purchase orders can use this field as an external identifier.',
		},
		{
			displayName: 'Instructions',
			name: 'createpurchaseorderline_b_instructions',
			type: 'string',
			default: '',
			description: 'Sets the instructions',
		},
		{
			displayName: 'Service IDs',
			name: 'createpurchaseorderline_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'Sets the service IDs',
		},
		{
			displayName: 'Start Time',
			name: 'createpurchaseorderline_b_start_time',
			type: 'string',
			default: '',
			description: 'Time only. Acceptable value format: 09:03, 0903, 9am, 9:03 am. These attributes will be nullified when setting all_day to true.',
		},
		{
			displayName: 'Third Party Provider Rate ID',
			name: 'createpurchaseorderline_b_third_party_provider_rate_id',
			type: 'number',
			default: 0,
			description: 'The ID of the third party provider rate',
		},
		{
			displayName: 'Unit Type',
			name: 'createpurchaseorderline_b_unit_type',
			type: 'options',
			default: 'cost',
			options: [
				{
					name: 'Cost',
					value: 'cost',
				},
				{
					name: 'Hours',
					value: 'hours',
				},
				{
					name: 'Item',
					value: 'item',
				},
			],
			description: 'Sets the unit Type',
		},
		{
			displayName: 'Visible To Members',
			name: 'createpurchaseorderline_b_visible_to_members',
			type: 'boolean',
			default: false,
			description: 'Whether when true, this is visible to the member in the Lookout app',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'createpurchaseorderlinemustdo_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderlinemustdo'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'createpurchaseorderlinemustdo_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderlinemustdo'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Title',
		name: 'createpurchaseorderlinemustdo_b_title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderlinemustdo'],
			},
		},
		description: 'The title of the must do',
	},

	{
		displayName: 'Content',
		name: 'createpurchaseorderlinemustdo_b_content',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderlinemustdo'],
			},
		},
		description: 'The details of the must do',
	},

	{
		displayName: 'Ticket Assignee ID',
		name: 'createpurchaseorderlinemustdo_b_ticket_assignee_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseorderlinemustdo'],
			},
		},
		description: 'The profile_id of the staffer who will be assigned the ticket generated from completing this must do',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'createpurchaseordersupplierinvoice_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Issued On',
		name: 'createpurchaseordersupplierinvoice_b_issued_on',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		description: 'The date the invoice was issued',
	},

	{
		displayName: 'Reference',
		name: 'createpurchaseordersupplierinvoice_b_reference',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		description: 'The provided invoice number or other reference',
	},

	{
		displayName: 'Attachment ID',
		name: 'createpurchaseordersupplierinvoice_b_attachment_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		description: 'The ID of the invoice attachment you uploaded via the create attachment endpoint',
	},

	{
		displayName: 'Lines',
		name: 'createpurchaseordersupplierinvoice_b_lines',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		description: 'The purchase order lines that this invoice relates to',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_80',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createpurchaseordersupplierinvoice'],
			},
		},
		options: [
		{
			displayName: 'External ID',
			name: 'createpurchaseordersupplierinvoice_b_external_id',
			type: 'string',
			default: '',
			description: 'The provided external identifier',
		},
		],
	},

	{
		displayName: 'Name',
		name: 'createrate_b_name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The name of the rate',
	},

	{
		displayName: 'Suggested Price Cents',
		name: 'createrate_b_suggested_price_cents',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for worker and client/visit rates.',
	},

	{
		displayName: 'Quantity Type',
		name: 'createrate_b_quantity_type',
		type: 'options',
		required: true,
		default: 'per_hour',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		options: [
			{
				name: 'Per Hour',
				value: 'per_hour',
			},
			{
				name: 'Per Visit',
				value: 'per_visit',
			},
		],
		description: 'Whether this rate is charged per hour or per visit',
	},

	{
		displayName: 'Helper Types',
		name: 'createrate_b_helper_types',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The type(s) of helper this rate applies to',
	},

	{
		displayName: 'Applicable Days',
		name: 'createrate_b_applicable_days',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The days of the week this rate applies to',
	},

	{
		displayName: 'Unregistered Tax ID',
		name: 'createrate_b_unregistered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
	},

	{
		displayName: 'Registered Tax ID',
		name: 'createrate_b_registered_tax_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_97',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createrate'],
			},
		},
		options: [
		{
			displayName: 'Applicable End Time',
			name: 'createrate_b_applicable_end_time',
			type: 'string',
			default: '',
			description: 'The ending time of day to which this rate applies',
		},
		{
			displayName: 'Applicable Start Time',
			name: 'createrate_b_applicable_start_time',
			type: 'string',
			default: '',
			description: 'The starting time of day from which this rate applies',
		},
		{
			displayName: 'Collect Helper Client Transport',
			name: 'createrate_b_collect_helper_client_transport',
			type: 'boolean',
			default: false,
			description: 'Whether visits using this rate collect helper client transport distance',
		},
		{
			displayName: 'Custom Attributes',
			name: 'createrate_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this rate',
		},
		{
			displayName: 'Description',
			name: 'createrate_b_description',
			type: 'string',
			default: '',
			description: 'The description of the rate',
		},
		{
			displayName: 'Exclude Lines From Claiming',
			name: 'createrate_b_exclude_lines_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude invoice lines created with this rate from all claims. Currently only supported for Support at Home rates.',
		},
		{
			displayName: 'External ID',
			name: 'createrate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'createrate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'createrate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this rate (taxed)',
		},
		{
			displayName: 'Finance Travel Item Code',
			name: 'createrate_b_finance_travel_item_code',
			type: 'string',
			default: '',
			description: 'The travel item code for this rate (no tax)',
		},
		{
			displayName: 'Finance Travel Item Code Tax',
			name: 'createrate_b_finance_travel_item_code_tax',
			type: 'string',
			default: '',
			description: 'The travel item code for this rate (taxed)',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'createrate_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'What funding scheme type this rate applies to, use null if rate applies to multiple funding scheme types',
		},
		{
			displayName: 'Parent ID',
			name: 'createrate_b_parent_id',
			type: 'number',
			default: 0,
			description: 'The ID of the base rate this rate is a variant of. Currently only supported for Support at Home rates.',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'createrate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this rate\'s price',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'createrate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this rate\'s price',
		},
		{
			displayName: 'Provider Travel External ID',
			name: 'createrate_b_provider_travel_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code.',
		},
		{
			displayName: 'Public Holiday',
			name: 'createrate_b_public_holiday',
			type: 'boolean',
			default: false,
			description: 'Whether this rate applies to public holidays. This value will override the applicable days field.',
		},
		{
			displayName: 'Service ID',
			name: 'createrate_b_service_id',
			type: 'number',
			default: 0,
			description: 'Sets the service ID',
		},
		{
			displayName: 'Visit Duration Range Begin',
			name: 'createrate_b_visit_duration_range_begin',
			type: 'number',
			default: 0,
			description: 'Sets the visit Duration Range Begin',
		},
		{
			displayName: 'Visit Duration Range End',
			name: 'createrate_b_visit_duration_range_end',
			type: 'number',
			default: 0,
			description: 'Sets the visit Duration Range End',
		},
		{
			displayName: 'Visit Duration Range Inclusive',
			name: 'createrate_b_visit_duration_range_inclusive',
			type: 'boolean',
			default: false,
			description: 'Whether to set the visit Duration Range Inclusive',
		},
		],
	},

	{
		displayName: 'Membership Plan ID',
		name: 'createsmartrates_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createsmartrates'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Rate ID',
		name: 'createsmartrates_b_rate_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createsmartrates'],
			},
		},
		description: 'The rate to be used',
	},

	{
		displayName: 'Service ID',
		name: 'createsmartrates_b_service_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createsmartrates'],
			},
		},
		description: 'The service that must be selected for this smart rate to apply',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_55',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['createsmartrates'],
			},
		},
		options: [
		{
			displayName: 'Position',
			name: 'createsmartrates_b_position',
			type: 'number',
			default: 0,
			description: 'The position the rate will appear when selecting a rate on visit creation',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'deletebudget_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudget'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Budget ID',
		name: 'deletebudgetexpense_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetexpense'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Expense ID',
		name: 'deletebudgetexpense_p_expense_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetexpense'],
			},
		},
		description: 'The expense ID to use in the request path',
	},

	{
		displayName: 'Budget ID',
		name: 'deletebudgetincome_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetincome'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Income ID',
		name: 'deletebudgetincome_p_income_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetincome'],
			},
		},
		description: 'The income ID to use in the request path',
	},

	{
		displayName: 'Budget ID',
		name: 'deletebudgetserviceplan_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetserviceplan'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Service Plan ID',
		name: 'deletebudgetserviceplan_p_service_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletebudgetserviceplan'],
			},
		},
		description: 'The service Plan ID to use in the request path',
	},

	{
		displayName: 'Invoice ID',
		name: 'deleteinvoice_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deleteinvoice'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Invoice ID',
		name: 'deleteinvoiceline_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deleteinvoiceline'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'deleteinvoiceline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deleteinvoiceline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'deletepurchaseorder_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorder'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'deletepurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'deletepurchaseorderline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorderline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'deletepurchaseorderlinemustdo_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorderlinemustdo'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'deletepurchaseorderlinemustdo_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorderlinemustdo'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'ID',
		name: 'deletepurchaseorderlinemustdo_p_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletepurchaseorderlinemustdo'],
			},
		},
		description: 'The iD to use in the request path',
	},

	{
		displayName: 'Membership Plan ID',
		name: 'deletesmartrates_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletesmartrates'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Smart Rate ID',
		name: 'deletesmartrates_p_smart_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['deletesmartrates'],
			},
		},
		description: 'The smart Rate ID to use in the request path',
	},

	{
		displayName: 'Client ID',
		name: 'getbillingrecipientstatementpreferences_p_client_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingrecipientstatementpreferences'],
			},
		},
		description: 'The client ID to use in the request path',
	},

	{
		displayName: 'Billing Recipient ID',
		name: 'getbillingrecipientstatementpreferences_p_billing_recipient_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingrecipientstatementpreferences'],
			},
		},
		description: 'The billing Recipient ID to use in the request path',
	},

	{
		displayName: 'Billing Run ID',
		name: 'getbillingrun_p_billing_run_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingrun'],
			},
		},
		description: 'The billing Run ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getbillingruns_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingruns'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getbillingruns_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingruns'],
				getbillingruns_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_20',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbillingruns'],
			},
		},
		options: [
		{
			displayName: 'Closed',
			name: 'getbillingruns_q_closed',
			type: 'boolean',
			default: false,
			description: 'Whether filter by closed value. Read more.',
		},
		{
			displayName: 'Created At',
			name: 'getbillingruns_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Current At',
			name: 'getbillingruns_q_current_at',
			type: 'dateTime',
			default: '',
			description: 'Filter by current_at value. Read more.',
		},
		{
			displayName: 'Updated At',
			name: 'getbillingruns_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'getbudget_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudget'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Budget ID',
		name: 'getbudgetexpense_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetexpense'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Expense ID',
		name: 'getbudgetexpense_p_expense_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetexpense'],
			},
		},
		description: 'The expense ID to use in the request path',
	},

	{
		displayName: 'Budget ID',
		name: 'getbudgetincome_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetincome'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Income ID',
		name: 'getbudgetincome_p_income_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetincome'],
			},
		},
		description: 'The income ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getbudgets_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgets'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getbudgets_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgets'],
				getbudgets_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_34',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgets'],
			},
		},
		options: [
		{
			displayName: 'Approved',
			name: 'getbudgets_q_approved',
			type: 'boolean',
			default: false,
			description: 'Whether filter by approved value. Read more.',
		},
		{
			displayName: 'Archived',
			name: 'getbudgets_q_archived',
			type: 'boolean',
			default: false,
			description: 'Whether filter by archived value. Read more.',
		},
		{
			displayName: 'Client ID',
			name: 'getbudgets_q_client_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getbudgets_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Funding Scheme Classification',
			name: 'getbudgets_q_funding_scheme_classification',
			type: 'json',
			default: '{}',
			description: 'Filter by Funding Scheme Classification. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'getbudgets_q_funding_scheme_type',
			type: 'json',
			default: '{}',
			description: 'Filter by Funding Scheme Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getbudgets_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'getbudgetserviceplan_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetserviceplan'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Service Plan ID',
		name: 'getbudgetserviceplan_p_service_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getbudgetserviceplan'],
			},
		},
		description: 'The service Plan ID to use in the request path',
	},

	{
		displayName: 'Client Transport Rate ID',
		name: 'getclienttransportrate_p_client_transport_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getclienttransportrate'],
			},
		},
		description: 'The client Transport Rate ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getclienttransportrates_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getclienttransportrates'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getclienttransportrates_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getclienttransportrates'],
				getclienttransportrates_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_39',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getclienttransportrates'],
			},
		},
		options: [
		{
			displayName: 'Archived At',
			name: 'getclienttransportrates_q_archived_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getclienttransportrates_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getclienttransportrates_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Invoice ID',
		name: 'getinvoice_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getinvoice'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getinvoices_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getinvoices'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getinvoices_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getinvoices'],
				getinvoices_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_46',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getinvoices'],
			},
		},
		options: [
		{
			displayName: 'Billing Run ID',
			name: 'getinvoices_q_billing_run_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Billing Run ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getinvoices_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'External ID',
			name: 'getinvoices_q_external_id',
			type: 'json',
			default: '{}',
			description: 'Filter by External ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Issued On',
			name: 'getinvoices_q_issued_on',
			type: 'json',
			default: '{}',
			description: 'Filter by Issued On. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Issuer ID',
			name: 'getinvoices_q_issuer_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Issuer ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Recipient ID',
			name: 'getinvoices_q_recipient_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Recipient ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Service Delivered At',
			name: 'getinvoices_q_service_delivered_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Service Delivered At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Type',
			name: 'getinvoices_q_type',
			type: 'json',
			default: '{}',
			description: 'Filter by Type. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getinvoices_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Membership Plan ID',
		name: 'getmembershipplan_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getmembershipplan'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getmembershipplans_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getmembershipplans'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getmembershipplans_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getmembershipplans'],
				getmembershipplans_return_all: [false],
			},
		},
	},

	{
		displayName: 'Provider Travel Rate ID',
		name: 'getprovidertravelrate_p_provider_travel_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getprovidertravelrate'],
			},
		},
		description: 'The provider Travel Rate ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getprovidertravelrates_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getprovidertravelrates'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getprovidertravelrates_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getprovidertravelrates'],
				getprovidertravelrates_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_63',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getprovidertravelrates'],
			},
		},
		options: [
		{
			displayName: 'Archived At',
			name: 'getprovidertravelrates_q_archived_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getprovidertravelrates_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getprovidertravelrates_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseorder_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorder'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'getpurchaseorderline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseorderlinechangerequest_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequest'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'getpurchaseorderlinechangerequest_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequest'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'ID',
		name: 'getpurchaseorderlinechangerequest_p_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequest'],
			},
		},
		description: 'The iD to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseorderlinechangerequests_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequests'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'getpurchaseorderlinechangerequests_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequests'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getpurchaseorderlinechangerequests_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequests'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getpurchaseorderlinechangerequests_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequests'],
				getpurchaseorderlinechangerequests_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_75',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderlinechangerequests'],
			},
		},
		options: [
		{
			displayName: 'Created At',
			name: 'getpurchaseorderlinechangerequests_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'ID',
			name: 'getpurchaseorderlinechangerequests_q_id',
			type: 'json',
			default: '{}',
			description: 'Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Resolved At',
			name: 'getpurchaseorderlinechangerequests_q_resolved_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Resolved At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'State',
			name: 'getpurchaseorderlinechangerequests_q_state',
			type: 'json',
			default: '{}',
			description: 'Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getpurchaseorderlinechangerequests_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseordermessages_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordermessages'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getpurchaseordermessages_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordermessages'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getpurchaseordermessages_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordermessages'],
				getpurchaseordermessages_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_74',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordermessages'],
			},
		},
		options: [
		{
			displayName: 'Author ID',
			name: 'getpurchaseordermessages_q_author_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Author ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created As',
			name: 'getpurchaseordermessages_q_created_as',
			type: 'json',
			default: '{}',
			description: 'Filter by Created As. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'getpurchaseordermessages_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Deleted',
			name: 'getpurchaseordermessages_q_deleted',
			type: 'boolean',
			default: false,
			description: 'Whether filter by deleted value. Read more.',
		},
		{
			displayName: 'ID',
			name: 'getpurchaseordermessages_q_id',
			type: 'json',
			default: '{}',
			description: 'Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getpurchaseordermessages_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseorderpdf_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorderpdf'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getpurchaseorders_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorders'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getpurchaseorders_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorders'],
				getpurchaseorders_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_83',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseorders'],
			},
		},
		options: [
		{
			displayName: 'Client ID',
			name: 'getpurchaseorders_q_client_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Client ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Client Name',
			name: 'getpurchaseorders_q_client_name',
			type: 'string',
			default: '',
			description: 'Filter by client_name value. Read more.',
		},
		{
			displayName: 'Created At',
			name: 'getpurchaseorders_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'ID',
			name: 'getpurchaseorders_q_id',
			type: 'json',
			default: '{}',
			description: 'Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Ticket Archived At',
			name: 'getpurchaseorders_q_ticket_archived_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Ticket Archived At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Ticket Category IDs',
			name: 'getpurchaseorders_q_ticket_category_ids',
			type: 'json',
			default: '[]',
			description: 'Filter by Ticket Category IDs. Provide a JSON array of values.',
		},
		{
			displayName: 'Ticket ID',
			name: 'getpurchaseorders_q_ticket_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Ticket ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Ticket Tag Names',
			name: 'getpurchaseorders_q_ticket_tag_names',
			type: 'json',
			default: '[]',
			description: 'Filter by Ticket Tag Names. Provide a JSON array of values.',
		},
		{
			displayName: 'Ticket Template IDs',
			name: 'getpurchaseorders_q_ticket_template_ids',
			type: 'json',
			default: '[]',
			description: 'Filter by Ticket Template IDs. Provide a JSON array of values.',
		},
		{
			displayName: 'Updated At',
			name: 'getpurchaseorders_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Worker ID',
			name: 'getpurchaseorders_q_worker_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Worker ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Worker Name',
			name: 'getpurchaseorders_q_worker_name',
			type: 'string',
			default: '',
			description: 'Filter by worker_name value. Read more.',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseordersupplierinvoice_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordersupplierinvoice'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'ID',
		name: 'getpurchaseordersupplierinvoice_p_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordersupplierinvoice'],
			},
		},
		description: 'The iD to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'getpurchaseordersupplierinvoices_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordersupplierinvoices'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getpurchaseordersupplierinvoices_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordersupplierinvoices'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getpurchaseordersupplierinvoices_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getpurchaseordersupplierinvoices'],
				getpurchaseordersupplierinvoices_return_all: [false],
			},
		},
	},

	{
		displayName: 'Rate ID',
		name: 'getrate_p_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getrate'],
			},
		},
		description: 'The rate ID to use in the request path',
	},

	{
		displayName: 'Membership Plan ID',
		name: 'getsmartrates_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getsmartrates'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'getsmartrates_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getsmartrates'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'getsmartrates_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getsmartrates'],
				getsmartrates_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_54',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['getsmartrates'],
			},
		},
		options: [
		{
			displayName: 'Created At',
			name: 'getsmartrates_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Rate ID',
			name: 'getsmartrates_q_rate_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Rate ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Service ID',
			name: 'getsmartrates_q_service_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Service ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'getsmartrates_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Return All',
		name: 'gettaxes_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gettaxes'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'gettaxes_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['gettaxes'],
				gettaxes_return_all: [false],
			},
		},
	},

	{
		displayName: 'Purchase Order ID',
		name: 'listpurchaseorderlines_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['listpurchaseorderlines'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Return All',
		name: 'listpurchaseorderlines_return_all',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['listpurchaseorderlines'],
			},
		},
	},

	{
		displayName: 'Limit',
		name: 'listpurchaseorderlines_limit',
		type: 'number',
		default: 50,
		description: 'Max number of results to return',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['listpurchaseorderlines'],
				listpurchaseorderlines_return_all: [false],
			},
		},
	},

	{
		displayName: 'Filters',
		name: 'filters_69',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['listpurchaseorderlines'],
			},
		},
		options: [
		{
			displayName: 'Actual Delivery Date',
			name: 'listpurchaseorderlines_q_actual_delivery_date',
			type: 'json',
			default: '{}',
			description: 'Filter by Actual Delivery Date. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Canceled At',
			name: 'listpurchaseorderlines_q_canceled_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Canceled At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Change Request State',
			name: 'listpurchaseorderlines_q_change_request_state',
			type: 'string',
			default: '',
			description: 'Filter by change_request_state value. Read more.',
		},
		{
			displayName: 'Checked In At',
			name: 'listpurchaseorderlines_q_checked_in_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Checked In At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Created At',
			name: 'listpurchaseorderlines_q_created_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Created At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Delivered At',
			name: 'listpurchaseorderlines_q_delivered_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Delivered At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'End Time',
			name: 'listpurchaseorderlines_q_end_time',
			type: 'json',
			default: '{}',
			description: 'Filter by End Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Estimated Delivery Date',
			name: 'listpurchaseorderlines_q_estimated_delivery_date',
			type: 'json',
			default: '{}',
			description: 'Filter by Estimated Delivery Date. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'External ID',
			name: 'listpurchaseorderlines_q_external_id',
			type: 'json',
			default: '{}',
			description: 'Filter by External ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'ID',
			name: 'listpurchaseorderlines_q_id',
			type: 'json',
			default: '{}',
			description: 'Filter by ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Service ID',
			name: 'listpurchaseorderlines_q_service_id',
			type: 'number',
			default: 0,
			description: 'Filter by service_id value. Read more.',
		},
		{
			displayName: 'Start Time',
			name: 'listpurchaseorderlines_q_start_time',
			type: 'json',
			default: '{}',
			description: 'Filter by Start Time. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'State',
			name: 'listpurchaseorderlines_q_state',
			type: 'json',
			default: '{}',
			description: 'Filter by State. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Third Party Provider Rate ID',
			name: 'listpurchaseorderlines_q_third_party_provider_rate_id',
			type: 'json',
			default: '{}',
			description: 'Filter by Third Party Provider Rate ID. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Tracking Link',
			name: 'listpurchaseorderlines_q_tracking_link',
			type: 'json',
			default: '{}',
			description: 'Filter by Tracking Link. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		{
			displayName: 'Updated At',
			name: 'listpurchaseorderlines_q_updated_at',
			type: 'json',
			default: '{}',
			description: 'Filter by Updated At. Provide a JSON object with the keys eq, gt, gte, lt, lte, ne.',
		},
		],
	},

	{
		displayName: 'Invoice ID',
		name: 'publishinvoice_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['publishinvoice'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'reconcilepurchaseordersupplierinvoice_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Supplier Invoice ID',
		name: 'reconcilepurchaseordersupplierinvoice_p_supplier_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		description: 'The supplier Invoice ID to use in the request path',
	},

	{
		displayName: 'Issued On',
		name: 'reconcilepurchaseordersupplierinvoice_b_issued_on',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		description: 'The date the invoice was issued',
	},

	{
		displayName: 'Reference',
		name: 'reconcilepurchaseordersupplierinvoice_b_reference',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		description: 'The provided invoice number or other reference',
	},

	{
		displayName: 'Attachment ID',
		name: 'reconcilepurchaseordersupplierinvoice_b_attachment_id',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		description: 'The ID of the invoice attachment you uploaded via the create attchment endpoint',
	},

	{
		displayName: 'Additional Fields',
		name: 'fields_82',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['reconcilepurchaseordersupplierinvoice'],
			},
		},
		options: [
		{
			displayName: 'External ID',
			name: 'reconcilepurchaseordersupplierinvoice_b_external_id',
			type: 'string',
			default: '',
			description: 'The provided external identifier',
		},
		{
			displayName: 'Lines',
			name: 'reconcilepurchaseordersupplierinvoice_b_lines',
			type: 'json',
			default: '[]',
			description: 'The purchase order lines related to this invoice that require updating',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'rejectpurchaseorderlinechangerequest_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['rejectpurchaseorderlinechangerequest'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'rejectpurchaseorderlinechangerequest_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['rejectpurchaseorderlinechangerequest'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Change Request ID',
		name: 'rejectpurchaseorderlinechangerequest_p_change_request_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['rejectpurchaseorderlinechangerequest'],
			},
		},
		description: 'The change Request ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'removepurchaseorderlinetrackinglink_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['removepurchaseorderlinetrackinglink'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'removepurchaseorderlinetrackinglink_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['removepurchaseorderlinetrackinglink'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Purchase Order ID',
		name: 'revokepurchaseorderlinelink_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['revokepurchaseorderlinelink'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'revokepurchaseorderlinelink_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['revokepurchaseorderlinelink'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Client Transport Rate ID',
		name: 'unarchiveclienttransportrate_p_client_transport_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchiveclienttransportrate'],
			},
		},
		description: 'The client Transport Rate ID to use in the request path',
	},

	{
		displayName: 'Membership Plan ID',
		name: 'unarchivemembershipplan_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchivemembershipplan'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Provider Travel Rate ID',
		name: 'unarchiveprovidertravelrate_p_provider_travel_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchiveprovidertravelrate'],
			},
		},
		description: 'The provider Travel Rate ID to use in the request path',
	},

	{
		displayName: 'Rate ID',
		name: 'unarchiverate_p_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['unarchiverate'],
			},
		},
		description: 'The rate ID to use in the request path',
	},

	{
		displayName: 'Client ID',
		name: 'updatebillingrecipientstatementpreferences_p_client_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebillingrecipientstatementpreferences'],
			},
		},
		description: 'The client ID to use in the request path',
	},

	{
		displayName: 'Billing Recipient ID',
		name: 'updatebillingrecipientstatementpreferences_p_billing_recipient_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebillingrecipientstatementpreferences'],
			},
		},
		description: 'The billing Recipient ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_19',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebillingrecipientstatementpreferences'],
			},
		},
		options: [
		{
			displayName: 'Email',
			name: 'updatebillingrecipientstatementpreferences_b_email',
			type: 'boolean',
			default: false,
			description: 'Whether enable email statements for the billing recipient',
		},
		{
			displayName: 'Postal Mail',
			name: 'updatebillingrecipientstatementpreferences_b_postal_mail',
			type: 'boolean',
			default: false,
			description: 'Whether enable postal mail statements for the billing recipient',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'updatebudget_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudget'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_37',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudget'],
			},
		},
		options: [
		{
			displayName: 'Client ID',
			name: 'updatebudget_b_client_id',
			type: 'number',
			default: 0,
			description: 'Client ID to associcate with the budget',
		},
		{
			displayName: 'Client Name',
			name: 'updatebudget_b_client_name',
			type: 'string',
			default: '',
			description: 'The name of the member',
		},
		{
			displayName: 'Description',
			name: 'updatebudget_b_description',
			type: 'string',
			default: '',
			description: 'Description for the budget',
		},
		{
			displayName: 'End Date',
			name: 'updatebudget_b_end_date',
			type: 'dateTime',
			default: '',
			description: 'The date the budget will end on. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'Everyday Living Contribution Percentage',
			name: 'updatebudget_b_everyday_living_contribution_percentage',
			type: 'number',
			default: 0,
			description: 'The everday living contribution rate amount the member will pay',
		},
		{
			displayName: 'Funding Scheme Classification',
			name: 'updatebudget_b_funding_scheme_classification',
			type: 'json',
			default: '{}',
			description: 'The classification that is associated with funding scheme type',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'updatebudget_b_funding_scheme_type',
			type: 'options',
			default: 'custom',
			options: [
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
			],
			description: '(Optional) If not provided, it defaults to support at home',
		},
		{
			displayName: 'Independence Contribution Percentage',
			name: 'updatebudget_b_independence_contribution_percentage',
			type: 'number',
			default: 0,
			description: 'The independence contribution rate amount the member will pay',
		},
		{
			displayName: 'Interim',
			name: 'updatebudget_b_interim',
			type: 'boolean',
			default: false,
			description: 'Whether the budget is for an interim funded member. Only applies to ongoing Support at Home budgets.',
		},
		{
			displayName: 'Start Date',
			name: 'updatebudget_b_start_date',
			type: 'dateTime',
			default: '',
			description: 'The date the budget will start on. Format: YYYY-MM-DD.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'updatebudgetexpense_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetexpense'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Expense ID',
		name: 'updatebudgetexpense_p_expense_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetexpense'],
			},
		},
		description: 'The expense ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_24',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetexpense'],
			},
		},
		options: [
		{
			displayName: 'Amount',
			name: 'updatebudgetexpense_b_amount',
			type: 'number',
			default: 0,
			description: 'The amount of the budget income/expense',
		},
		{
			displayName: 'Description',
			name: 'updatebudgetexpense_b_description',
			type: 'string',
			default: '',
			description: 'Description for the budget income/expense',
		},
		{
			displayName: 'Interval',
			name: 'updatebudgetexpense_b_interval',
			type: 'options',
			default: 'daily',
			options: [
				{
					name: 'Daily',
					value: 'daily',
				},
				{
					name: 'Fortnightly',
					value: 'fortnightly',
				},
				{
					name: 'Implicit',
					value: 'implicit',
				},
				{
					name: 'Monthly',
					value: 'monthly',
				},
				{
					name: 'No',
					value: 'no',
				},
				{
					name: 'Once',
					value: 'once',
				},
				{
					name: 'Quarterly',
					value: 'quarterly',
				},
				{
					name: 'Weekly',
					value: 'weekly',
				},
			],
			description: 'The frequency of the budget income/expense',
		},
		{
			displayName: 'Key',
			name: 'updatebudgetexpense_b_key',
			type: 'string',
			default: '',
			description: 'Key for the budget income/expense. Used to denote particular income/expense contexts within funding schemes.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'updatebudgetincome_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetincome'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Income ID',
		name: 'updatebudgetincome_p_income_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetincome'],
			},
		},
		description: 'The income ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_28',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetincome'],
			},
		},
		options: [
		{
			displayName: 'Amount',
			name: 'updatebudgetincome_b_amount',
			type: 'number',
			default: 0,
			description: 'The amount of the budget income/expense',
		},
		{
			displayName: 'Description',
			name: 'updatebudgetincome_b_description',
			type: 'string',
			default: '',
			description: 'Description for the budget income/expense',
		},
		{
			displayName: 'Interval',
			name: 'updatebudgetincome_b_interval',
			type: 'options',
			default: 'daily',
			options: [
				{
					name: 'Daily',
					value: 'daily',
				},
				{
					name: 'Fortnightly',
					value: 'fortnightly',
				},
				{
					name: 'Implicit',
					value: 'implicit',
				},
				{
					name: 'Monthly',
					value: 'monthly',
				},
				{
					name: 'No',
					value: 'no',
				},
				{
					name: 'Once',
					value: 'once',
				},
				{
					name: 'Quarterly',
					value: 'quarterly',
				},
				{
					name: 'Weekly',
					value: 'weekly',
				},
			],
			description: 'The frequency of the budget income/expense',
		},
		{
			displayName: 'Key',
			name: 'updatebudgetincome_b_key',
			type: 'string',
			default: '',
			description: 'Key for the budget income/expense. Used to denote particular income/expense contexts within funding schemes.',
		},
		],
	},

	{
		displayName: 'Budget ID',
		name: 'updatebudgetserviceplan_p_budget_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetserviceplan'],
			},
		},
		description: 'The budget ID to use in the request path',
	},

	{
		displayName: 'Service Plan ID',
		name: 'updatebudgetserviceplan_p_service_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetserviceplan'],
			},
		},
		description: 'The service Plan ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_32',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatebudgetserviceplan'],
			},
		},
		options: [
		{
			displayName: 'Client Transport Distance',
			name: 'updatebudgetserviceplan_b_client_transport_distance',
			type: 'string',
			default: '',
			description: 'The distance (in kilometres) applied to the client transport rate per recurrence',
		},
		{
			displayName: 'Client Transport Rate ID',
			name: 'updatebudgetserviceplan_b_client_transport_rate_id',
			type: 'number',
			default: 0,
			description: 'Client transport rate ID associated with this service plan',
		},
		{
			displayName: 'Delivery Window Type',
			name: 'updatebudgetserviceplan_b_delivery_window_type',
			type: 'options',
			default: 'am',
			options: [
				{
					name: 'Am',
					value: 'am',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Pm',
					value: 'pm',
				},
			],
			description: 'The delivery window type of the service or item to be delivered. A custom type requires the start time and end time.',
		},
		{
			displayName: 'Description',
			name: 'updatebudgetserviceplan_b_description',
			type: 'string',
			default: '',
			description: 'Description of the service plan',
		},
		{
			displayName: 'Duration',
			name: 'updatebudgetserviceplan_b_duration',
			type: 'string',
			default: '',
			description: 'The duration (in minutes) of the service being provided. Hourly rates will be multiplied by the duration.',
		},
		{
			displayName: 'End Date',
			name: 'updatebudgetserviceplan_b_end_date',
			type: 'dateTime',
			default: '',
			description: 'The date the service plan will end on. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'End Time',
			name: 'updatebudgetserviceplan_b_end_time',
			type: 'string',
			default: '',
			description: 'The end time of the delivery window for the service or item. Format: HH:MM in 24hr format.',
		},
		{
			displayName: 'External ID',
			name: 'updatebudgetserviceplan_b_external_id',
			type: 'string',
			default: '',
			description: 'The external identifier used for the allocation of these services. For support at home this would be the service code (e.g. SERV-0001).',
		},
		{
			displayName: 'Interval',
			name: 'updatebudgetserviceplan_b_interval',
			type: 'options',
			default: 'monthly',
			options: [
				{
					name: 'Monthly',
					value: 'monthly',
				},
				{
					name: 'Weekly',
					value: 'weekly',
				},
			],
			description: 'The interval at which the service recurs (e.g. weekly, monthly)',
		},
		{
			displayName: 'Interval End Date',
			name: 'updatebudgetserviceplan_b_interval_end_date',
			type: 'string',
			default: '',
			description: 'The end date of the recurrence. Leave empty for an ongoing service with no end date. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'Interval End Type',
			name: 'updatebudgetserviceplan_b_interval_end_type',
			type: 'options',
			default: 'none',
			options: [
				{
					name: 'None',
					value: 'none',
				},
				{
					name: 'Specific Date',
					value: 'specific_date',
				},
			],
			description: 'The end date of the service when applicable (e.g. specific_date)',
		},
		{
			displayName: 'Interval Frequency',
			name: 'updatebudgetserviceplan_b_interval_frequency',
			type: 'number',
			default: 0,
			description: 'How often the service repeats. For weekly recurrences, 1 means every week, 2 means every 2 weeks, and so on.',
		},
		{
			displayName: 'Product ID',
			name: 'updatebudgetserviceplan_b_product_id',
			type: 'number',
			default: 0,
			description: 'The ID of the product used to calculate the cost of the service or item',
		},
		{
			displayName: 'Provider Travel Distance',
			name: 'updatebudgetserviceplan_b_provider_travel_distance',
			type: 'number',
			default: 0,
			description: 'The distance applied to the provier travel distance rate in km per recurrence',
		},
		{
			displayName: 'Provider Travel Distance Rate ID',
			name: 'updatebudgetserviceplan_b_provider_travel_distance_rate_id',
			type: 'number',
			default: 0,
			description: 'The provider travel distance rate ID associcated with this service plan',
		},
		{
			displayName: 'Provider Travel Minutes',
			name: 'updatebudgetserviceplan_b_provider_travel_minutes',
			type: 'string',
			default: '',
			description: 'The time applied to the provider travel time rate in minutes per recurrence (e.g. 30 for 30 minutes)',
		},
		{
			displayName: 'Provider Travel Time Rate ID',
			name: 'updatebudgetserviceplan_b_provider_travel_time_rate_id',
			type: 'number',
			default: 0,
			description: 'The provider travel time rate ID associcated with this service plan',
		},
		{
			displayName: 'Provisional Price',
			name: 'updatebudgetserviceplan_b_provisional_price',
			type: 'number',
			default: 0,
			description: 'An estimated cost for this service or item',
		},
		{
			displayName: 'Service IDs',
			name: 'updatebudgetserviceplan_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'The service ID(s) this service plan is allocated to (e.g. [1])',
		},
		{
			displayName: 'Start Date',
			name: 'updatebudgetserviceplan_b_start_date',
			type: 'dateTime',
			default: '',
			description: 'The date the service plan will start on. Format: YYYY-MM-DD.',
		},
		{
			displayName: 'Start Time',
			name: 'updatebudgetserviceplan_b_start_time',
			type: 'string',
			default: '',
			description: 'The start time of the delivery window for the service or item. Format: HH:MM in 24hr format.',
		},
		{
			displayName: 'Timeframe',
			name: 'updatebudgetserviceplan_b_timeframe',
			type: 'options',
			default: 'no',
			options: [
				{
					name: 'No',
					value: 'no',
				},
				{
					name: 'Specific',
					value: 'specific',
				},
			],
			description: 'To indicate whether the service plan has a specific timeframe or not',
		},
		{
			displayName: 'Weekdays',
			name: 'updatebudgetserviceplan_b_weekdays',
			type: 'options',
			default: 'fri',
			options: [
				{
					name: 'Fri',
					value: 'fri',
				},
				{
					name: 'Mon',
					value: 'mon',
				},
				{
					name: 'Sat',
					value: 'sat',
				},
				{
					name: 'Sun',
					value: 'sun',
				},
				{
					name: 'Thu',
					value: 'thu',
				},
				{
					name: 'Tue',
					value: 'tue',
				},
				{
					name: 'Wed',
					value: 'wed',
				},
			],
			description: 'The days of the week this recurrence applies to if interval is weekly',
		},
		],
	},

	{
		displayName: 'Client Transport Rate ID',
		name: 'updateclienttransportrate_p_client_transport_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateclienttransportrate'],
			},
		},
		description: 'The client Transport Rate ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_42',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateclienttransportrate'],
			},
		},
		options: [
		{
			displayName: 'Company Percentage',
			name: 'updateclienttransportrate_b_company_percentage',
			type: 'number',
			default: 0,
			description: 'The percentage of the rate that will go towards your company fee',
		},
		{
			displayName: 'Description',
			name: 'updateclienttransportrate_b_description',
			type: 'string',
			default: '',
			description: 'The description for the client transport rate',
		},
		{
			displayName: 'External ID',
			name: 'updateclienttransportrate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'updateclienttransportrate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this client transport rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'updateclienttransportrate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this client transport rate (taxed)',
		},
		{
			displayName: 'Name',
			name: 'updateclienttransportrate_b_name',
			type: 'string',
			default: '',
			description: 'The name of the client transport rate',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'updateclienttransportrate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this client transport rate\'s price in cents',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'updateclienttransportrate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this client transport rate\'s price in cents',
		},
		{
			displayName: 'Propagation Beginning Date',
			name: 'updateclienttransportrate_b_propagation_beginning_date',
			type: 'dateTime',
			default: '',
			description: 'Contracts beginning on or after this date will be updated to reflect changes in the client transport rate. If no value is provided, contracts beginning on or after today\'s date will be updated. Existing invoices (draft or published) will not be modified, but draft invoices that are regenerated will receive values from the new contracts.',
		},
		{
			displayName: 'Registered Tax ID',
			name: 'updateclienttransportrate_b_registered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
		},
		{
			displayName: 'Suggested Price Cents',
			name: 'updateclienttransportrate_b_suggested_price_cents',
			type: 'number',
			default: 0,
			description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for the client transport rate.',
		},
		{
			displayName: 'Unregistered Tax ID',
			name: 'updateclienttransportrate_b_unregistered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
		},
		],
	},

	{
		displayName: 'Invoice ID',
		name: 'updateinvoice_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateinvoice'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_49',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateinvoice'],
			},
		},
		options: [
		{
			displayName: 'Chsp Outlet ID',
			name: 'updateinvoice_b_chsp_outlet_id',
			type: 'number',
			default: 0,
			description: 'CHSP outlet ID (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Beverage Count',
			name: 'updateinvoice_b_chsp_service_beverage_count',
			type: 'number',
			default: 0,
			description: 'Number of beverages served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Dessert Count',
			name: 'updateinvoice_b_chsp_service_dessert_count',
			type: 'number',
			default: 0,
			description: 'Number of desserts served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Engagement Time Minutes',
			name: 'updateinvoice_b_chsp_service_engagement_time_minutes',
			type: 'number',
			default: 0,
			description: 'Minutes the client was engaged during the session',
		},
		{
			displayName: 'Chsp Service Extra Item Codes',
			name: 'updateinvoice_b_chsp_service_extra_item_codes',
			type: 'json',
			default: '[]',
			description: 'CHSP service extra item codes for Home Modifications (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Items Texture Modified',
			name: 'updateinvoice_b_chsp_service_items_texture_modified',
			type: 'boolean',
			default: false,
			description: 'Whether any item served was texture modified. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Light Meal Count',
			name: 'updateinvoice_b_chsp_service_light_meal_count',
			type: 'number',
			default: 0,
			description: 'Number of light meals served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Location',
			name: 'updateinvoice_b_chsp_service_location',
			type: 'options',
			default: 'community',
			options: [
				{
					name: 'Community',
					value: 'community',
				},
				{
					name: 'Home',
					value: 'home',
				},
				{
					name: 'Omitted',
					value: 'omitted',
				},
			],
			description: 'Where the service was delivered, or omitted where DEX will not accept one for the activity and service type',
		},
		{
			displayName: 'Chsp Service Main Meal Count',
			name: 'updateinvoice_b_chsp_service_main_meal_count',
			type: 'number',
			default: 0,
			description: 'Number of main meals served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Meal Cooked Offsite',
			name: 'updateinvoice_b_chsp_service_meal_cooked_offsite',
			type: 'boolean',
			default: false,
			description: 'Whether the meal was cooked away from where it was served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Meal Provided',
			name: 'updateinvoice_b_chsp_service_meal_provided',
			type: 'boolean',
			default: false,
			description: 'Whether a meal was provided during the session',
		},
		{
			displayName: 'Chsp Service Overnight Support Included',
			name: 'updateinvoice_b_chsp_service_overnight_support_included',
			type: 'boolean',
			default: false,
			description: 'Whether the session included overnight support',
		},
		{
			displayName: 'Chsp Service Quantity',
			name: 'updateinvoice_b_chsp_service_quantity',
			type: 'number',
			default: 0,
			description: 'CHSP service reportable quantity (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Snack Count',
			name: 'updateinvoice_b_chsp_service_snack_count',
			type: 'number',
			default: 0,
			description: 'Number of snacks served. Only reported alongside a provided meal.',
		},
		{
			displayName: 'Chsp Service Subcontractor Delivered',
			name: 'updateinvoice_b_chsp_service_subcontractor_delivered',
			type: 'boolean',
			default: false,
			description: 'Whether a subcontractor delivered the session',
		},
		{
			displayName: 'Chsp Service Total Cost Cents',
			name: 'updateinvoice_b_chsp_service_total_cost_cents',
			type: 'number',
			default: 0,
			description: 'CHSP service reportable total cost in cents (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Trip Distance Kms',
			name: 'updateinvoice_b_chsp_service_trip_distance_kms',
			type: 'number',
			default: 0,
			description: 'Whole kilometres travelled, for a transport service',
		},
		{
			displayName: 'Chsp Service Trip Time Minutes',
			name: 'updateinvoice_b_chsp_service_trip_time_minutes',
			type: 'number',
			default: 0,
			description: 'Minutes spent travelling, for a transport service',
		},
		{
			displayName: 'Chsp Service Type Government ID',
			name: 'updateinvoice_b_chsp_service_type_government_id',
			type: 'number',
			default: 0,
			description: 'CHSP service type government ID (CHSP funded clients only). See https://support.thelookoutway.com/en/articles/6393484-commonwealth-home-support-programme-chsp-service-type-ID-table.',
		},
		{
			displayName: 'Chsp Service Volunteer Delivered',
			name: 'updateinvoice_b_chsp_service_volunteer_delivered',
			type: 'boolean',
			default: false,
			description: 'Whether a volunteer delivered the session',
		},
		{
			displayName: 'External ID',
			name: 'updateinvoice_b_external_id',
			type: 'string',
			default: '',
			description: 'Free form text',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'updateinvoice_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'Type of the client\'s funding scheme to bill the invoice under. Required when the client has several funding schemes; it can be left out when the client has one, and must match that scheme if given. Custom funding schemes can\'t be chosen by type. Only read when the invoice is created or moved to another client.',
		},
		{
			displayName: 'Issued On',
			name: 'updateinvoice_b_issued_on',
			type: 'dateTime',
			default: '',
			description: 'Set the date of when the invoice is issued. It must be after the last closed billing run end date.',
		},
		{
			displayName: 'Issuer',
			name: 'updateinvoice_b_issuer',
			type: 'json',
			default: '{}',
			description: 'Sets the issuer',
		},
		{
			displayName: 'Recipient',
			name: 'updateinvoice_b_recipient',
			type: 'json',
			default: '{}',
			description: 'Sets the recipient',
		},
		{
			displayName: 'Service Delivered At',
			name: 'updateinvoice_b_service_delivered_at',
			type: 'dateTime',
			default: '',
			description: 'Timestamp must be in ISO-8601 format',
		},
		{
			displayName: 'Type',
			name: 'updateinvoice_b_type',
			type: 'options',
			default: 'credit_note',
			options: [
				{
					name: 'Credit Note',
					value: 'credit_note',
				},
				{
					name: 'Invoice',
					value: 'invoice',
				},
			],
			description: 'Invoices or credit notes',
		},
		],
	},

	{
		displayName: 'Invoice ID',
		name: 'updateinvoiceline_p_invoice_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateinvoiceline'],
			},
		},
		description: 'The invoice ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'updateinvoiceline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateinvoiceline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_52',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateinvoiceline'],
			},
		},
		options: [
		{
			displayName: 'Account Code',
			name: 'updateinvoiceline_b_account_code',
			type: 'string',
			default: '',
			description: 'Sets the account Code',
		},
		{
			displayName: 'Client Contribution Amount Cents',
			name: 'updateinvoiceline_b_client_contribution_amount_cents',
			type: 'number',
			default: 0,
			description: 'Client contribution amount in cents for SAH services',
		},
		{
			displayName: 'Description',
			name: 'updateinvoiceline_b_description',
			type: 'string',
			default: '',
			description: 'This field flows to the statements once they\'re generated',
		},
		{
			displayName: 'Excluded From Claiming',
			name: 'updateinvoiceline_b_excluded_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude this invoice line from all claims. Currently using the field is only supported in Support at Home claims.',
		},
		{
			displayName: 'Extended Description',
			name: 'updateinvoiceline_b_extended_description',
			type: 'string',
			default: '',
			description: 'Extended description is only used internally in Lookout',
		},
		{
			displayName: 'External ID',
			name: 'updateinvoiceline_b_external_id',
			type: 'string',
			default: '',
			description: 'Deprecated for support at home: Use sah_claiming_code instead. For support at home invoices, set to the fully-qualified claiming code. Non-support at home invoices can use this field as an external identifier.',
		},
		{
			displayName: 'Item Code',
			name: 'updateinvoiceline_b_item_code',
			type: 'string',
			default: '',
			description: 'Sets the item Code',
		},
		{
			displayName: 'Label',
			name: 'updateinvoiceline_b_label',
			type: 'options',
			default: 'amount_waived',
			options: [
				{
					name: 'Amount Waived',
					value: 'amount_waived',
				},
				{
					name: 'Basic Daily Fee',
					value: 'basic_daily_fee',
				},
				{
					name: 'Brokerage Service',
					value: 'brokerage_service',
				},
				{
					name: 'Cab Charge',
					value: 'cab_charge',
				},
				{
					name: 'Care Management Fee',
					value: 'care_management_fee',
				},
				{
					name: 'Client Contribution',
					value: 'client_contribution',
				},
				{
					name: 'Client Reimbursement',
					value: 'client_reimbursement',
				},
				{
					name: 'Client Transport Fee',
					value: 'client_transport_fee',
				},
				{
					name: 'Client Transport Platform Fee',
					value: 'client_transport_platform_fee',
				},
				{
					name: 'Group Visit Fee',
					value: 'group_visit_fee',
				},
				{
					name: 'Hcp Claim Settlement',
					value: 'hcp_claim_settlement',
				},
				{
					name: 'Income Tested Fee',
					value: 'income_tested_fee',
				},
				{
					name: 'Manual Adjustment',
					value: 'manual_adjustment',
				},
				{
					name: 'Nursing Fee',
					value: 'nursing_fee',
				},
				{
					name: 'Other',
					value: 'other',
				},
				{
					name: 'Overspend Contribution',
					value: 'overspend_contribution',
				},
				{
					name: 'Package Management Fee',
					value: 'package_management_fee',
				},
				{
					name: 'Payment',
					value: 'payment',
				},
				{
					name: 'Platform Fee',
					value: 'platform_fee',
				},
				{
					name: 'Provider Travel Distance Fee',
					value: 'provider_travel_distance_fee',
				},
				{
					name: 'Provider Travel Distance Platform Fee',
					value: 'provider_travel_distance_platform_fee',
				},
				{
					name: 'Provider Travel Time Fee',
					value: 'provider_travel_time_fee',
				},
				{
					name: 'Provider Travel Time Platform Fee',
					value: 'provider_travel_time_platform_fee',
				},
				{
					name: 'Sah Claim Adjustment',
					value: 'sah_claim_adjustment',
				},
				{
					name: 'Sah Opening Balance Transfer',
					value: 'sah_opening_balance_transfer',
				},
				{
					name: 'Sah Other Provider Usage Transfer',
					value: 'sah_other_provider_usage_transfer',
				},
				{
					name: 'Sah Prior To Sah Commenced Transfer',
					value: 'sah_prior_to_sah_commenced_transfer',
				},
				{
					name: 'Third Party Invoice',
					value: 'third_party_invoice',
				},
				{
					name: 'Time Tracking Fee',
					value: 'time_tracking_fee',
				},
				{
					name: 'Visit Fee',
					value: 'visit_fee',
				},
			],
			description: 'Sets the label',
		},
		{
			displayName: 'Paid Externally',
			name: 'updateinvoiceline_b_paid_externally',
			type: 'boolean',
			default: false,
			description: 'Whether set to true if this invoice line has already been paid in your finance system. It won\'t appear in future Accounts Payable reports but will still be included in any relevant claims.',
		},
		{
			displayName: 'Price Cents',
			name: 'updateinvoiceline_b_price_cents',
			type: 'number',
			default: 0,
			description: 'Sets the price Cents',
		},
		{
			displayName: 'Quantity',
			name: 'updateinvoiceline_b_quantity',
			type: 'string',
			default: '',
			description: 'This can be an integer or decimal. Examples: 1, 1.5.',
		},
		{
			displayName: 'Sah Claiming Code',
			name: 'updateinvoiceline_b_sah_claiming_code',
			type: 'json',
			default: '{}',
			description: 'The claiming code for support at home invoices. This is a required identifier used by Services Australia to validate Support at Home invoice line items. Invoice line items missing a claiming code are not eligible for claiming. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files.',
		},
		{
			displayName: 'Service IDs',
			name: 'updateinvoiceline_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'Sets the service IDs',
		},
		{
			displayName: 'Tax ID',
			name: 'updateinvoiceline_b_tax_id',
			type: 'number',
			default: 0,
			description: 'Sets the tax ID',
		},
		{
			displayName: 'Unit Type',
			name: 'updateinvoiceline_b_unit_type',
			type: 'options',
			default: 'cost',
			options: [
				{
					name: 'Cost',
					value: 'cost',
				},
				{
					name: 'Hours',
					value: 'hours',
				},
				{
					name: 'Item',
					value: 'item',
				},
			],
			description: 'Sets the unit Type',
		},
		],
	},

	{
		displayName: 'Membership Plan ID',
		name: 'updatemembershipplan_p_membership_plan_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatemembershipplan'],
			},
		},
		description: 'The membership Plan ID to use in the request path',
	},

	{
		displayName: 'Propagation Option',
		name: 'updatemembershipplan_b_propagation_option',
		type: 'options',
		required: true,
		default: 'going_forward',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatemembershipplan'],
			},
		},
		options: [
			{
				name: 'Going Forward',
				value: 'going_forward',
			},
			{
				name: 'Going Forward And Historical',
				value: 'going_forward_and_historical',
			},
			{
				name: 'Going Forward And Historical All',
				value: 'going_forward_and_historical_all',
			},
		],
		description: 'How client plans are updated when this membership plan is updated. New clients created with this plan will use the new values immediately. If applicable, any existing clients will start using the new values after a short wait (5 minutes) as their details are updated. going_forward - Use this revision for future clients only going_forward_and_historical - Update existing clients who are using an unmodified version of the plan going_forward_and_historical_all - Update all existing clients.',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_60',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatemembershipplan'],
			},
		},
		options: [
		{
			displayName: 'Care Management Price Cents',
			name: 'updatemembershipplan_b_care_management_price_cents',
			type: 'number',
			default: 0,
			description: 'The care management price in cents for the membership plan',
		},
		{
			displayName: 'Client Transport Chargeable',
			name: 'updatemembershipplan_b_client_transport_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether client transport is chargeable for the membership plan',
		},
		{
			displayName: 'Client Transport Maximum Claimable Kilometers',
			name: 'updatemembershipplan_b_client_transport_maximum_claimable_kilometers',
			type: 'number',
			default: 0,
			description: 'The maximum claimable kilometers for client transport',
		},
		{
			displayName: 'Description',
			name: 'updatemembershipplan_b_description',
			type: 'string',
			default: '',
			description: 'A description of the membership plan to be displayed to customers',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'updatemembershipplan_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'The funding scheme type for the membership plan',
		},
		{
			displayName: 'Name',
			name: 'updatemembershipplan_b_name',
			type: 'string',
			default: '',
			description: 'The name of the membership plan',
		},
		{
			displayName: 'Package Management Price Cents',
			name: 'updatemembershipplan_b_package_management_price_cents',
			type: 'number',
			default: 0,
			description: 'The package management price in cents for the membership plan',
		},
		{
			displayName: 'Payment Frequency',
			name: 'updatemembershipplan_b_payment_frequency',
			type: 'options',
			default: 'annual',
			options: [
				{
					name: 'Annual',
					value: 'annual',
				},
				{
					name: 'Daily',
					value: 'daily',
				},
				{
					name: 'Not Applicable',
					value: 'not_applicable',
				},
				{
					name: 'Twelve Weekly',
					value: 'twelve_weekly',
				},
				{
					name: 'Weekly',
					value: 'weekly',
				},
			],
			description: 'The payment frequency of the membership plan',
		},
		{
			displayName: 'Provider Travel Distance Chargeable',
			name: 'updatemembershipplan_b_provider_travel_distance_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether provider travel distance is chargeable for the membership plan',
		},
		{
			displayName: 'Provider Travel Maximum Claimable Kilometers',
			name: 'updatemembershipplan_b_provider_travel_maximum_claimable_kilometers',
			type: 'number',
			default: 0,
			description: 'The maximum claimable kilometers for provider travel',
		},
		{
			displayName: 'Provider Travel Maximum Claimable Minutes',
			name: 'updatemembershipplan_b_provider_travel_maximum_claimable_minutes',
			type: 'number',
			default: 0,
			description: 'The maximum claimable minutes for provider travel in minutes',
		},
		{
			displayName: 'Provider Travel Time Chargeable',
			name: 'updatemembershipplan_b_provider_travel_time_chargeable',
			type: 'boolean',
			default: false,
			description: 'Whether provider travel time is chargeable for the membership plan',
		},
		{
			displayName: 'Tax ID',
			name: 'updatemembershipplan_b_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID associated with the membership plan',
		},
		],
	},

	{
		displayName: 'Provider Travel Rate ID',
		name: 'updateprovidertravelrate_p_provider_travel_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateprovidertravelrate'],
			},
		},
		description: 'The provider Travel Rate ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_66',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updateprovidertravelrate'],
			},
		},
		options: [
		{
			displayName: 'Company Percentage',
			name: 'updateprovidertravelrate_b_company_percentage',
			type: 'number',
			default: 0,
			description: 'The percentage of the rate that will go towards your company fee',
		},
		{
			displayName: 'Description',
			name: 'updateprovidertravelrate_b_description',
			type: 'string',
			default: '',
			description: 'The description for the provider travel rate',
		},
		{
			displayName: 'External ID',
			name: 'updateprovidertravelrate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'updateprovidertravelrate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this provider travel rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'updateprovidertravelrate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this provider travel rate (taxed)',
		},
		{
			displayName: 'Name',
			name: 'updateprovidertravelrate_b_name',
			type: 'string',
			default: '',
			description: 'The name of the provider travel rate',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'updateprovidertravelrate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this provider travel rate\'s price in cents',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'updateprovidertravelrate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this provider travel rate\'s price in cents',
		},
		{
			displayName: 'Propagation Beginning Date',
			name: 'updateprovidertravelrate_b_propagation_beginning_date',
			type: 'dateTime',
			default: '',
			description: 'Contracts beginning on or after this date will be updated to reflect changes in the provider travel rate. If no value is provided, contracts beginning on or after today\'s date will be updated. Existing invoices (draft or published) will not be modified, but draft invoices that are regenerated will receive values from the new contracts.',
		},
		{
			displayName: 'Quantity Type',
			name: 'updateprovidertravelrate_b_quantity_type',
			type: 'options',
			default: 'per_hour',
			options: [
				{
					name: 'Per Hour',
					value: 'per_hour',
				},
				{
					name: 'Per Kilometer',
					value: 'per_kilometer',
				},
				{
					name: 'Per Minute',
					value: 'per_minute',
				},
				{
					name: 'Per Visit',
					value: 'per_visit',
				},
			],
			description: 'How this provider travel rate is charged',
		},
		{
			displayName: 'Registered Tax ID',
			name: 'updateprovidertravelrate_b_registered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
		},
		{
			displayName: 'Suggested Price Cents',
			name: 'updateprovidertravelrate_b_suggested_price_cents',
			type: 'number',
			default: 0,
			description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for the provider travel rate.',
		},
		{
			displayName: 'Unregistered Tax ID',
			name: 'updateprovidertravelrate_b_unregistered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'updatepurchaseorder_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatepurchaseorder'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_86',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatepurchaseorder'],
			},
		},
		options: [
		{
			displayName: 'Auto Send',
			name: 'updatepurchaseorder_b_auto_send',
			type: 'json',
			default: '{}',
			description: 'Configure automatic sending of the supplier checkout link. Fields will be ignored if there is no active supplier connection.',
		},
		{
			displayName: 'Check In Enabled',
			name: 'updatepurchaseorder_b_check_in_enabled',
			type: 'boolean',
			default: false,
			description: 'Whether supplier check-in is required for this purchase order. Ignored if the worker does not have an active supplier connection.',
		},
		{
			displayName: 'Checkout Window',
			name: 'updatepurchaseorder_b_checkout_window',
			type: 'options',
			default: 168,
			options: [
				{
					name: '168',
					value: 168,
				},
				{
					name: '48',
					value: 48,
				},
				{
					name: '720',
					value: 720,
				},
			],
			description: 'The window in hours before and after the estimated delivery time during which supplier check-in and check-out is permitted. Fields will be ignored if there is no active supplier connection.',
		},
		{
			displayName: 'Chsp Outlet ID',
			name: 'updatepurchaseorder_b_chsp_outlet_id',
			type: 'number',
			default: 0,
			description: 'CHSP outlet ID (CHSP funded clients only)',
		},
		{
			displayName: 'Chsp Service Type Government ID',
			name: 'updatepurchaseorder_b_chsp_service_type_government_id',
			type: 'number',
			default: 0,
			description: 'CHSP service type government ID (CHSP funded clients only). See https://support.thelookoutway.com/en/articles/6393484-commonwealth-home-support-programme-chsp-service-type-ID-table.',
		},
		{
			displayName: 'Custom Attributes',
			name: 'updatepurchaseorder_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate',
		},
		{
			displayName: 'Delivery Address',
			name: 'updatepurchaseorder_b_delivery_address',
			type: 'string',
			default: '',
			description: 'Provide a delivery address for this order. Include the full name and contact phone number of delivery recipient.',
		},
		{
			displayName: 'Delivery Instructions',
			name: 'updatepurchaseorder_b_delivery_instructions',
			type: 'string',
			default: '',
			description: 'Outline any specific delivery instructions for the order. If a quote has been received, include the quote number.',
		},
		{
			displayName: 'Handover Summary Enabled',
			name: 'updatepurchaseorder_b_handover_summary_enabled',
			type: 'boolean',
			default: false,
			description: 'Whether a care plan summary can be generated using Lookout Assist. Only available with the Handover summaries agent enabled.',
		},
		{
			displayName: 'Service IDs',
			name: 'updatepurchaseorder_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'The IDs of the services associated with this purchase order',
		},
		{
			displayName: 'Worker ID',
			name: 'updatepurchaseorder_b_worker_id',
			type: 'number',
			default: 0,
			description: 'The ID of the third-party worker to address the order to',
		},
		],
	},

	{
		displayName: 'Purchase Order ID',
		name: 'updatepurchaseorderline_p_purchase_order_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatepurchaseorderline'],
			},
		},
		description: 'The purchase Order ID to use in the request path',
	},

	{
		displayName: 'Line ID',
		name: 'updatepurchaseorderline_p_line_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatepurchaseorderline'],
			},
		},
		description: 'The line ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_72',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updatepurchaseorderline'],
			},
		},
		options: [
		{
			displayName: 'Actual Delivery Date',
			name: 'updatepurchaseorderline_b_actual_delivery_date',
			type: 'string',
			default: '',
			description: 'Sets the actual Delivery Date',
		},
		{
			displayName: 'All Day',
			name: 'updatepurchaseorderline_b_all_day',
			type: 'boolean',
			default: false,
			description: 'Whether when this is true, start_time and end_time are both nullified',
		},
		{
			displayName: 'Billable Price Cents',
			name: 'updatepurchaseorderline_b_billable_price_cents',
			type: 'number',
			default: 0,
			description: 'The custom billable price to be charged to the member (used when billable_price_method is \'custom\')',
		},
		{
			displayName: 'Billable Price Method',
			name: 'updatepurchaseorderline_b_billable_price_method',
			type: 'options',
			default: 'cost',
			options: [
				{
					name: 'Cost',
					value: 'cost',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Pricing Components',
					value: 'pricing_components',
				},
				{
					name: 'Rate',
					value: 'rate',
				},
			],
			description: 'The method used to calculate the billable price. A value is required for this field to apply an automatically calculated service price. pricing_components: Calculate the billable price based on third party supplier overheads and loading. rate: Calculate the billable price via the rate specified at billable_rate_id. custom: Use a custom price specified at billable_price_cents. cost: Pass through the supplier\'s unit price. The billable price of a line already matched to a supplier invoice can still be changed, until the line has been invoiced.',
		},
		{
			displayName: 'Billable Rate ID',
			name: 'updatepurchaseorderline_b_billable_rate_id',
			type: 'number',
			default: 0,
			description: 'The ID of the rate used to calculate the billable price (used when billable_price_method is \'rate\')',
		},
		{
			displayName: 'Custom Attributes',
			name: 'updatepurchaseorderline_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate',
		},
		{
			displayName: 'Description',
			name: 'updatepurchaseorderline_b_description',
			type: 'string',
			default: '',
			description: 'Sets the description',
		},
		{
			displayName: 'End Time',
			name: 'updatepurchaseorderline_b_end_time',
			type: 'string',
			default: '',
			description: 'Time only. Acceptable value format: 10:03, 1003, 10am, 10:03 am. These attributes will be nullified when setting all_day to true.',
		},
		{
			displayName: 'Estimated Delivery Date',
			name: 'updatepurchaseorderline_b_estimated_delivery_date',
			type: 'string',
			default: '',
			description: 'Sets the estimated Delivery Date',
		},
		{
			displayName: 'Exclude Lines From Claiming',
			name: 'updatepurchaseorderline_b_exclude_lines_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude invoice lines created from this purchase order line from all claims. Currently only supported for Support at Home purchase order lines.',
		},
		{
			displayName: 'Extended Description',
			name: 'updatepurchaseorderline_b_extended_description',
			type: 'string',
			default: '',
			description: 'Sets the extended Description',
		},
		{
			displayName: 'External ID',
			name: 'updatepurchaseorderline_b_external_id',
			type: 'string',
			default: '',
			description: 'For support at home purchase orders, set to the claiming code. This is a required identifier used by Services Australia to validate Support at Home purchase order line items. Purchase order line items missing a claiming code are not eligible for claiming. Claiming codes can be found here: https://www.servicesaustralia.gov.au/support-home-invoice-sample-files. Non-support at home purchase orders can use this field as an external identifier.',
		},
		{
			displayName: 'Instructions',
			name: 'updatepurchaseorderline_b_instructions',
			type: 'string',
			default: '',
			description: 'Sets the instructions',
		},
		{
			displayName: 'Price Cents',
			name: 'updatepurchaseorderline_b_price_cents',
			type: 'number',
			default: 0,
			description: 'Sets the price Cents',
		},
		{
			displayName: 'Quantity',
			name: 'updatepurchaseorderline_b_quantity',
			type: 'number',
			default: 0,
			description: 'Sets the quantity',
		},
		{
			displayName: 'Service IDs',
			name: 'updatepurchaseorderline_b_service_ids',
			type: 'json',
			default: '[]',
			description: 'Sets the service IDs',
		},
		{
			displayName: 'Start Time',
			name: 'updatepurchaseorderline_b_start_time',
			type: 'string',
			default: '',
			description: 'Time only. Acceptable value format: 09:03, 0903, 9am, 9:03 am. These attributes will be nullified when setting all_day to true.',
		},
		{
			displayName: 'Tax ID',
			name: 'updatepurchaseorderline_b_tax_id',
			type: 'number',
			default: 0,
			description: 'Sets the tax ID',
		},
		{
			displayName: 'Third Party Provider Rate ID',
			name: 'updatepurchaseorderline_b_third_party_provider_rate_id',
			type: 'number',
			default: 0,
			description: 'The ID of the third party provider rate',
		},
		{
			displayName: 'Unit Type',
			name: 'updatepurchaseorderline_b_unit_type',
			type: 'options',
			default: 'cost',
			options: [
				{
					name: 'Cost',
					value: 'cost',
				},
				{
					name: 'Hours',
					value: 'hours',
				},
				{
					name: 'Item',
					value: 'item',
				},
			],
			description: 'Sets the unit Type',
		},
		{
			displayName: 'Visible To Members',
			name: 'updatepurchaseorderline_b_visible_to_members',
			type: 'boolean',
			default: false,
			description: 'Whether when true, this is visible to the member in the Lookout app',
		},
		],
	},

	{
		displayName: 'Rate ID',
		name: 'updaterate_p_rate_id',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updaterate'],
			},
		},
		description: 'The rate ID to use in the request path',
	},

	{
		displayName: 'Update Fields',
		name: 'fields_100',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: [resource],
				operation: ['updaterate'],
			},
		},
		options: [
		{
			displayName: 'Applicable Days',
			name: 'updaterate_b_applicable_days',
			type: 'json',
			default: '[]',
			description: 'The days of the week this rate applies to',
		},
		{
			displayName: 'Applicable End Time',
			name: 'updaterate_b_applicable_end_time',
			type: 'string',
			default: '',
			description: 'The ending time of day to which this rate applies',
		},
		{
			displayName: 'Applicable Start Time',
			name: 'updaterate_b_applicable_start_time',
			type: 'string',
			default: '',
			description: 'The starting time of day from which this rate applies',
		},
		{
			displayName: 'Collect Helper Client Transport',
			name: 'updaterate_b_collect_helper_client_transport',
			type: 'boolean',
			default: false,
			description: 'Whether visits using this rate collect helper client transport distance',
		},
		{
			displayName: 'Custom Attributes',
			name: 'updaterate_b_custom_attributes',
			type: 'json',
			default: '[]',
			description: 'List of custom attribute values to associate to this rate',
		},
		{
			displayName: 'Description',
			name: 'updaterate_b_description',
			type: 'string',
			default: '',
			description: 'The description of the rate',
		},
		{
			displayName: 'Exclude Lines From Claiming',
			name: 'updaterate_b_exclude_lines_from_claiming',
			type: 'boolean',
			default: false,
			description: 'Whether set to true to exclude invoice lines created with this rate from all claims. Currently only supported for Support at Home rates.',
		},
		{
			displayName: 'External ID',
			name: 'updaterate_b_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code, CHSP service ID, Support at Home service code etc.',
		},
		{
			displayName: 'Finance Item Code',
			name: 'updaterate_b_finance_item_code',
			type: 'string',
			default: '',
			description: 'The item code for this rate (no tax)',
		},
		{
			displayName: 'Finance Item Code Tax',
			name: 'updaterate_b_finance_item_code_tax',
			type: 'string',
			default: '',
			description: 'The item code for this rate (taxed)',
		},
		{
			displayName: 'Finance Travel Item Code',
			name: 'updaterate_b_finance_travel_item_code',
			type: 'string',
			default: '',
			description: 'The travel item code for this rate (no tax)',
		},
		{
			displayName: 'Finance Travel Item Code Tax',
			name: 'updaterate_b_finance_travel_item_code_tax',
			type: 'string',
			default: '',
			description: 'The travel item code for this rate (taxed)',
		},
		{
			displayName: 'Funding Scheme Type',
			name: 'updaterate_b_funding_scheme_type',
			type: 'options',
			default: 'brokerage_chsp',
			options: [
				{
					name: 'Brokerage Chsp',
					value: 'brokerage_chsp',
				},
				{
					name: 'Brokerage Hcp',
					value: 'brokerage_hcp',
				},
				{
					name: 'Chsp',
					value: 'chsp',
				},
				{
					name: 'Custom',
					value: 'custom',
				},
				{
					name: 'Cvs',
					value: 'cvs',
				},
				{
					name: 'Dva',
					value: 'dva',
				},
				{
					name: 'Hcp',
					value: 'hcp',
				},
				{
					name: 'NDIS',
					value: 'ndis',
				},
				{
					name: 'Private Funding',
					value: 'private_funding',
				},
				{
					name: 'Sah',
					value: 'sah',
				},
				{
					name: 'Vhc',
					value: 'vhc',
				},
			],
			description: 'What funding scheme type this rate applies to, use null if rate applies to multiple funding scheme types',
		},
		{
			displayName: 'Helper Types',
			name: 'updaterate_b_helper_types',
			type: 'json',
			default: '[]',
			description: 'The type(s) of helper this rate applies to',
		},
		{
			displayName: 'Name',
			name: 'updaterate_b_name',
			type: 'string',
			default: '',
			description: 'The name of the rate',
		},
		{
			displayName: 'Parent ID',
			name: 'updaterate_b_parent_id',
			type: 'number',
			default: 0,
			description: 'The ID of the base rate this rate is a variant of. Currently only supported for Support at Home rates.',
		},
		{
			displayName: 'Price Limit Max Cents',
			name: 'updaterate_b_price_limit_max_cents',
			type: 'number',
			default: 0,
			description: 'The maximum limit for this rate\'s price',
		},
		{
			displayName: 'Price Limit Min Cents',
			name: 'updaterate_b_price_limit_min_cents',
			type: 'number',
			default: 0,
			description: 'The minimum limit for this rate\'s price',
		},
		{
			displayName: 'Propagation Beginning Date',
			name: 'updaterate_b_propagation_beginning_date',
			type: 'dateTime',
			default: '',
			description: 'Must be set if propagation option includes updating contracts. Existing relationships using this rate will use the new rate details beginning on this date. This can be a future or past date. This does not affect existing draft or published invoices.',
		},
		{
			displayName: 'Propagation Option',
			name: 'updaterate_b_propagation_option',
			type: 'options',
			default: 'contracts_and_helper_prices',
			options: [
				{
					name: 'Contracts And Helper Prices',
					value: 'contracts_and_helper_prices',
				},
				{
					name: 'Contracts And Helper Prices All',
					value: 'contracts_and_helper_prices_all',
				},
				{
					name: 'Helper Prices',
					value: 'helper_prices',
				},
			],
			description: 'Must be set when updating the suggested price. Controls how the suggested price is propagated through the graph. The propagation can take up to 30 minutes.',
		},
		{
			displayName: 'Provider Travel External ID',
			name: 'updaterate_b_provider_travel_external_id',
			type: 'string',
			default: '',
			description: 'E.g. NDIS support code.',
		},
		{
			displayName: 'Public Holiday',
			name: 'updaterate_b_public_holiday',
			type: 'boolean',
			default: false,
			description: 'Whether this rate applies to public holidays. This value will override the applicable days field.',
		},
		{
			displayName: 'Quantity Type',
			name: 'updaterate_b_quantity_type',
			type: 'options',
			default: 'per_hour',
			options: [
				{
					name: 'Per Hour',
					value: 'per_hour',
				},
				{
					name: 'Per Visit',
					value: 'per_visit',
				},
			],
			description: 'Whether this rate is charged per hour or per visit',
		},
		{
			displayName: 'Registered Tax ID',
			name: 'updaterate_b_registered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are registered for tax',
		},
		{
			displayName: 'Service ID',
			name: 'updaterate_b_service_id',
			type: 'number',
			default: 0,
			description: 'Sets the service ID',
		},
		{
			displayName: 'Suggested Price Cents',
			name: 'updaterate_b_suggested_price_cents',
			type: 'number',
			default: 0,
			description: 'The suggested price is set as cents, not dollars. To set the suggested price to $250 you would give 25000 as the value. The suggested price becomes the default price for worker and client/visit rates.',
		},
		{
			displayName: 'Unregistered Tax ID',
			name: 'updaterate_b_unregistered_tax_id',
			type: 'number',
			default: 0,
			description: 'The tax ID that specifies how this rate will be taxed for helpers who are unregistered for tax',
		},
		{
			displayName: 'Visit Duration Range Begin',
			name: 'updaterate_b_visit_duration_range_begin',
			type: 'number',
			default: 0,
			description: 'Sets the visit Duration Range Begin',
		},
		{
			displayName: 'Visit Duration Range End',
			name: 'updaterate_b_visit_duration_range_end',
			type: 'number',
			default: 0,
			description: 'Sets the visit Duration Range End',
		},
		{
			displayName: 'Visit Duration Range Inclusive',
			name: 'updaterate_b_visit_duration_range_inclusive',
			type: 'boolean',
			default: false,
			description: 'Whether to set the visit Duration Range Inclusive',
		},
		],
	},
];
