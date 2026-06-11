import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Ondemandscanning Projects Locations Operations Delete",
					"value": "Ondemandscanning Projects Locations Operations Delete",
					"action": "Ondemandscanning Projects Locations Operations Delete",
					"description": "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Operations Get",
					"value": "Ondemandscanning Projects Locations Operations Get",
					"action": "Ondemandscanning Projects Locations Operations Get",
					"description": "Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Operations List",
					"value": "Ondemandscanning Projects Locations Operations List",
					"action": "Ondemandscanning Projects Locations Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Operations Cancel",
					"value": "Ondemandscanning Projects Locations Operations Cancel",
					"action": "Ondemandscanning Projects Locations Operations Cancel",
					"description": "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Operations Wait",
					"value": "Ondemandscanning Projects Locations Operations Wait",
					"action": "Ondemandscanning Projects Locations Operations Wait",
					"description": "Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned. If the timeout specified is greater than the default HTTP/RPC timeout, the HTTP/RPC timeout is used. If the server does not support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Note that this method is on a best-effort basis. It may return the latest state before the specified timeout (including immediately), meaning even an immediate response is no guarantee that the operation is done.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:wait"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Scans Analyze Packages",
					"value": "Ondemandscanning Projects Locations Scans Analyze Packages",
					"action": "Ondemandscanning Projects Locations Scans Analyze Packages",
					"description": "Initiates an analysis of the provided packages.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/scans:analyzePackages"
						}
					}
				},
				{
					"name": "Ondemandscanning Projects Locations Scans Vulnerabilities List",
					"value": "Ondemandscanning Projects Locations Scans Vulnerabilities List",
					"action": "Ondemandscanning Projects Locations Scans Vulnerabilities List",
					"description": "Lists vulnerabilities resulting from a successfully completed scan.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/vulnerabilities"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Get"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be cancelled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:wait",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to wait on.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"description": "The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/scans:analyzePackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Analyze Packages"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent of the resource for which analysis is requested. Format: projects/[project_name]/locations/[location]",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Analyze Packages"
					]
				}
			}
		},
		{
			"displayName": "Packages",
			"name": "packages",
			"type": "json",
			"default": "[\n  {\n    \"binary\": {},\n    \"dependencyChain\": [\n      {}\n    ],\n    \"fileLocation\": [\n      {}\n    ],\n    \"maintainer\": {},\n    \"patchedCve\": [\n      null\n    ]\n  }\n]",
			"description": "The packages to analyze.",
			"routing": {
				"send": {
					"property": "packages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Analyze Packages"
					]
				}
			}
		},
		{
			"displayName": "Resource Uri",
			"name": "resourceUri",
			"type": "string",
			"default": "",
			"description": "Required. The resource URI of the container image being scanned.",
			"routing": {
				"send": {
					"property": "resourceUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Analyze Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/vulnerabilities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Vulnerabilities List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent of the collection of Vulnerabilities being requested. Format: projects/[project_name]/locations/[location]/scans/[scan_id]",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Vulnerabilities List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The number of vulnerabilities to retrieve.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Vulnerabilities List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The page token, resulting from a previous call to ListVulnerabilities.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Ondemandscanning Projects Locations Scans Vulnerabilities List"
					]
				}
			}
		},
];
