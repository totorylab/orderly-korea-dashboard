import { headers } from "next/headers";

export type ChatGPTUser = {
  id: string;
  email: string | null;
  fullName: string | null;
};

export async function getChatGPTUser(): Promise<ChatGPTUser | null> {
  const requestHeaders = await headers();
  const id = requestHeaders.get("oai-authenticated-user-id");
  if (!id) return null;

  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") === "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  return { id, email, fullName };
}

export function chatGPTSignInPath(returnTo = "/") {
  return `/signin-with-chatgpt?return_to=${encodeURIComponent(returnTo)}`;
}

export function chatGPTSignOutPath(returnTo = "/") {
  return `/signout-with-chatgpt?return_to=${encodeURIComponent(returnTo)}`;
}

export async function requireChatGPTUser(returnTo = "/") {
  const user = await getChatGPTUser();
  if (!user) {
    throw new Error(`Sign in required: ${chatGPTSignInPath(returnTo)}`);
  }
  return user;
}
