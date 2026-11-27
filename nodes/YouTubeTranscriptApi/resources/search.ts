import type { INodeProperties } from 'n8n-workflow';

const showForSearch = { resource: ['search'] };

/** Each result becomes its own n8n item. */
const splitResults = {
	output: {
		postReceive: [{ type: 'rootProperty' as const, properties: { property: 'results' } }],
	},
};

export const searchDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForSearch },
		options: [
			{
				name: 'Search Channels',
				value: 'channels',
				action: 'Search for channels',
				description: 'Find channels by keyword, with handle and subscriber count. 4 credits per search.',
				routing: {
					request: { method: 'GET', url: '/youtube/search', qs: { type: 'channel' } },
					...splitResults,
				},
			},
			{
				name: 'Search Videos',
				value: 'videos',
				action: 'Search for videos',
				description: 'Find videos by keyword, with title, channel, length and views. 4 credits per search.',
				routing: {
					request: { method: 'GET', url: '/youtube/search', qs: { type: 'video' } },
					...splitResults,
				},
			},
		],
		default: 'videos',
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'python tutorial',
		description: 'What to search for, 1–200 characters',
		displayOptions: { show: showForSearch },
		routing: { send: { type: 'query', property: 'q' } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 50 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: showForSearch },
		routing: { send: { type: 'query', property: 'limit' } },
	},
];
