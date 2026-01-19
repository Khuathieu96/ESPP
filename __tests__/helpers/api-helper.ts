/**
 * API testing utilities for integration tests
 */

/**
 * Create mock Request object for Next.js route handlers
 */
export function createMockRequest(
  url: string,
  options: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
  } = {}
) {
  const { method = 'GET', body, headers = {} } = options;

  return new Request(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

/**
 * Parse response from Next.js route handler
 */
export async function parseResponse(response: Response) {
  const contentType = response.headers.get('content-type');

  if (contentType?.includes('application/json')) {
    return {
      status: response.status,
      data: await response.json(),
    };
  }

  return {
    status: response.status,
    data: await response.text(),
  };
}

/**
 * Create authorization header for authenticated requests
 */
export function createAuthHeader(token: string) {
  return {
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Assert response status and return data
 */
export async function assertResponse(
  response: Response,
  expectedStatus: number
) {
  const result = await parseResponse(response);

  if (result.status !== expectedStatus) {
    throw new Error(
      `Expected status ${expectedStatus} but got ${result.status}. Response: ${JSON.stringify(result.data)}`
    );
  }

  return result.data;
}
