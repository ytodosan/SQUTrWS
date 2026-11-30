namespace Terrasoft.Configuration
{
    public static class SQUYachtSizeClassifier
    {
        public const int SuperyachtMinLength = 24;

        public static bool IsSuperyacht(int length)
        {
            return length > 0 && length >= SuperyachtMinLength;
        }
    }
}