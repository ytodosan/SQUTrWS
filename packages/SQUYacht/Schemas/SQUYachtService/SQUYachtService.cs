namespace Terrasoft.Configuration
{
    using System.ServiceModel;
    using System.ServiceModel.Web;
    using System.ServiceModel.Activation;
    using Terrasoft.Core.Configuration;
    using Terrasoft.Core.DB;
    using Terrasoft.Web.Common;
    using System;
    using System.Web.SessionState;
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class YachtService : BaseService, IReadOnlySessionState
    {
        [OperationContract]
        [WebInvoke(Method = "POST", BodyStyle = WebMessageBodyStyle.Wrapped,
            RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]

        public decimal GetMaxPriceByDriveTypeId(string driveTypeId)
        {
            if (string.IsNullOrEmpty(driveTypeId))
            {
                return -1;
            }
            Guid? afloatStatusId = new YachtAfloatStatusProvider(
                code => SysSettings.GetValue(UserConnection, code, Guid.Empty)).GetAfloatStatusId();
            if (afloatStatusId == null)
            {
                // The SQUYachtAfloatStatus system setting is not configured.
                return -1;
            }
            Select select = new Select(UserConnection)
                .Column(Func.Max("SQUPrice"))
                .From("SQUYacht")
                .Where("SQUDriveTypeId").IsEqual(Column.Parameter(new Guid(driveTypeId)))
                .And("SQUStatusId").IsEqual(Column.Parameter(afloatStatusId.Value))
                as Select;
            decimal result = select.ExecuteScalar<decimal>();
            return result;
        }
        [OperationContract]
        [WebInvoke(Method = "GET", BodyStyle = WebMessageBodyStyle.Wrapped,
            RequestFormat = WebMessageFormat.Json, ResponseFormat = WebMessageFormat.Json)]
        public string GetExample()
        {
            return "OK!";
        }

    }

    /// <summary>
    /// Resolves which yacht status counts as "afloat" from the SQUYachtAfloatStatus system setting.
    /// </summary>
    public class YachtAfloatStatusProvider
    {
        public const string SettingCode = "SQUYachtAfloatStatus";

        private readonly Func<string, Guid> _readGuidSetting;

        public YachtAfloatStatusProvider(Func<string, Guid> readGuidSetting)
        {
            _readGuidSetting = readGuidSetting ?? throw new ArgumentNullException(nameof(readGuidSetting));
        }

        /// <summary>
        /// Returns the configured status id, or null when the setting has no value.
        /// </summary>
        public Guid? GetAfloatStatusId()
        {
            Guid statusId = _readGuidSetting(SettingCode);
            return statusId == Guid.Empty ? (Guid?)null : statusId;
        }
    }
}