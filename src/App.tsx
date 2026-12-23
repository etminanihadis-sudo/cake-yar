import { useMemo, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutSection } from './components/CheckoutSection';
import { CustomizeModal } from './components/CustomizeModal';
import { DemoPaymentModal } from './components/DemoPaymentModal';
import { HeroSection } from './components/HeroSection';
import { BakeryFooter, HowItWorksSection } from './components/InfoAndFooter';
import { Navbar } from './components/Navbar';
import { OrderReceiptModal } from './components/OrderReceiptModal';
import {
  CAKES,
  FLAVOR_OPTIONS,
  SIZE_OPTIONS,
  formatDollarPrice,
  getDeliveryFee,
  toPersianDigits,
} from './data/cakes';
import {
  CakeItem,
  CakeSizeId,
  CartItem,
  CreamFlavorId,
  CustomerFormData,
  DeliveryMethodId,
  OrderReceipt,
} from './types/bakery';
import {
  buildFormattedOrderText,
  generateNextOrderId,
  submitOrderToBakeryEmail,
} from './utils/orderSubmission';

const INITIAL_CUSTOMER: CustomerFormData = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
  paymentMethod: 'card',
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>('pickup');
  const [customizingCake, setCustomizingCake] = useState<CakeItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customer, setCustomer] = useState<CustomerFormData>(INITIAL_CUSTOMER);
  const [isDemoPaymentOpen, setIsDemoPaymentOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems],
  );
  const deliveryFee = cartItems.length > 0 ? getDeliveryFee(deliveryMethod) : 0;
  const total = subtotal + deliveryFee;
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const handleAddToCart = (params: {
    cake: CakeItem;
    sizeId: CakeSizeId;
    flavorId: CreamFlavorId;
    cakeText: string;
    deliveryDate: string;
    deliveryTime: string;
    deliveryMethod: DeliveryMethodId;
  }) => {
    const size =
      SIZE_OPTIONS.find((s) => s.id === params.sizeId) ?? SIZE_OPTIONS[0];
    const flavor =
      FLAVOR_OPTIONS.find((f) => f.id === params.flavorId) ?? FLAVOR_OPTIONS[0];
    const unitPrice = params.cake.basePrice + size.extraPrice;

    setDeliveryMethod(params.deliveryMethod);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.cake.id === params.cake.id &&
          item.size.id === size.id &&
          item.flavor.id === flavor.id &&
          item.cakeText === params.cakeText &&
          item.deliveryDate === params.deliveryDate &&
          item.deliveryTime === params.deliveryTime,
      );

      if (existingIndex !== -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      }

      const newItem: CartItem = {
        cartItemId: `${params.cake.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        cake: params.cake,
        size,
        flavor,
        cakeText: params.cakeText,
        deliveryDate: params.deliveryDate,
        deliveryTime: params.deliveryTime,
        quantity: 1,
        unitPrice,
      };
      return [...prev, newItem];
    });

    setCustomizingCake(null);
    showToast(`«${params.cake.name}» به سبد سفارش اضافه شد`);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    const checkoutEl = document.getElementById('checkout');
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const finalizeOrderSubmission = async (finalCustomer: CustomerFormData) => {
    setIsSubmitting(true);
    const orderId = generateNextOrderId();
    const createdAt = new Date().toLocaleString('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const formattedOrderText = buildFormattedOrderText({
      orderId,
      createdAt,
      items: cartItems,
      deliveryMethod,
      subtotal,
      deliveryFee,
      total,
      customer: finalCustomer,
    });

    const result = await submitOrderToBakeryEmail({
      orderId,
      customer: finalCustomer,
      deliveryMethod,
      items: cartItems,
      subtotal,
      deliveryFee,
      total,
      formattedOrderText,
    });

    setIsSubmitting(false);
    setIsDemoPaymentOpen(false);
    setReceipt({
      orderId,
      createdAt,
      items: cartItems,
      deliveryMethod,
      subtotal,
      deliveryFee,
      total,
      customer: finalCustomer,
      emailStatus: result.ok ? 'sent' : 'failed',
      emailErrorMessage: result.errorMessage,
      formattedOrderText,
    });
  };

  const handleCheckoutSubmit = (validatedCustomer: CustomerFormData) => {
    if (validatedCustomer.paymentMethod === 'card') {
      setIsDemoPaymentOpen(true);
      return;
    }
    void finalizeOrderSubmission(validatedCustomer);
  };

  const handleRetryEmail = async () => {
    if (!receipt) return;
    setIsSubmitting(true);
    const result = await submitOrderToBakeryEmail({
      orderId: receipt.orderId,
      customer: receipt.customer,
      deliveryMethod: receipt.deliveryMethod,
      items: receipt.items,
      subtotal: receipt.subtotal,
      deliveryFee: receipt.deliveryFee,
      total: receipt.total,
      formattedOrderText: receipt.formattedOrderText,
    });
    setIsSubmitting(false);
    setReceipt((prev) =>
      prev
        ? {
            ...prev,
            emailStatus: result.ok ? 'sent' : 'failed',
            emailErrorMessage: result.errorMessage,
          }
        : null,
    );
  };

  const handleStartNewOrder = () => {
    setReceipt(null);
    setCartItems([]);
    setCustomer(INITIAL_CUSTOMER);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredWeddingCake =
    CAKES.find((c) => c.id === 'two-tier-wedding-cake') ?? CAKES[0];

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#3B2322]">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className={cartCount > 0 ? 'pb-20 md:pb-0' : ''}>
        <HeroSection
          onSelectFeaturedCake={() => setCustomizingCake(featuredWeddingCake)}
        />

        <CatalogSection onCustomizeCake={(cake) => setCustomizingCake(cake)} />

        <HowItWorksSection />

        <CheckoutSection
          items={cartItems}
          deliveryMethod={deliveryMethod}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          customer={customer}
          isSubmitting={isSubmitting}
          onChangeCustomer={setCustomer}
          onChangeDeliveryMethod={setDeliveryMethod}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleCheckoutSubmit}
        />
      </main>

      <BakeryFooter />

      {cartCount > 0 && !isCartOpen && !receipt && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#E8DDD1] bg-[#FFFDF9]/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex min-h-[44px] w-full items-center justify-between rounded-2xl bg-[#4A2C2A] px-4 py-2.5 text-sm font-bold text-[#FAF5EE]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>مشاهده سبد سفارش ({toPersianDigits(cartCount)})</span>
            </span>
            <span className="tabular-nums text-[#F4C2CD]">
              {formatDollarPrice(total)}
            </span>
          </button>
        </div>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-4 z-40 flex items-center gap-2 rounded-2xl border border-[#DFC9C4] bg-[#4A2C2A] px-4 py-3 text-sm font-semibold text-[#FAF5EE] shadow-lg md:bottom-6"
        >
          <Check className="h-4 w-4 text-[#F4C2CD]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <CustomizeModal
        cake={customizingCake}
        currentDeliveryMethod={deliveryMethod}
        onClose={() => setCustomizingCake(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        deliveryMethod={deliveryMethod}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onChangeDeliveryMethod={setDeliveryMethod}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <DemoPaymentModal
        isOpen={isDemoPaymentOpen}
        totalAmount={total}
        customerName={customer.fullName || 'مشتری گرامی'}
        isSubmitting={isSubmitting}
        onCancel={() => setIsDemoPaymentOpen(false)}
        onConfirmDemoPayment={() => void finalizeOrderSubmission(customer)}
      />

      <OrderReceiptModal
        receipt={receipt}
        isRetrying={isSubmitting}
        onRetryEmail={() => void handleRetryEmail()}
        onStartNewOrder={handleStartNewOrder}
      />
    </div>
  );
}
