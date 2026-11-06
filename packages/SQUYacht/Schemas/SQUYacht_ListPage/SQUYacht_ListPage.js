define("SQUYacht_ListPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "MenuItem_ImportFromExcel",
				"values": {
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "SQUYacht"
						}
					}
				}
			},
			{
				"operation": "merge",
				"name": "FolderTree",
				"values": {
					"rootSchemaName": "SQUYacht"
				}
			},
			{
				"operation": "merge",
				"name": "DataTable",
				"values": {
					"columns": [
						{
							"id": "f252f581-0ccf-44ac-b7c9-c00df2ad9919",
							"code": "PDS_SQUName",
							"caption": "#ResourceString(PDS_SQUName)#",
							"dataValueType": 1,
							"width": 155.99609375,
							"sticky": true
						},
						{
							"id": "1cac839e-13af-e0ff-4b60-2b53c43cd119",
							"code": "PDS_SQUStatus",
							"caption": "#ResourceString(PDS_SQUStatus)#",
							"dataValueType": 10,
							"width": 153
						},
						{
							"id": "6472c887-e8bc-d40c-5c19-7d8e74b2d688",
							"code": "PDS_SQUManager",
							"caption": "#ResourceString(PDS_SQUManager)#",
							"dataValueType": 10,
							"width": 166
						},
						{
							"id": "445f53d8-5b91-0dce-41ca-99ffa2e6cebf",
							"code": "PDS_SQUYachtNumber",
							"caption": "#ResourceString(PDS_SQUYachtNumber)#",
							"dataValueType": 27
						},
						{
							"id": "2c176f62-0f0b-581b-855f-78acce22c3c6",
							"code": "PDS_SQUYachtRentalSQUParentYacht_SQURentalAmount_xmfhskx",
							"caption": "#ResourceString(PDS_SQUYachtRentalSQUParentYacht_SQURentalAmount_xmfhskx)#",
							"dataValueType": 32
						}
					],
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						},
						"editable": {
							"enable": true,
							"itemsCreation": true,
							"floatingEditPanel": true
						},
						"header": {
							"visible": true
						},
						"columns": {
							"dragAndDrop": true,
							"resizing": true,
							"sorting": true,
							"adding": false
						}
					},
					"visible": true
				}
			},
			{
				"operation": "merge",
				"name": "Dashboards",
				"values": {
					"_designOptions": {
						"entitySchemaName": "SQUYacht",
						"dependencies": [
							{
								"attributePath": "Id",
								"relationPath": "PDS.Id"
							}
						],
						"filters": []
					}
				}
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Items",
					"viewModelConfig",
					"attributes"
				],
				"values": {
					"PDS_SQUName": {
						"modelConfig": {
							"path": "PDS.SQUName"
						}
					},
					"PDS_SQUStatus": {
						"modelConfig": {
							"path": "PDS.SQUStatus"
						}
					},
					"PDS_SQUManager": {
						"modelConfig": {
							"path": "PDS.SQUManager"
						}
					},
					"PDS_SQUYachtNumber": {
						"modelConfig": {
							"path": "PDS.SQUYachtNumber"
						}
					},
					"PDS_SQUYachtRentalSQUParentYacht_SQURentalAmount_xmfhskx": {
						"modelConfig": {
							"path": "PDS.SQUYachtRentalSQUParentYacht_SQURentalAmount_xmfhskx"
						}
					}
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"dataSources",
					"PDS",
					"config"
				],
				"values": {
					"entitySchemaName": "SQUYacht",
					"attributes": {
						"SQUName": {
							"path": "SQUName"
						},
						"SQUStatus": {
							"path": "SQUStatus"
						},
						"SQUManager": {
							"path": "SQUManager"
						},
						"SQUYachtNumber": {
							"path": "SQUYachtNumber"
						},
						"SQUYachtRentalSQUParentYacht_SQURentalAmount_xmfhskx": {
							"type": "Aggregation",
							"path": "[SQUYachtRental:SQUParentYacht].SQURentalAmount",
							"aggregationConfig": {
								"aggregationFunction": "Sum"
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});