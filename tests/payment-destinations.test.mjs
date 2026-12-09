import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const paymentPages = [
  '../src/pages/BuyPayIdPayment.tsx',
  '../src/pages/UpgradePayment.tsx',
];

const readPaymentPages = async () => Promise.all(
  paymentPages.map((path) => readFile(new URL(path, import.meta.url), 'utf8')),
);

test('both payment pages use account number 9014699586', async () => {
  const pages = await readPaymentPages();
  for (const page of pages) assert.match(page, /const accountNumber = '9014699586';/);
});

test('both payment pages use Palmpay as the bank', async () => {
  const pages = await readPaymentPages();
  for (const page of pages) assert.match(page, /const bankName = 'Palmpay';/);
});

test('both payment pages use Philip Ayele Emmanuel as the account name', async () => {
  const pages = await readPaymentPages();
  for (const page of pages) assert.match(page, /const accountName = 'Philip Ayele Emmanuel';/);
});

test('support opens the WhatsApp channel provided by the user', async () => {
  const supportPage = await readFile(new URL('../src/pages/Support.tsx', import.meta.url), 'utf8');
  assert.match(supportPage, /https:\/\/whatsapp\.com\/channel\/0029VbEVbWh0G0XnOrTjl60K/);
});