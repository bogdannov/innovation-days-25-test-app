export const handler = async (event) => {
    const path = event.rawPath || event.path || "/";

    if (path === "/error") {
        console.log("Simulating REAL lambda failure for testing");
        throw new Error("Test Datadog lambda error");
    }

    if (path === "/slow") {
        console.log("Simulating SLOW lambda for testing");
        await new Promise((resolve) => setTimeout(resolve, 10000));
    }

    return {
        statusCode: 200,
        headers: { "Content-Type": "text/plain" },
        body: "OK from app lambda",
    };
};
