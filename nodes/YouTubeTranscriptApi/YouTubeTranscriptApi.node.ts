import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { channelDescription } from './resources/channel';
import { playlistDescription } from './resources/playlist';
import { searchDescription } from './resources/search';
import { transcriptDescription } from './resources/transcript';

export class YouTubeTranscriptApi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'YouTubeTranscriptAPI',
		name: 'youTubeTranscriptApi',
		icon: { light: 'file:youTubeTranscriptApi.svg', dark: 'file:youTubeTranscriptApi.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Get YouTube transcripts, search YouTube and list channel and playlist videos with YouTubeTranscriptAPI',
		defaults: {
			name: 'YouTubeTranscriptAPI',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'youTubeTranscriptApiApi', required: true }],
		requestDefaults: {
			baseURL: 'https://youtubetranscriptapi.com/api/v2',
			headers: {
				Accept: 'application/json',
			},
			// A transcript not fetched before can take 10–30 seconds.
			timeout: 120000,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Channel', value: 'channel' },
					{ name: 'Playlist', value: 'playlist' },
					{ name: 'Search', value: 'search' },
					{ name: 'Transcript', value: 'transcript' },
				],
				default: 'transcript',
			},
			...transcriptDescription,
			...searchDescription,
			...channelDescription,
			...playlistDescription,
			...accountDescription,
		],
	};
}
