import type { INodeProperties } from 'n8n-workflow';

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Get Credits',
				value: 'credits',
				action: 'Get the plan and credit balance',
				description: 'The plan and the credits left on this API key. Free.',
				routing: {
					request: { method: 'GET', url: '/account/whoami' },
				},
			},
		],
		default: 'credits',
	},
];
