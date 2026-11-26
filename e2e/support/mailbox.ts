import process from 'node:process';
import { expect } from '@playwright/test';

const mailbox = process.env.E2E_MAILBOX_URL;

interface Found { messages: { ID: string }[] }

async function search(address: string): Promise<Found['messages']> {
  const response = await fetch(`${mailbox}/api/v1/search?query=${encodeURIComponent(`to:${address}`)}`);
  return (await response.json() as Found).messages;
}

// The link of the newest email to `address`, once the mailbox holds `count` of them.
export async function emailedLink({ address, count }: { address: string, count: number }): Promise<string> {
  await expect.poll(async () => (await search(address)).length, { message: `email number ${count} to arrive` }).toBeGreaterThanOrEqual(count);
  const [newest] = await search(address);
  const message = await (await fetch(`${mailbox}/api/v1/message/${newest.ID}`)).json() as { HTML: string };
  const link = message.HTML.match(/href="([^"]*\/auth\/v1\/verify[^"]*)"/)?.[1];
  if (!link) { throw new Error('The email has no confirmation link'); }
  return link.replaceAll('&amp;', '&');
}
