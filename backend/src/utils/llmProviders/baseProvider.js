export class BaseLLMProvider {
  async extractInvoice(prompt) {
    throw new Error("extractInvoice() not implemented");
  }
}
