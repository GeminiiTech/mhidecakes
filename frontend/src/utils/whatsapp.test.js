import { describe, it, expect } from 'vitest';
import { whatsappUrl, WHATSAPP_PHONE } from './whatsapp.js';

describe('whatsappUrl', () => {
  it('returns the default generic order message when no message is passed', () => {
    expect(whatsappUrl()).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi! I'd like to order a cake")}`
    );
  });

  it('uses the provided message verbatim, properly URL-encoded', () => {
    const url = whatsappUrl("Hi! I'd like the Rose Velvet Dream");
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi! I'd like the Rose Velvet Dream")}`
    );
  });

  it('encodes Naira symbol, ampersands, and accented characters safely', () => {
    const url = whatsappUrl('₦15,000 cake & extras — café');
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('₦15,000 cake & extras — café')}`
    );
    // sanity: must not contain raw & or unencoded multibyte
    const queryPart = url.split('?text=')[1];
    expect(queryPart).not.toContain(' ');
    expect(queryPart).not.toContain('&');
  });

  it('exports a single phone number constant matching the existing site number', () => {
    expect(WHATSAPP_PHONE).toBe('2348116354898');
  });
});
