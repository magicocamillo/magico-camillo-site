import { products } from "../data/products";

// Spedizione fissa, in euro. E' il valore usato dal server per ogni ordine.
export const SHIPPING_COST = 7;

const MAX_QUANTITY = 99;

export type PricedItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type PricedOrder = {
  prodotti: PricedItem[];
  subtotale: number;
  spedizione: number;
  totale: number;
};

// Ricalcola l'ordine dai dati del sito. Dal browser accettiamo solo l'id del
// prodotto e la quantita': nome, prezzo, immagine e spedizione non vengono mai
// letti dalla richiesta, perche' chiunque potrebbe modificarli.
// Restituisce null se il carrello non e' valido.
export function priceOrder(rawItems: unknown): PricedOrder | null {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return null;
  }

  const quantities = new Map<string, number>();

  for (const raw of rawItems) {
    const id = raw?.id;
    const quantity = raw?.quantity;

    if (
      typeof id !== "string" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return null;
    }

    quantities.set(id, (quantities.get(id) ?? 0) + quantity);
  }

  const prodotti: PricedItem[] = [];

  for (const [id, quantity] of quantities) {
    const product = products.find((item) => item.id === id);

    // I prodotti con externalUrl si comprano altrove (es. Amazon).
    if (!product || product.externalUrl || quantity > MAX_QUANTITY) {
      return null;
    }

    prodotti.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    });
  }

  // Somma in centesimi, per evitare errori di arrotondamento.
  const subtotale =
    prodotti.reduce(
      (total, item) => total + Math.round(item.price * 100) * item.quantity,
      0
    ) / 100;

  return {
    prodotti,
    subtotale,
    spedizione: SHIPPING_COST,
    totale: subtotale + SHIPPING_COST,
  };
}
