import { resolve } from "node:path";

export const API_PORT = 5299;
export const SITE_PORT = 3100;
export const SERVICES_PORT = 5296;
const IDENTITY_PORT = 5295;
const CERTIFICATE = resolve("e2e/.certificates/localhost.pem");

export const testEnv = {
  NEXT_PUBLIC_API_URL: `http://localhost:${API_PORT}`,
  APP_BASE_URL: `http://localhost:${SITE_PORT}`,
  AUTH0_DOMAIN: "auth.invalid",
  AUTH0_CLIENT_ID: "test-client",
  AUTH0_CLIENT_SECRET: "test-client-secret",
  AUTH0_AUDIENCE: "https://api.invalid",
  AUTH0_SECRET: "test-session-secret-test-session-secret",
};

export const servicesEnv = {
  AUTH0_AUDIENCE: testEnv.AUTH0_AUDIENCE,
  CERTIFICATE,
  IDENTITY_PORT: String(IDENTITY_PORT),
  SERVICES_PORT: String(SERVICES_PORT),
};

export const apiEnv = {
  ASPNETCORE_ENVIRONMENT: "E2E",
  ASPNETCORE_URLS: testEnv.NEXT_PUBLIC_API_URL,
  Auth0__Audience: testEnv.AUTH0_AUDIENCE,
  Auth0__Domain: `localhost:${IDENTITY_PORT}`,
  Cors__AllowedOrigins__0: testEnv.APP_BASE_URL,
  Execution__Judge0__BaseUrl: `http://localhost:${SERVICES_PORT}`,
  MessageBus__Transport: "RabbitMQ",
  MessageBus__RabbitMQ__Host: "localhost",
  MessageBus__RabbitMQ__Port: "5297",
  MessageBus__RabbitMQ__VirtualHost: "/",
  MessageBus__RabbitMQ__Username: "guest",
  MessageBus__RabbitMQ__Password: "guest",
  RateLimits__Api: "10000",
  SSL_CERT_FILE: CERTIFICATE,
};
