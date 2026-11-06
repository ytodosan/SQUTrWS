namespace Terrasoft.Configuration
{
    using System;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.Configuration;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;
    [EntityEventListener(SchemaName = "SQUYacht")]
    public class YachtEntityEventListener : BaseEntityEventListener
    {
        private const string MaxPriceSettingCode = "SQUYachtMaxPrice";
        private const string MinPriceSettingCode = "SQUYachtMinPrice";

        public override void OnSaving(object sender, EntityBeforeEventArgs e)
        {
            base.OnSaving(sender, e);
            Entity yacht = (Entity)sender;
            UserConnection userConnection = yacht.UserConnection;
            decimal price = yacht.GetTypedColumnValue<decimal>("SQUPrice");

            // A setting with no value (0) is treated as "no limit".
            decimal maxPrice = SysSettings.GetValue(userConnection, MaxPriceSettingCode, 0m);
            if (maxPrice > 0 && price > maxPrice)
            {
                e.IsCanceled = true;
                throw new Exception(GetMessage(userConnection, "ValueIsTooBig", maxPrice));
            }

            decimal minPrice = SysSettings.GetValue(userConnection, MinPriceSettingCode, 0m);
            if (minPrice > 0 && price < minPrice)
            {
                e.IsCanceled = true;
                throw new Exception(GetMessage(userConnection, "ValueIsTooSmall", minPrice));
            }
        }

        private static string GetMessage(UserConnection userConnection, string stringName, decimal limit)
        {
            string messageTemplate = new LocalizableString(userConnection.ResourceStorage,
                "SQUYachtEvents", $"LocalizableStrings.{stringName}.Value").ToString();
            return string.Format(messageTemplate, $"{limit:N0} EUR");
        }
    }
}
