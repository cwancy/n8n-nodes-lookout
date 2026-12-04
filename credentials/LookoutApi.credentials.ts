import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LookoutApi implements ICredentialType {
	name = 'lookoutApi';

	displayName = 'Lookout API';

	icon: Icon = { light: 'file:../icons/lookout.svg', dark: 'file:../icons/lookout.dark.svg' };

	documentationUrl = 'https://developers.thelookoutway.com/docs/overview';

	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: '',
			placeholder: 'https://api.thelookoutapp.com/api/12345/',
			required: true,
			description:
				'The base URL shown in the API Details panel in Lookout, including your company ID',
		},
		{
			displayName: 'API Identifier',
			name: 'apiIdentifier',
			type: 'string',
			default: '',
			required: true,
			description: 'The API identifier of the API key created in Lookout',
		},
		{
			displayName: 'API Secret',
			name: 'apiSecret',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'The API secret of the API key created in Lookout',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiIdentifier}}:{{$credentials.apiSecret}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/me',
			method: 'GET',
		},
		rules: [
			{
				type: 'responseCode',
				properties: {
					value: 401,
					message: 'Authentication failed. Check the API identifier and API secret.',
				},
			},
			{
				type: 'responseCode',
				properties: {
					value: 404,
					message:
						'Company not found. Check that the base URL includes your company ID, for example https://api.thelookoutapp.com/api/12345/',
				},
			},
		],
	};
}
