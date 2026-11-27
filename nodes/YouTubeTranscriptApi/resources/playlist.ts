import type { INodeProperties } from 'n8n-workflow';

const showForPlaylist = { resource: ['playlist'] };

export const playlistDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForPlaylist },
		options: [
			{
				name: 'Get Videos',
				value: 'videos',
				action: 'Get the videos of a playlist',
				description: 'Up to 100 videos of a public playlist, with title, channel, length and position. 20 credits.',
				routing: {
					request: { method: 'GET', url: '/youtube/playlist/videos' },
					output: {
						postReceive: [{ type: 'rootProperty', properties: { property: 'results' } }],
					},
				},
			},
		],
		default: 'videos',
	},
	{
		displayName: 'Playlist',
		name: 'playlist',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'https://www.youtube.com/playlist?list=PL…',
		description: 'A playlist ID (PL…, UU… and others) or any URL with one in its list= parameter',
		displayOptions: { show: showForPlaylist },
		routing: { send: { type: 'query', property: 'playlist' } },
	},
];
