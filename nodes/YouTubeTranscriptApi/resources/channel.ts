import type { INodeProperties } from 'n8n-workflow';

const showForChannel = { resource: ['channel'] };

const splitResults = {
	output: {
		postReceive: [{ type: 'rootProperty' as const, properties: { property: 'results' } }],
	},
};

export const channelDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForChannel },
		options: [
			{
				name: 'Get Latest Videos',
				value: 'latest',
				action: 'Get the latest videos of a channel',
				description:
					'The 15 most recent uploads, newest first, with publish date and description. Free (needs at least 1 credit on the account).',
				routing: {
					request: { method: 'GET', url: '/youtube/channel/latest' },
					...splitResults,
				},
			},
			{
				name: 'Get Videos',
				value: 'videos',
				action: 'Get up to 100 videos of a channel',
				description: 'Up to the 100 most recent uploads with title, length and views. 20 credits.',
				routing: {
					request: { method: 'GET', url: '/youtube/channel/videos' },
					...splitResults,
				},
			},
			{
				name: 'Resolve',
				value: 'resolve',
				action: 'Resolve a channel handle to its ID',
				description:
					'Turn a @handle or channel URL into its UC… channel ID. Free (needs at least 1 credit on the account).',
				routing: {
					request: { method: 'GET', url: '/youtube/channel/resolve' },
				},
			},
			{
				name: 'Search Videos',
				value: 'search',
				action: 'Search the videos of a channel',
				description: 'Find videos inside one channel by keyword. 1 credit per search.',
				routing: {
					request: { method: 'GET', url: '/youtube/channel/search' },
					...splitResults,
				},
			},
		],
		default: 'latest',
	},
	{
		displayName: 'Channel',
		name: 'channel',
		type: 'string',
		required: true,
		default: '',
		placeholder: '@TED',
		description: 'A @handle, a channel URL or a UC… channel ID',
		displayOptions: { show: { resource: ['channel'], operation: ['latest', 'videos', 'search'] } },
		routing: { send: { type: 'query', property: 'channel' } },
	},
	{
		displayName: 'Channel',
		name: 'input',
		type: 'string',
		required: true,
		default: '',
		placeholder: '@TED',
		description: 'A @handle, a channel URL or a UC… channel ID',
		displayOptions: { show: { resource: ['channel'], operation: ['resolve'] } },
		routing: { send: { type: 'query', property: 'input' } },
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'interview',
		description: 'What to search for in this channel, 1–200 characters',
		displayOptions: { show: { resource: ['channel'], operation: ['search'] } },
		routing: { send: { type: 'query', property: 'q' } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 50 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['channel'], operation: ['search'] } },
		routing: { send: { type: 'query', property: 'limit' } },
	},
];
