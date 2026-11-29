import { render } from "react-email";
import type { ReactElement } from "react";

// JSX cannot output HTML comments, so Outlook conditionals are added after rendering.
const msoHead = [
  "<!--[if mso]>",
  "<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>",
  "<![endif]-->",
].join("");

export async function renderEmail(element: ReactElement) {
  const [html, text] = await Promise.all([render(element), render(element, { plainText: true })]);
  return {
    html: html
      .replace("<html", '<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"')
      .replace("</head>", `${msoHead}</head>`),
    text,
  };
}
