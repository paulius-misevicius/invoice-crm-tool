namespace InvoiceToolBackend.Exceptions
{
    public class ForbiddenException(string detail) 
        : BaseException(
            StatusCodes.Status403Forbidden,
            "You do not have access to this resource.",
            detail)
    {
    }
}
