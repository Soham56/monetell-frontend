import { ErrorPage } from "@/components/error-page";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const ErrorHandler = () => {
    const error = useRouteError();
    console.error(error);
    if (isRouteErrorResponse(error))
        return (
            <ErrorPage
                code={error.status}
                title={error.statusText}
                description={error.data}
            />
        );

    if (error instanceof Error) {
        return (
            <ErrorPage
                code={500}
                title={"Oops, it's not you it's us !"}
                description={<code>{error.message}</code>}
            />
        );
    }

    return (
        <ErrorPage
            code={500}
            title="Oops, it's not you it's us !"
            description="Something went wrong!"
        />
    );
};

export default ErrorHandler;
