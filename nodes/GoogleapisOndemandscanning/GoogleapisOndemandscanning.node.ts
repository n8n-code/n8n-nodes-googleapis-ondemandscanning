import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class GoogleapisOndemandscanning implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Ondemandscanning',
		name: 'N8nDevGoogleapisOndemandscanning',
		icon: { light: 'file:./googleapis-ondemandscanning.svg', dark: 'file:./googleapis-ondemandscanning.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Container image vulnerability scanning service',
		defaults: { name: 'Googleapis Ondemandscanning' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisOndemandscanningApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
		],
	};
}
