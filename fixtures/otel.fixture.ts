import { test as base } from '@playwright/test';
import { trace, SpanStatusCode, Tracer } from '@opentelemetry/api';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

// เริ่ม SDK ครั้งเดียวต่อ worker
const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: `${process.env.OTEL_EXPORTER_OTLP_ENDPOINT}/v1/traces`,
  }),
  serviceName: process.env.OTEL_SERVICE_NAME ?? 'e2e-tests',
});

sdk.start();

process.on('SIGTERM', () => {
  sdk.shutdown().finally(() => process.exit(0));
});

const tracer: Tracer = trace.getTracer('playwright-tests');

type OtelFixtures = {
  span: <T>(name: string, fn: () => Promise<T>) => Promise<T>;
};

export const test = base.extend<OtelFixtures>({
  span: async ({}, use, testInfo) => {
    await use(async (name, fn) => {
      return tracer.startActiveSpan(
        name,
        {
          attributes: {
            'test.name': testInfo.title,
            'test.file': testInfo.file,
            'test.project': testInfo.project.name,
            'test.retry': testInfo.retry,
          },
        },
        async (span) => {
          try {
            const result = await fn();
            span.setStatus({ code: SpanStatusCode.OK });
            return result;
          } catch (err) {
            span.setStatus({
              code: SpanStatusCode.ERROR,
              message: String(err),
            });
            span.recordException(err as Error);
            throw err;
          } finally {
            span.end();
          }
        }
      );
    });
  },
});