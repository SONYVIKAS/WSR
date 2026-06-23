declare module "html2pdf.js" {
  interface Html2PdfOptions {
    margin?: number | number[]
    filename?: string
    image?: { type?: string; quality?: number }
    html2canvas?: Record<string, unknown>
    jsPDF?: { unit?: string; format?: string; orientation?: string }
    pagebreak?: { mode?: string | string[] }
  }

  interface Html2PdfChain {
    set(opt: Html2PdfOptions): Html2PdfChain
    from(element: HTMLElement): Html2PdfChain
    save(): Promise<void>
    output(type: string): Promise<unknown>
  }

  function html2pdf(): Html2PdfChain
  export = html2pdf
}
