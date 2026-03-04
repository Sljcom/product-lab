import QRCode from "qrcode";

export async function generateQRCodePNG(url: string): Promise<Buffer> {
  return QRCode.toBuffer(url, {
    type: "png",
    width: 1024,
    margin: 2,
    color: {
      dark: "#1B4965",
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "H",
  });
}

export async function generateQRCodeSVG(url: string): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    width: 256,
    margin: 2,
    color: {
      dark: "#1B4965",
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "H",
  });
}
