import type { INodeProperties } from 'n8n-workflow';

const showForTranscript = { resource: ['transcript'] };
const showForGet = { resource: ['transcript'], operation: ['get'] };

export const transcriptDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForTranscript },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get the transcript of a video',
				description:
					'Get the captions of a public YouTube video as JSON segments or plain text. 1 credit, charged only on success.',
				routing: {
					request: {
						method: 'GET',
						url: '/youtube/transcript',
					},
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Video',
		name: 'videoUrl',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
		description: 'A YouTube video URL (youtube.com, youtu.be or Shorts) or an 11-character video ID',
		displayOptions: { show: showForGet },
		routing: {
			send: { type: 'query', property: 'video_url' },
		},
	},
	{
		displayName: 'Output Format',
		name: 'format',
		type: 'options',
		default: 'text',
		description: 'Plain text is easiest to pass to an AI model; JSON segments keep each caption separate',
		displayOptions: { show: showForGet },
		options: [
			{
				name: 'Plain Text',
				value: 'text',
				description: 'The whole transcript as one string',
			},
			{
				name: 'JSON Segments',
				value: 'json',
				description: 'An array of captions, each with text, start and duration',
			},
		],
		routing: {
			send: { type: 'query', property: 'format' },
		},
	},
	{
		displayName: 'Include Timestamps',
		name: 'includeTimestamp',
		type: 'boolean',
		default: false,
		description:
			'Whether to include start times: a start and duration on each JSON segment, or a [4.12s] marker before each line of plain text',
		displayOptions: { show: showForGet },
		routing: {
			send: { type: 'query', property: 'include_timestamp', value: '={{ $value ? "true" : "false" }}' },
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showForGet },
		options: [
			{
				displayName: 'Include Video Details',
				name: 'sendMetadata',
				type: 'boolean',
				default: false,
				description: 'Whether to add the title, channel name, channel URL and thumbnail',
				routing: {
					send: { type: 'query', property: 'send_metadata', value: '={{ $value ? "true" : "false" }}' },
				},
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: 'en',
				placeholder: 'en',
				description:
					'Preferred caption language code, such as en, es or de. If the video has no track in it, another one may come back; the language field in the output says which.',
				routing: {
					send: { type: 'query', property: 'language' },
				},
			},
		],
	},
];
