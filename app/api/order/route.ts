import { NextResponse } from "next/server";
import { priceOrder } from "../../lib/orderPricing";
import {
  sendOrderConfirmationEmail,
  sendBankTransferInstructionsEmail,
  sendPaypalInstructionsEmail,
} from "./send-order-email";

export const runtime = "nodejs";

type OrderCustomer = {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  via: string;
  numero: string;
  cap: string;
  citta: string;
  provincia: string;
  paese?: string;
  note?: string;
};

type OrderRequest = {
  cliente: OrderCustomer;
  prodotti: unknown;
  pagamento: string;
};

// La carta passa solo da Stripe: qui non deve poter arrivare un ordine che
// risulti "Carta di credito" senza essere stato pagato.
const ALLOWED_PAYMENTS = ["Bonifico bancario", "PayPal"];

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as OrderRequest;

    const { cliente, pagamento } = data;

    // Prezzi e spedizione si calcolano qui, mai dai valori del browser.
    const order = priceOrder(data.prodotti);

    if (!cliente || !order || !ALLOWED_PAYMENTS.includes(pagamento)) {
      return NextResponse.json(
        {
          success: false,
          message: "I dati dell’ordine non sono validi.",
        },
        { status: 400 }
      );
    }

    const { prodotti, subtotale, spedizione, totale } = order;

    const emailResult = await sendOrderConfirmationEmail({
      cliente,
      prodotti,
      subtotale,
      spedizione,
      totale,
      pagamento,
    });

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: emailResult.message,
        },
        { status: 500 }
      );
    }

    // Per bonifico e PayPal mandiamo anche al cliente le istruzioni per
    // pagare. Se questa seconda email dovesse fallire non blocchiamo
    // l'ordine (il negoziante ha comunque ricevuto la notifica sopra e puo'
    // rispondere manualmente), logghiamo solo l'errore per diagnosi.
    if (pagamento === "Bonifico bancario") {
      const bonificoResult = await sendBankTransferInstructionsEmail({
        cliente,
        prodotti,
        subtotale,
        spedizione,
        totale,
        pagamento,
      });

      if (!bonificoResult.success) {
        console.error(
          "Errore invio istruzioni bonifico al cliente:",
          bonificoResult.message
        );
      }
    }

    if (pagamento === "PayPal") {
      const paypalResult = await sendPaypalInstructionsEmail({
        cliente,
        prodotti,
        subtotale,
        spedizione,
        totale,
        pagamento,
      });

      if (!paypalResult.success) {
        console.error(
          "Errore invio istruzioni PayPal al cliente:",
          paypalResult.message
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Ordine inviato correttamente.",
      ordine: order,
    });
  } catch (error) {
    console.error("Errore API ordine:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Errore durante l’invio dell’ordine.",
      },
      { status: 500 }
    );
  }
}
