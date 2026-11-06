using System;
using System.Collections.Generic;
using FluentAssertions;
using NUnit.Framework;
using Terrasoft.Configuration;

namespace SQUYacht.Tests {

	[TestFixture(Category = "UnitTests")]
	public class YachtAfloatStatusProviderTests {

		private static readonly Guid AfloatStatusId = new Guid("3b643fdd-521e-4f7d-993f-5517a9ffe31f");

		[Test]
		public void SettingCode_IsTheSystemSettingShippedWithThePackage() {
			YachtAfloatStatusProvider.SettingCode.Should().Be("SQUYachtAfloatStatus");
		}

		[Test]
		public void GetAfloatStatusId_SettingHasValue_ReturnsSettingValue() {
			var sut = new YachtAfloatStatusProvider(code => AfloatStatusId);

			Guid? result = sut.GetAfloatStatusId();

			result.Should().Be(AfloatStatusId);
		}

		[Test]
		public void GetAfloatStatusId_SettingIsEmpty_ReturnsNull() {
			var sut = new YachtAfloatStatusProvider(code => Guid.Empty);

			Guid? result = sut.GetAfloatStatusId();

			result.Should().BeNull();
		}

		[Test]
		public void GetAfloatStatusId_ReadsTheAfloatStatusSettingCode() {
			var requestedCodes = new List<string>();
			var sut = new YachtAfloatStatusProvider(code => {
				requestedCodes.Add(code);
				return AfloatStatusId;
			});

			sut.GetAfloatStatusId();

			requestedCodes.Should().Equal(YachtAfloatStatusProvider.SettingCode);
		}

		[Test]
		public void Constructor_NullReader_Throws() {
			Action act = () => new YachtAfloatStatusProvider(null);

			act.Should().Throw<ArgumentNullException>();
		}

	}

}
