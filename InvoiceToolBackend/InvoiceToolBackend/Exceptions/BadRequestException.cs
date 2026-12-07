namespace InvoiceToolBackend.Exceptions
{
    public class BadRequestException(string detail) 
        : BaseException(
            StatusCodes.Status400BadRequest,
            "The request is invalid.",
            detail)
    {
    }
}
