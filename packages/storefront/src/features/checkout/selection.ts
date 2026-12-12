'use client';

import { useSyncExternalStore } from 'react';
import { Cart, type SelectionStorage, type CartItem, type Delivery } from '@shop/commerce';
import { products } from '@shop/storefront/entities/catalog';

const key = 'wholesale.cart.v1';
const event = 'wholesale-selection';

const raw = () => {
  try {
    return localStorage.getItem(key) || '[]';
  } catch {
    return '[]';
  }
};

const subscribe = (f: () => void) => {
  window.addEventListener(event, f);
  window.addEventListener('storage', f);

  return () => {
    window.removeEventListener(event, f);
    window.removeEventListener('storage', f);
  };
};

const storage: SelectionStorage = {
  read() {
    try {
      return JSON.parse(raw());
    } catch {
      return [];
    }
  },
  write(lines: CartItem[]) {
    localStorage.setItem(key, JSON.stringify(lines));
    window.dispatchEvent(new Event(event));
  },
};

export function useSelection() {
  const json = useSyncExternalStore(subscribe, raw, () => '[]');
  let value;

  try {
    value = JSON.parse(json);
  } catch {
    value = [];
  }

  return {
    cart: Cart.restore(value, products),
    mutate(fn: (c: Cart) => Cart) {
      const next = fn(Cart.restore(storage.read(), products));
      storage.write(next.snapshot());
    },
  };
}

const method = (): Delivery => {
  try {
    return sessionStorage.getItem('wholesale.delivery') === 'delivery' ? 'delivery' : 'pickup';
  } catch {
    return 'pickup';
  }
};

export function useDelivery() {
  return [
    useSyncExternalStore(subscribe, method, () => 'pickup' as Delivery),
    (d: Delivery) => {
      sessionStorage.setItem('wholesale.delivery', d);
      window.dispatchEvent(new Event(event));
    },
  ] as const;
}
