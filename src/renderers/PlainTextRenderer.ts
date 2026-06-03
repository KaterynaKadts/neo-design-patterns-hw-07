import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    return "=".repeat(level) + " " + text + " " + "=".repeat(level) + "\n\n";
  }

  renderParagraph(text: string): string {
    return text + "\n\n";
  }

  renderList(items: string[]): string {
    return items.map(item => `* ${item}`).join('\n') + "\n\n";
  }
}