namespace Terrasoft.Core.Process
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Drawing;
	using System.Globalization;
	using System.Text;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;
	using Terrasoft.Core.DB;
	using Terrasoft.Core.Entities;
	using Terrasoft.Core.Process;
	using Terrasoft.Core.Process.Configuration;

	#region Class: SQUYachtAvgPriceMethodsWrapper

	/// <exclude/>
	public class SQUYachtAvgPriceMethodsWrapper : ProcessModel
	{

		public SQUYachtAvgPriceMethodsWrapper(Process process)
			: base(process) {
			AddScriptTaskMethod("ScriptTask1Execute", ScriptTask1Execute);
		}

		#region Methods: Private

		private bool ScriptTask1Execute(ProcessExecutingContext context) {
			var esq = new EntitySchemaQuery(UserConnection.EntitySchemaManager, "SQUYacht");
			var passengerCountColumn = esq.AddColumn("SQUPassengerCount");  // SELECT SQUPassengerCount as SQUPassengerCount, SQUPrice as SQUPrice FROM SQUYacht WHERE ...
			var priceColumn = esq.AddColumn("SQUPrice");
			
			Guid driveTypeId = Get<Guid>("DriveTypeIdParameter");
			
			var typeFilter = esq.CreateFilterWithParameters(FilterComparisonType.Equal, "SQUDriveType", driveTypeId);
			esq.Filters.Add(typeFilter); // ... WHERE SQUDriveTypeId = :driveTypeId
			
			string sqlText = esq.GetSelectQuery(UserConnection).GetSqlText();
			Set("SqlTextParameter", sqlText);
			
			var entityCollection = esq.GetEntityCollection(UserConnection);
			decimal sumTicketPrices = 0;
			int count = entityCollection.Count;
			foreach(var entity in entityCollection) {
				int passengerCount = entity.GetTypedColumnValue<int>(passengerCountColumn.Name); // reading using column alias
				decimal price = entity.GetTypedColumnValue<decimal>(priceColumn.Name); // reading using column alias
				decimal ticketPrice = price / passengerCount;
				sumTicketPrices = sumTicketPrices + ticketPrice;
			}
			
			decimal result = 0;
			if (count > 0) {
				result = sumTicketPrices / count;
			}
			Set("AvgTicketPriceParameter", result);
			return true;
		}

		#endregion

	}

	#endregion

}

