namespace Terrasoft.Configuration
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Globalization;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;

	#region Class: SQUYachtSizeClassifierSchema

	/// <exclude/>
	public class SQUYachtSizeClassifierSchema : Terrasoft.Core.SourceCodeSchema
	{

		#region Constructors: Public

		public SQUYachtSizeClassifierSchema(SourceCodeSchemaManager sourceCodeSchemaManager)
			: base(sourceCodeSchemaManager) {
		}

		public SQUYachtSizeClassifierSchema(SQUYachtSizeClassifierSchema source)
			: base( source) {
		}

		#endregion

		#region Methods: Protected

		protected override void InitializeProperties() {
			base.InitializeProperties();
			UId = new Guid("5c550d12-cd61-44df-85c7-d3771b32b705");
			Name = "SQUYachtSizeClassifier";
			ParentSchemaUId = new Guid("50e3acc0-26fc-4237-a095-849a1d534bd3");
			CreatedInPackageId = new Guid("4aa6284e-2ab0-43d9-97d9-f9c4efac0078");
			ZipBody = new byte[] { 31,139,8,0,0,0,0,0,4,0,109,142,49,11,194,64,12,133,247,66,255,67,166,162,139,136,184,149,186,56,9,58,72,117,112,188,30,105,27,168,185,114,151,27,84,250,223,237,217,98,11,154,37,201,227,125,121,97,117,71,215,42,141,112,65,107,149,51,165,172,246,134,75,170,188,85,66,134,227,232,21,71,208,87,235,139,134,52,56,233,101,13,186,81,206,65,126,190,222,148,174,37,167,39,238,131,66,37,161,29,252,35,54,67,181,97,39,64,44,144,251,22,237,35,144,39,226,35,114,37,53,100,176,217,166,113,244,67,141,129,133,49,13,28,220,68,46,194,161,230,195,46,39,104,150,26,202,162,120,203,163,13,118,176,134,36,249,110,217,191,63,210,233,64,55,140,125,235,222,25,169,145,71,39,1,0,0 };
		}

		#endregion

		#region Methods: Public

		public override void GetParentRealUIds(Collection<Guid> realUIds) {
			base.GetParentRealUIds(realUIds);
			realUIds.Add(new Guid("5c550d12-cd61-44df-85c7-d3771b32b705"));
		}

		#endregion

	}

	#endregion

}

