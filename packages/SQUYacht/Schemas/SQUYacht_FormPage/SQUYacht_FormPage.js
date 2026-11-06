define("SQUYacht_FormPage", /**SCHEMA_DEPS*/["@creatio-devkit/common"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto",
					"allowToggleClose": true
				}
			},
			{
				"operation": "merge",
				"name": "GeneralInfoTab",
				"values": {
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "remove",
				"name": "GeneralInfoTabContainer"
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "SQUYacht"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "7b112001-e2d4-4d8a-ab98-92a12f5c1e9a",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "Button_Actions",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_Actions_caption)#",
					"color": "outline",
					"disabled": false,
					"size": "large",
					"iconPosition": "left-icon",
					"visible": true,
					"icon": "actions-button-icon",
					"menuItems": [],
					"clickMode": "menu"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_9y23nva",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_9y23nva_caption)#",
					"visible": true,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "SQUYachtAvgPrice",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					}
				},
				"parentName": "Button_Actions",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_YachtService",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_YachtService_caption)#",
					"visible": true,
					"clicked": {
						"request": "SQU.RunWebServiceRequest"
					}
				},
				"parentName": "Button_Actions",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_PushMe",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_PushMe_caption)#",
					"color": "outline",
					"disabled": false,
					"size": "large",
					"iconPosition": "left-icon",
					"visible": true,
					"icon": "copilot-rewrite-friendly-icon",
					"clicked": {
						"request": "SQU.PushButtonRequest"
					},
					"clickMode": "default"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "SQUName",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.SQUName",
					"control": "$SQUName",
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberInput_fce5iz7",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_SQUPrice_n9p2u6j",
					"control": "$PDS_SQUPrice_n9p2u6j",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NumberInput_cybw0da",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_SQUTicketPrice_dr7p5tb",
					"control": "$PDS_SQUTicketPrice_dr7p5tb",
					"readonly": true,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"visible": false
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Input_aebhmw9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_SQUYachtNumber_vnysszr",
					"control": "$PDS_SQUYachtNumber_vnysszr",
					"placeholder": "",
					"tooltip": "",
					"readonly": true,
					"multiline": false,
					"labelPosition": "auto",
					"visible": true
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_3gse9md",
				"values": {
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"fitContent": true,
					"visible": true,
					"alignItems": "stretch",
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberInput_sbnhkqt",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_SQUCrewCount_7uoqbv6",
					"control": "$PDS_SQUCrewCount_7uoqbv6",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberInput_dvemb50",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_SQUPassengerCount_z06vlgj",
					"control": "$PDS_SQUPassengerCount_z06vlgj",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NumberInput_e3nucrm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_SQULength_i9qg1n8",
					"control": "$PDS_SQULength_i9qg1n8",
					"readonly": false,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ComboBox_lm1a8ed",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_SQUCaptain_nwjuclw",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "#ResourceString(ComboBox_lm1a8ed_tooltip)#",
					"control": "$PDS_SQUCaptain_nwjuclw",
					"visible": true,
					"readonly": false,
					"placeholder": "#ResourceString(ComboBox_lm1a8ed_placeholder)#",
					"valueDetails": null
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "addRecord_wr9663k",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_wr9663k_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_lm1a8ed",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_cloe3pm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_SQUDriveType_zu9ibfv",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_SQUDriveType_zu9ibfv",
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "addRecord_jcsi88q",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_jcsi88q_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_cloe3pm",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EmailInput_CapsEmail",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.EmailInput",
					"label": "$Resources.Strings.PDS_SQUCaptainEmail_fyn3ocm",
					"control": "$PDS_SQUCaptainEmail_fyn3ocm",
					"labelPosition": "auto",
					"placeholder": "",
					"tooltip": "",
					"needHandleSave": false,
					"caption": "#ResourceString(EmailInput_CapsEmail_caption)#",
					"readonly": true
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ComboBox_h03944g",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_SQUStatus_ztu4clj",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_SQUStatus_ztu4clj",
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "addRecord_bvjy4ay",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_bvjy4ay_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_h03944g",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_m87ghwk",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_SQUManager_f0lt5wl",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_SQUManager_f0lt5wl",
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "addRecord_4xttwz6",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_4xttwz6_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_m87ghwk",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_b522xns",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_SQUComment_vz6w3zw",
					"control": "$PDS_SQUComment_vz6w3zw",
					"placeholder": "",
					"tooltip": "",
					"readonly": false,
					"multiline": true,
					"labelPosition": "auto",
					"visible": true
				},
				"parentName": "GridContainer_3gse9md",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "MultiSelect_Categories",
				"values": {
					"type": "crt.MultiSelect",
					"label": "#ResourceString(MultiSelect_Categories_label)#",
					"recordId": "$Id",
					"recordRelationColumnName": "SQUYacht",
					"selectSchemaName": "SQUCategoryInYacht",
					"selectColumnName": "SQUCategory",
					"visible": true,
					"labelPosition": "auto",
					"placeholder": "",
					"tooltip": "",
					"required": false
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabContainer_apw828z",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_apw828z_caption)#",
					"iconPosition": "only-text",
					"visible": true
				},
				"parentName": "Tabs",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FlexContainer_d6ygey0",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"wrap": "wrap",
					"items": [],
					"fitContent": true
				},
				"parentName": "TabContainer_apw828z",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_AddRental",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_AddRental_caption)#",
					"color": "outline",
					"disabled": false,
					"size": "large",
					"iconPosition": "left-icon",
					"visible": true,
					"icon": "add-button-icon",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "SQUYachtRental",
							"defaultValues": [
								{
									"attributeName": "SQUParentYacht",
									"value": "$Id"
								}
							]
						}
					},
					"clickMode": "default"
				},
				"parentName": "FlexContainer_d6ygey0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_Add3Rentals",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_Add3Rentals_caption)#",
					"color": "outline",
					"disabled": false,
					"size": "large",
					"iconPosition": "left-icon",
					"visible": true,
					"icon": "add-button-icon",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "SQUYachtRental3Inserts",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					},
					"clickMode": "default"
				},
				"parentName": "FlexContainer_d6ygey0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_jxo66i7",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": null
					},
					"visible": true,
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"alignItems": "stretch"
				},
				"parentName": "TabContainer_apw828z",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DataGrid_1c0ad6x",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"row": 1,
						"rowSpan": 7
					},
					"type": "crt.DataGrid",
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						},
						"columns": {
							"sorting": false
						},
						"editable": {
							"enable": false,
							"itemsCreation": false,
							"floatingEditPanel": false
						}
					},
					"items": "$DataGrid_1c0ad6x",
					"primaryColumnName": "DataGrid_1c0ad6xDS_Id",
					"columns": [
						{
							"id": "66f11d5f-1c7c-0b88-c94b-dc3aed67d06c",
							"code": "DataGrid_1c0ad6xDS_SQURentalAmount",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQURentalAmount)#",
							"dataValueType": 32,
							"width": 165,
							"sticky": true
						},
						{
							"id": "c20d661a-072a-58ef-8f8d-c27c0ac7de29",
							"code": "DataGrid_1c0ad6xDS_SQUComment",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQUComment)#",
							"dataValueType": 28,
							"width": 212
						},
						{
							"id": "f673605d-0928-f013-6d85-d6d87b2ff9b1",
							"code": "DataGrid_1c0ad6xDS_SQURentalStart",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQURentalStart)#",
							"dataValueType": 8,
							"width": 143
						},
						{
							"id": "aba2a0ed-721c-e015-e703-7a4fe6916d54",
							"code": "DataGrid_1c0ad6xDS_SQURentalEnd",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQURentalEnd)#",
							"dataValueType": 8,
							"width": 134
						},
						{
							"id": "613bf6cd-c7cc-0022-d43d-35baf77e93a9",
							"code": "DataGrid_1c0ad6xDS_SQUCustomer",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQUCustomer)#",
							"dataValueType": 10
						},
						{
							"id": "c30b9bae-c23a-9d7c-62fb-934115c39602",
							"code": "DataGrid_1c0ad6xDS_SQUCharterAgent",
							"caption": "#ResourceString(DataGrid_1c0ad6xDS_SQUCharterAgent)#",
							"dataValueType": 10
						}
					],
					"placeholder": false,
					"visible": true,
					"fitContent": true
				},
				"parentName": "GridContainer_jxo66i7",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"SQUName": {
						"modelConfig": {
							"path": "PDS.SQUName"
						}
					},
					"PDS_SQUPrice_n9p2u6j": {
						"modelConfig": {
							"path": "PDS.SQUPrice"
						},
						"validators": {
							"MySuperValidator": {
								"type": "squ.YTValidator",
								"params": {
									"settingCode": "SQUYachtMinPrice",
									"message": "#ResourceString(PriceCannotBeLess)#"
								}
							}
						}
					},
					"PDS_SQUCrewCount_7uoqbv6": {
						"modelConfig": {
							"path": "PDS.SQUCrewCount"
						}
					},
					"PDS_SQUPassengerCount_z06vlgj": {
						"modelConfig": {
							"path": "PDS.SQUPassengerCount"
						}
					},
					"PDS_SQULength_i9qg1n8": {
						"modelConfig": {
							"path": "PDS.SQULength"
						}
					},
					"PDS_SQUCaptain_nwjuclw": {
						"modelConfig": {
							"path": "PDS.SQUCaptain"
						}
					},
					"PDS_SQUCaptain_nwjuclw_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_SQUManager_f0lt5wl": {
						"modelConfig": {
							"path": "PDS.SQUManager"
						}
					},
					"PDS_SQUManager_f0lt5wl_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_SQUDriveType_zu9ibfv": {
						"modelConfig": {
							"path": "PDS.SQUDriveType"
						}
					},
					"PDS_SQUDriveType_zu9ibfv_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_SQUStatus_ztu4clj": {
						"modelConfig": {
							"path": "PDS.SQUStatus"
						}
					},
					"PDS_SQUStatus_ztu4clj_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_SQUComment_vz6w3zw": {
						"modelConfig": {
							"path": "PDS.SQUComment"
						}
					},
					"PDS_SQUTicketPrice_dr7p5tb": {
						"modelConfig": {
							"path": "PDS.SQUTicketPrice"
						}
					},
					"PDS_SQUYachtNumber_vnysszr": {
						"modelConfig": {
							"path": "PDS.SQUYachtNumber"
						}
					},
					"PDS_SQUCaptainEmail_fyn3ocm": {
						"modelConfig": {
							"path": "PDS.SQUCaptainEmail_fyn3ocm"
						}
					},
					"DataGrid_1c0ad6x": {
						"isCollection": true,
						"modelConfig": {
							"path": "DataGrid_1c0ad6xDS",
							"sortingConfig": {
								"default": [
									{
										"direction": "asc",
										"columnName": "SQURentalStart"
									}
								]
							}
						},
						"viewModelConfig": {
							"attributes": {
								"DataGrid_1c0ad6xDS_SQURentalAmount": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQURentalAmount"
									}
								},
								"DataGrid_1c0ad6xDS_SQUComment": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQUComment"
									}
								},
								"DataGrid_1c0ad6xDS_SQURentalStart": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQURentalStart"
									}
								},
								"DataGrid_1c0ad6xDS_SQURentalEnd": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQURentalEnd"
									}
								},
								"DataGrid_1c0ad6xDS_SQUCustomer": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQUCustomer"
									}
								},
								"DataGrid_1c0ad6xDS_SQUCharterAgent": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.SQUCharterAgent"
									}
								},
								"DataGrid_1c0ad6xDS_Id": {
									"modelConfig": {
										"path": "DataGrid_1c0ad6xDS.Id"
									}
								}
							}
						}
					},
					"MultiSelect_Categories_List_Items_Predefined_Filter": {
						"value": null
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"DataGrid_1c0ad6xDS": [
							{
								"attributePath": "SQUParentYacht",
								"relationPath": "PDS.Id"
							}
						]
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "SQUYacht",
							"attributes": {
								"SQUCaptainEmail_fyn3ocm": {
									"path": "SQUCaptain.Email",
									"type": "ForwardReference"
								}
							}
						},
						"scope": "page"
					},
					"DataGrid_1c0ad6xDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "SQUYachtRental",
							"attributes": {
								"SQURentalAmount": {
									"path": "SQURentalAmount"
								},
								"SQUComment": {
									"path": "SQUComment"
								},
								"SQURentalStart": {
									"path": "SQURentalStart"
								},
								"SQURentalEnd": {
									"path": "SQURentalEnd"
								},
								"SQUCustomer": {
									"path": "SQUCustomer"
								},
								"SQUCharterAgent": {
									"path": "SQUCharterAgent"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "SQU.PushButtonRequest",
				/* Implementation of the custom query handler. */
				handler: async (request, next) => {
					console.log("Button works...");
					Terrasoft.showInformation("My button was pressed.");
					var price = await request.$context.PDS_SQUPrice_n9p2u6j;
					console.log("Price = " + price);
					request.$context.PDS_SQUComment_vz6w3zw = "comment from JS code!";
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			},
			{
				request: "SQU.RunWebServiceRequest",
				/* Implementation of the custom query handler. */
				handler: async (request, next) => {
					console.log("Run web service button works...");
					
					// get id from drive type lookup type object
					var typeObject = await request.$context.PDS_SQUDriveType_zu9ibfv;
					var driveTypeId = "";
					if (typeObject) {
						driveTypeId = typeObject.value;
					}
					/* Create an instance of the HTTP client from @creatio-devkit/common. */
					const httpClientService = new sdk.HttpClientService();
					/* Specify the URL to run web service method. */
					const baseUrl = Terrasoft.utils.uri.getConfigurationWebServiceBaseUrl();
					const transferName = "rest";
					const serviceName = "YachtService";
					const methodName = "GetMaxPriceByDriveTypeId";
					const endpoint = Terrasoft.combinePath(baseUrl, transferName, serviceName, methodName);
					
					//const endpoint = "http://y-todosan-nb.tscrm.com:40003/0/rest/YachtService/GetMaxPriceByDriveTypeId";
					/* Send a POST HTTP request. The HTTP client converts the response body from JSON to a JS object automatically. */
					var params = {
						driveTypeId: driveTypeId
					};
					const response = await httpClientService.post(endpoint, params);
					
					console.log("response max price = " + response.body.GetMaxPriceByDriveTypeIdResult);
					
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{
			"squ.YTValidator": {
				validator: function (config) {
					return async function (control) {
						let value = control.value;
						let setting = await new sdk.SysSettingsService().getByCode(config.settingCode);
						let minValue = setting.value;
						let valueIsCorrect = value >= minValue;
						var result;
						if (valueIsCorrect) {
							result = null;
						} else {
							result = {
								"squ.YTValidator": {
									message: config.message
								}
							};
						}
						return result;
					};
				},
				params: [
					{
						name: "settingCode"
					},
					{
						name: "message"
					}
				],
				async: true
			}
		}/**SCHEMA_VALIDATORS*/
	};
});