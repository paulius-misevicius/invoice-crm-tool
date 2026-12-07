namespace InvoiceToolBackend.Exceptions
{
    public class NotFoundException(string detail) 
        : BaseException(
            StatusCodes.Status404NotFound,
            "The request resource was not found.",
            detail)
    {
    }
}
