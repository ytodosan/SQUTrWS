using FluentAssertions;
using NUnit.Framework;
using Terrasoft.Configuration;

namespace SQUYacht.Tests {

	[TestFixture(Category = "UnitTests")]
	public class SQUYachtSizeClassifierTests {

		[Test]
		public void SuperyachtMinLength_Is24Metres() {
			SQUYachtSizeClassifier.SuperyachtMinLength.Should().Be(24);
		}

		[TestCase(23, false, TestName = "23 m is not a superyacht (just below threshold)")]
		[TestCase(24, true, TestName = "24 m is a superyacht (exact boundary)")]
		[TestCase(40, true, TestName = "40 m is a superyacht (large yacht)")]
		[TestCase(0, false, TestName = "0 is not a superyacht (unknown-length sentinel)")]
		[TestCase(-5, false, TestName = "Negative length is not a superyacht (invalid input)")]
		public void IsSuperyacht_ReturnsExpected(int length, bool expected) {
			bool result = SQUYachtSizeClassifier.IsSuperyacht(length);

			result.Should().Be(expected);
		}

	}

}
