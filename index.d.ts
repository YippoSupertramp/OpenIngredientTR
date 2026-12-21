export interface Label {
  text: string;
  items: string[];
  advisory: string;
  codeCandidates: string[];
  warnings: ('missing-heading'|'empty-section'|'unbalanced-brackets')[];
}
export function parseLabel(input: string, options?: {allowUnheaded?: boolean}): Label;
