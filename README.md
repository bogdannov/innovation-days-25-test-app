# Test App Lambda

Simple Lambda function that simulates errors for testing the Datadog Incident Context Collector.

## Endpoints

- `GET /` - Returns OK
- `GET /error` - Throws an error (for testing)

## Build

```bash
npm install
npm run build
```

## Deploy

Deploy using Terraform from the root directory. The Lambda will be available at the URL provided in Terraform outputs.

## Testing the Collector

1. Deploy this Lambda
2. Get the Lambda URL from Terraform outputs
3. Trigger an error: `curl https://your-url/error`
4. Wait 2-3 minutes for Datadog to ingest logs
5. Test the collector
