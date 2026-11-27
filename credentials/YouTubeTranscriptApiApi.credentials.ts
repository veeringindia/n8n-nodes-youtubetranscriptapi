import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class YouTubeTranscriptApiApi implements ICredentialType {
	name = 'youTubeTranscriptApiApi';

	displayName = 'YouTubeTranscriptAPI API';

	icon: Icon = {
		light: 'file:../nodes/YouTubeTranscriptApi/youTubeTranscriptApi.svg',
		dark: 'file:../nodes/YouTubeTranscriptApi/youTubeTranscriptApi.dark.svg',
	};

	documentationUrl =
		'https://github.com/veeringindia/n8n-nodes-youtubetranscriptapi?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Create a key in your YouTubeTranscriptAPI dashboard under API keys. New accounts get 100 free credits.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// Free: returns the key's plan and balance, never charges a credit.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://youtubetranscriptapi.com/api/v2',
			url: '/account/whoami',
		},
	};
}
