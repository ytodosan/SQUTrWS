namespace Terrasoft.Configuration
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Globalization;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;

	#region Class: SQUYachtEventsSchema

	/// <exclude/>
	public class SQUYachtEventsSchema : Terrasoft.Core.SourceCodeSchema
	{

		#region Constructors: Public

		public SQUYachtEventsSchema(SourceCodeSchemaManager sourceCodeSchemaManager)
			: base(sourceCodeSchemaManager) {
		}

		public SQUYachtEventsSchema(SQUYachtEventsSchema source)
			: base( source) {
		}

		#endregion

		#region Methods: Protected

		protected override void InitializeProperties() {
			base.InitializeProperties();
			UId = new Guid("01459bfc-d159-4ea8-9e19-d8c68a73eaa7");
			Name = "SQUYachtEvents";
			ParentSchemaUId = new Guid("50e3acc0-26fc-4237-a095-849a1d534bd3");
			CreatedInPackageId = new Guid("4aa6284e-2ab0-43d9-97d9-f9c4efac0078");
			ZipBody = new byte[] { 31,139,8,0,0,0,0,0,4,0,141,82,193,110,219,48,12,189,251,43,8,159,108,32,16,182,107,179,21,88,130,108,40,80,180,91,237,12,40,134,29,20,153,113,84,88,146,33,201,233,178,33,255,62,74,74,179,56,233,176,241,100,145,143,143,124,207,212,92,161,235,185,64,168,209,90,238,204,218,179,185,209,107,217,14,150,123,105,116,246,43,3,138,193,73,221,66,181,115,30,213,244,36,115,218,165,148,209,127,171,89,100,11,237,165,151,232,254,3,194,22,91,212,254,128,252,22,179,187,152,186,149,180,128,70,91,84,98,131,138,223,209,246,240,30,242,234,203,242,145,139,141,207,203,239,177,165,31,86,157,20,32,58,238,28,196,202,43,28,112,5,51,238,240,149,74,228,72,186,79,216,204,150,150,149,13,194,214,200,6,238,117,197,183,36,161,48,171,39,20,30,28,234,6,237,4,18,221,12,215,164,39,146,126,176,173,3,44,143,108,127,120,67,172,104,3,118,228,122,33,193,114,58,66,37,82,216,5,37,164,183,72,239,50,193,199,208,6,133,84,188,131,222,74,17,188,137,61,236,19,250,122,215,99,51,55,221,160,244,87,222,13,248,238,128,188,46,130,125,159,3,60,63,27,43,215,80,36,158,107,120,251,38,68,57,170,143,165,132,64,118,227,230,92,11,236,176,161,225,222,14,56,205,46,80,206,219,240,243,233,242,28,111,177,70,213,119,220,135,101,53,62,195,173,17,188,147,63,249,170,195,42,226,138,36,97,233,208,210,101,106,50,155,206,146,61,160,51,131,21,132,49,150,72,38,23,67,66,28,15,35,221,83,62,129,252,130,222,177,104,199,141,171,141,153,201,54,189,242,146,213,230,48,190,252,167,2,218,60,37,216,71,99,21,247,197,153,50,26,75,246,1,249,7,139,229,195,185,203,33,252,198,154,231,40,127,241,67,96,31,20,190,144,156,161,247,217,248,107,159,237,127,3,11,229,110,219,196,3,0,0 };
		}

		protected override void InitializeLocalizableStrings() {
			base.InitializeLocalizableStrings();
			SetLocalizableStringsDefInheritance();
			LocalizableStrings.Add(CreateValueIsTooBigLocalizableString());
		}

		protected virtual SchemaLocalizableString CreateValueIsTooBigLocalizableString() {
			SchemaLocalizableString localizableString = new SchemaLocalizableString() {
				UId = new Guid("161a7210-164a-ec20-9b62-b6f5c5b81878"),
				Name = "ValueIsTooBig",
				CreatedInPackageId = new Guid("4aa6284e-2ab0-43d9-97d9-f9c4efac0078"),
				CreatedInSchemaUId = new Guid("01459bfc-d159-4ea8-9e19-d8c68a73eaa7"),
				ModifiedInSchemaUId = new Guid("01459bfc-d159-4ea8-9e19-d8c68a73eaa7")
			};
			return localizableString;
		}

		#endregion

		#region Methods: Public

		public override void GetParentRealUIds(Collection<Guid> realUIds) {
			base.GetParentRealUIds(realUIds);
			realUIds.Add(new Guid("01459bfc-d159-4ea8-9e19-d8c68a73eaa7"));
		}

		#endregion

	}

	#endregion

}

