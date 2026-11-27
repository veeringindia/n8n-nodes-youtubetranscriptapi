import {
	NodeConnectionTypes,
	NodeApiError,
	type IDataObject,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
	type IPollFunctions,
	type JsonObject,
} from 'n8n-workflow';

type LatestVideo = IDataObject & { videoId?: string };

/** How many video IDs to remember per channel, so a reshuffled feed never re-fires. */
const SEEN_LIMIT = 100;

export class YouTubeTranscriptApiTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'YouTubeTranscriptAPI Trigger',
		name: 'youTubeTranscriptApiTrigger',
		icon: {
			light: 'file:../YouTubeTranscriptApi/youTubeTranscriptApi.svg',
			dark: 'file:../YouTubeTranscriptApi/youTubeTranscriptApi.dark.svg',
		},
		group: ['trigger'],
		version: 1,
		subtitle: '={{"New video on " + $parameter["channel"]}}',
		description: 'Starts the workflow when a YouTube channel posts a new video',
		defaults: {
			name: 'YouTubeTranscriptAPI Trigger',
		},
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'youTubeTranscriptApiApi', required: true }],
		properties: [
			{
				displayName:
					'Checking a channel is free. It needs at least 1 credit on the account; add a Get Transcript step to read each new video (1 credit each).',
				name: 'notice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Channel',
				name: 'channel',
				type: 'string',
				required: true,
				default: '',
				placeholder: '@TED',
				description: 'A @handle, a channel URL or a UC… channel ID',
			},
		],
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const channel = (this.getNodeParameter('channel') as string).trim();
		const staticData = this.getWorkflowStaticData('node') as { channel?: string; seen?: string[] };

		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'youTubeTranscriptApiApi',
				{
					method: 'GET',
					url: 'https://youtubetranscriptapi.com/api/v2/youtube/channel/latest',
					qs: { channel },
					json: true,
					timeout: 60000,
				},
			)) as IDataObject;
		} catch (error) {
			throw new NodeApiError(this.getNode(), error as JsonObject);
		}

		const videos = ((response.results as LatestVideo[] | undefined) ?? []).filter(
			(v) => typeof v.videoId === 'string',
		);

		// "Fetch Test Event": show the newest video so the next nodes can be mapped.
		if (this.getMode() === 'manual') {
			return videos.length ? [this.helpers.returnJsonArray(videos.slice(0, 1))] : null;
		}

		const ids = videos.map((v) => v.videoId as string);

		// First check, or the channel was changed: remember what's there, fire nothing.
		if (!staticData.seen || staticData.channel !== channel) {
			staticData.channel = channel;
			staticData.seen = ids.slice(0, SEEN_LIMIT);
			return null;
		}

		const seen = new Set(staticData.seen);
		const fresh = videos.filter((v) => !seen.has(v.videoId as string));
		staticData.seen = [...ids, ...staticData.seen.filter((id) => !ids.includes(id))].slice(0, SEEN_LIMIT);

		if (!fresh.length) return null;
		// Oldest first, so the workflow handles uploads in the order they were posted.
		return [this.helpers.returnJsonArray(fresh.reverse())];
	}
}
