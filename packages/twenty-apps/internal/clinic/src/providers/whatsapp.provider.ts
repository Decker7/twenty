export type WhatsAppProviderMessage = {
  to: string;
  body: string;
  template: string;
};

export type WhatsAppProviderResult = {
  providerMessageId: string;
};

export type WhatsAppProvider = {
  send: (
    message: WhatsAppProviderMessage,
  ) => Promise<WhatsAppProviderResult>;
};

// Evaluation stand-in: records the send without calling a WhatsApp business API.
export const createStubWhatsAppProvider = (): WhatsAppProvider => ({
  send: async ({ to, template }) => ({
    providerMessageId: `stub-${template}-${to}-${Date.now()}`,
  }),
});
