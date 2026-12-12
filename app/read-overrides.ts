import { decryptOverrides } from 'flags';
import { cookies } from 'next/headers';
 
export async function readOverrides() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get('vercel-flag-overrides')?.value;
 
  if (!cookieValue) {
    return {};
  }
 
  return (await decryptOverrides(cookieValue)) ?? {};
}