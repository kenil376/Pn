import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import {
  AmbientBlobs,
  FlyToCartLayer,
  ScrollProgressBar,
  ToastBanner,
  type FlyingItem,
} from './components/AbstractMotionBackdrop';
import {
  CartDrawer,
  type CartItemData,
  type CheckoutPayload,
} from './components/CartDrawer';
import { Navbar, type AppPage } from './components/Navbar';
import { COMPANY_INFO } from './data/company';
import {
  INITIAL_COMMUNITY_REVIEWS,
  NUTRAPOL_PRODUCTS,
  type NutraProduct,
  type PackSize,
  type ProductCategory,
  type ProductReview,
} from './data/products';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { AccountPage } from './pages/AccountPage';
import { CraftPage } from './pages/CraftPage';
import { HomePage } from './pages/HomePage';
import { MacroLabPage, type FitnessGoal } from './pages/MacroLabPage';
import { OrdersPage, type OrderRecord } from './pages/OrdersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

function makeCartDocId(productId: string, flavor: string, size: PackSize): string {
  const cleanFlavor = flavor.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 32);
  const cleanSize = size.replace(/[^a-zA-Z0-9]/g, '_');
  return `${productId}__${cleanFlavor}__${cleanSize}`;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [selectedProduct, setSelectedProduct] = useState<{
    product: NutraProduct;
    flavor?: string;
  }>({
    product: NUTRAPOL_PRODUCTS[0],
    flavor: NUTRAPOL_PRODUCTS[0].flavors[0]?.name,
  });

  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>('lean_muscle');
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [firestoreReviews, setFirestoreReviews] = useState<ProductReview[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const launchFlyToCart = useCallback(
    (
      sourceRect: DOMRect | undefined,
      image: string | undefined,
      label: string
    ) => {
      const targetRect = cartButtonRef.current?.getBoundingClientRect();
      if (!sourceRect || !targetRect) {
        setCartBumpKey((k) => k + 1);
        return;
      }

      const id = Date.now() + Math.floor(Math.random() * 10000);
      const item: FlyingItem = {
        id,
        startX: sourceRect.left + sourceRect.width / 2,
        startY: sourceRect.top + sourceRect.height / 2,
        targetX: targetRect.left + targetRect.width / 2,
        targetY: targetRect.top + targetRect.height / 2,
        image,
        label,
      };

      setFlyingItems((prev) => [...prev, item]);
      window.setTimeout(() => {
        setCartBumpKey((k) => k + 1);
      }, 450);
      window.setTimeout(() => {
        setFlyingItems((prev) => prev.filter((f) => f.id !== id));
      }, 700);
    },
    []
  );

  // Hash-based page routing for smooth browser Back/Forward support
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('product/')) {
        const id = hash.slice('product/'.length);
        const found = NUTRAPOL_PRODUCTS.find((p) => p.id === id);
        if (found) {
          setSelectedProduct({ product: found });
          setCurrentPage('product-detail');
          return;
        }
      }
      if (
        hash === 'home' ||
        hash === 'products' ||
        hash === 'macro-lab' ||
        hash === 'orders' ||
        hash === 'craft' ||
        hash === 'account'
      ) {
        setCurrentPage(hash);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigateTo = (
    page: AppPage,
    productId?: string,
    category?: ProductCategory
  ) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    if (page === 'product-detail' && productId) {
      window.location.hash = `product/${productId}`;
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductPage = (product: NutraProduct, flavor?: string) => {
    setSelectedProduct({ product, flavor });
    navigateTo('product-detail', product.id);
  };

  // 1. Auth State & User Profile Sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setOrders([]);
        return;
      }

      const userPath = `users/${nextUser.uid}`;
      const userRef = doc(db, 'users', nextUser.uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            uid: nextUser.uid,
            displayName: (nextUser.displayName || 'NutraPol Member').slice(
              0,
              100
            ),
            email: (nextUser.email || 'member@nutrapol.app').slice(0, 160),
            ...(nextUser.photoURL
              ? { photoURL: nextUser.photoURL.slice(0, 500) }
              : {}),
            fitnessGoal: 'lean_muscle',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const data = snap.data();
          if (
            data.fitnessGoal === 'lean_muscle' ||
            data.fitnessGoal === 'daily_recovery' ||
            data.fitnessGoal === 'plant_power'
          ) {
            setFitnessGoal(data.fitnessGoal);
          }
          await updateDoc(userRef, {
            displayName: (nextUser.displayName || 'NutraPol Member').slice(
              0,
              100
            ),
            email: (nextUser.email || 'member@nutrapol.app').slice(0, 160),
            ...(nextUser.photoURL
              ? { photoURL: nextUser.photoURL.slice(0, 500) }
              : {}),
            updatedAt: serverTimestamp(),
          });
        }

        // Sync guest cart items added prior to sign-in
        setCartItems((guestItems) => {
          if (guestItems.length > 0) {
            guestItems.forEach((item) => {
              const itemRef = doc(
                db,
                'users',
                nextUser.uid,
                'cartItems',
                item.id
              );
              void setDoc(itemRef, {
                userId: nextUser.uid,
                productId: item.productId,
                productName: item.productName.slice(0, 120),
                flavor: item.flavor.slice(0, 60),
                size: item.size,
                unitPrice: item.unitPrice,
                quantity: Math.min(50, Math.max(1, item.quantity)),
                updatedAt: serverTimestamp(),
              }).catch((err) => {
                console.error('Guest cart sync warning:', err);
              });
            });
          }
          return guestItems;
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time Cart Listener
  useEffect(() => {
    if (!authReady || !user) return;
    const path = `users/${user.uid}/cartItems`;
    const q = query(
      collection(db, 'users', user.uid, 'cartItems'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: CartItemData[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            productId: String(data.productId || ''),
            productName: String(data.productName || ''),
            flavor: String(data.flavor || ''),
            size: (data.size as PackSize) || '900g',
            unitPrice: Number(data.unitPrice || 0),
            quantity: Number(data.quantity || 1),
          };
        });
        setCartItems(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  // 3. Real-time Orders Listener
  useEffect(() => {
    if (!authReady || !user) return;
    setOrdersLoading(true);
    const path = 'orders';
    const q = query(collection(db, 'orders'), where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const mapped = snapshot.docs
          .map((d) => {
            const data = d.data();
            const ts = data.createdAt as Timestamp | undefined;
            const ms = ts?.toMillis ? ts.toMillis() : Date.now();
            return {
              ms,
              record: {
                id: d.id,
                orderNumber: String(data.orderNumber || d.id),
                customerName: String(data.customerName || ''),
                city: String(data.city || ''),
                paymentMethod: String(data.paymentMethod || 'UPI / Card'),
                total: Number(data.total || 0),
                itemCount: Number(data.itemCount || 1),
                summary: String(data.summary || ''),
                status:
                  (data.status as OrderRecord['status']) || 'confirmed',
                createdAtLabel: new Date(ms).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                }),
              },
            };
          })
          .sort((a, b) => b.ms - a.ms)
          .map((item) => item.record);

        setOrders(mapped);
        setOrdersLoading(false);
      },
      (error) => {
        setOrdersLoading(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  // 4. Public Verified Reviews Listener
  useEffect(() => {
    const q = query(
      collection(db, 'reviews'),
      where('rating', '>=', 1),
      limit(30)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: ProductReview[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt as Timestamp | undefined;
          const dateLabel = ts?.toDate
            ? ts.toDate().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              })
            : 'Just now';
          return {
            id: d.id,
            productId: String(data.productId || ''),
            userId: String(data.userId || ''),
            authorName: String(data.authorName || 'Member'),
            flavor: String(data.flavor || ''),
            rating: Number(data.rating || 5),
            headline: String(data.headline || ''),
            comment: String(data.comment || ''),
            createdAtLabel: `Verified Member · ${dateLabel}`,
          };
        });
        setFirestoreReviews(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'reviews');
      }
    );

    return () => unsubscribe();
  }, []);

  const allReviews = useMemo(
    () => [...firestoreReviews, ...INITIAL_COMMUNITY_REVIEWS],
    [firestoreReviews]
  );

  const totalBagCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const handleAddToCart = async (
    product: NutraProduct,
    flavor: string,
    size: PackSize,
    quantity: number,
    sourceRect?: DOMRect
  ) => {
    const unitPrice = product.priceBySize[size] ?? 0;
    if (unitPrice <= 0) return;

    launchFlyToCart(sourceRect, product.image, product.name);
    showToast(`${product.name} (${flavor}) added to cart!`);

    const itemId = makeCartDocId(product.id, flavor, size);

    if (!user) {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === itemId);
        if (existing) {
          return prev.map((i) =>
            i.id === itemId
              ? { ...i, quantity: Math.min(50, i.quantity + quantity) }
              : i
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            productName: product.name,
            flavor,
            size,
            unitPrice,
            quantity: Math.min(50, Math.max(1, quantity)),
          },
        ];
      });
      return;
    }

    const path = `users/${user.uid}/cartItems/${itemId}`;
    const ref = doc(db, 'users', user.uid, 'cartItems', itemId);
    try {
      const existing = cartItems.find((i) => i.id === itemId);
      if (existing) {
        await updateDoc(ref, {
          quantity: Math.min(50, existing.quantity + quantity),
          unitPrice,
          size,
          flavor: flavor.slice(0, 60),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          userId: user.uid,
          productId: product.id,
          productName: product.name.slice(0, 120),
          flavor: flavor.slice(0, 60),
          size,
          unitPrice,
          quantity: Math.min(50, Math.max(1, quantity)),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const handleBuyNow = (
    product: NutraProduct,
    flavor: string,
    size: PackSize,
    quantity: number
  ) => {
    void handleAddToCart(product, flavor, size, quantity);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = async (itemId: string, nextQty: number) => {
    if (nextQty <= 0) {
      await handleRemoveItem(itemId);
      return;
    }
    const clamped = Math.min(50, Math.max(1, nextQty));
    if (!user) {
      setCartItems((prev) =>
        prev.map((i) => (i.id === itemId ? { ...i, quantity: clamped } : i))
      );
      return;
    }
    const path = `users/${user.uid}/cartItems/${itemId}`;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'cartItems', itemId), {
        quantity: clamped,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    if (!user) {
      setCartItems((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    const path = `users/${user.uid}/cartItems/${itemId}`;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'cartItems', itemId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleGoalChange = async (nextGoal: FitnessGoal) => {
    setFitnessGoal(nextGoal);
    if (!user) return;
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        fitnessGoal: nextGoal,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handlePlaceOrder = async (
    payload: CheckoutPayload
  ): Promise<string> => {
    if (!user) {
      throw new Error('Please sign in with Google to place your order.');
    }
    const orderId =
      'ord_' + crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    const orderNumber = `NP-${Math.floor(100000 + Math.random() * 900000)}`;
    const summary = cartItems
      .map((i) => `${i.quantity}x ${i.productName} (${i.flavor}, ${i.size})`)
      .join(', ')
      .slice(0, 300);

    const batch = writeBatch(db);
    const orderRef = doc(db, 'orders', orderId);
    batch.set(orderRef, {
      userId: user.uid,
      orderNumber,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      phone: payload.phone,
      shippingAddress: payload.shippingAddress,
      city: payload.city,
      postalCode: payload.postalCode,
      paymentMethod: payload.paymentMethod,
      ...(payload.promoCode ? { promoCode: payload.promoCode } : {}),
      subtotal: payload.subtotal,
      discount: payload.discount,
      shippingFee: payload.shippingFee,
      total: payload.total,
      itemCount: totalBagCount,
      summary,
      status: 'confirmed',
      createdAt: serverTimestamp(),
    });

    cartItems.forEach((item, index) => {
      const orderItemId = `itm_${index}_${item.productId}`.slice(0, 64);
      const itemRef = doc(db, 'orders', orderId, 'items', orderItemId);
      batch.set(itemRef, {
        orderId,
        userId: user.uid,
        productId: item.productId,
        productName: item.productName,
        flavor: item.flavor,
        size: item.size,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      });

      const cartRef = doc(db, 'users', user.uid, 'cartItems', item.id);
      batch.delete(cartRef);
    });

    try {
      await batch.commit();
      setCartItems([]);
      showToast(`Order #${orderNumber} confirmed!`);
      return orderNumber;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `orders/${orderId}`);
    }
  };

  const handleSubmitReview = async (payload: {
    productId: string;
    flavor: string;
    rating: number;
    headline: string;
    comment: string;
  }) => {
    if (!user) return;
    const reviewId =
      'rev_' + crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    const path = `reviews/${reviewId}`;
    try {
      await setDoc(doc(db, 'reviews', reviewId), {
        productId: payload.productId,
        userId: user.uid,
        authorName: (user.displayName || 'NutraPol Member').slice(0, 80),
        flavor: payload.flavor.slice(0, 60),
        rating: Math.min(5, Math.max(1, Math.round(payload.rating))),
        headline: payload.headline.slice(0, 100),
        comment: payload.comment.slice(0, 500),
        createdAt: serverTimestamp(),
      });
      showToast('Review published!');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!user) return;
    const path = `reviews/${reviewId}`;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      showToast('Review removed');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const pageKey =
    currentPage === 'product-detail'
      ? `product-${selectedProduct.product.id}`
      : currentPage;

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-[#FAFAFA] relative isolate">
      <ScrollProgressBar />
      <AmbientBlobs />
      <FlyToCartLayer items={flyingItems} />
      <ToastBanner message={toastMessage} />

      <Navbar
        currentPage={currentPage}
        user={user}
        cartCount={totalBagCount}
        cartBumpKey={cartBumpKey}
        searchQuery={searchQuery}
        cartButtonRef={cartButtonRef}
        onSearchChange={setSearchQuery}
        onNavigate={(page) => navigateTo(page)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Animated Page-Wise Router */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageKey}
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            {currentPage === 'home' && (
              <HomePage
                onNavigate={(page, cat) => navigateTo(page, undefined, cat)}
                onAddToCart={(prod, flav, size, qty, rect) =>
                  void handleAddToCart(prod, flav, size, qty, rect)
                }
                onBuyNow={handleBuyNow}
                onOpenProduct={openProductPage}
              />
            )}

            {currentPage === 'products' && (
              <ProductsPage
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                onAddToCart={(prod, flav, size, qty, rect) =>
                  void handleAddToCart(prod, flav, size, qty, rect)
                }
                onBuyNow={handleBuyNow}
                onOpenProduct={openProductPage}
              />
            )}

            {currentPage === 'product-detail' && (
              <ProductDetailPage
                product={selectedProduct.product}
                initialFlavor={selectedProduct.flavor}
                user={user}
                reviews={allReviews}
                onBack={() => navigateTo('products')}
                onSelectProduct={(nextProd) => openProductPage(nextProd)}
                onAddToCart={(prod, flav, size, qty, rect) =>
                  void handleAddToCart(prod, flav, size, qty, rect)
                }
                onBuyNow={handleBuyNow}
                onSubmitReview={handleSubmitReview}
                onDeleteReview={handleDeleteReview}
                onRequireAuth={() => navigateTo('account')}
              />
            )}

            {currentPage === 'macro-lab' && (
              <MacroLabPage
                goal={fitnessGoal}
                onGoalChange={(g) => void handleGoalChange(g)}
                onAddToCart={(prod, flav, size, qty, rect) =>
                  void handleAddToCart(prod, flav, size, qty, rect)
                }
                onOpenProduct={openProductPage}
              />
            )}

            {currentPage === 'orders' && (
              <OrdersPage
                user={user}
                orders={orders}
                loading={ordersLoading}
                onGoToAccount={() => navigateTo('account')}
                onGoToProducts={() => navigateTo('products')}
              />
            )}

            {currentPage === 'craft' && (
              <CraftPage onGoToProducts={() => navigateTo('products')} />
            )}

            {currentPage === 'account' && (
              <AccountPage
                user={user}
                onGoToOrders={() => navigateTo('orders')}
                onGoToProducts={() => navigateTo('products')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Privilon Healthcare Company & E-Commerce Footer */}
      <footer className="bg-gradient-to-b from-[#16060A] via-[#0B0608] to-[#050507] text-white border-t border-[#EF4444]/30">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#EF4444]/20">
          <div className="md:col-span-5 space-y-2.5">
            <span className="font-display text-xl font-extrabold text-white">
              {COMPANY_INFO.name}
            </span>
            <p className="text-xs text-[#B3A4A8] leading-relaxed max-w-sm">
              {COMPANY_INFO.tagline}. Founders:{' '}
              <span className="text-white font-semibold">Darshak Patel</span> &{' '}
              <span className="text-white font-semibold">Khushal Patel</span>.
            </p>
            <p className="text-xs text-[#B3A4A8] leading-relaxed">
              {COMPANY_INFO.address}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <p className="font-display text-sm font-bold text-white">
              Direct Contact
            </p>
            <p className="text-[#B3A4A8]">
              Phone:{' '}
              <a
                href={COMPANY_INFO.telHref}
                className="text-white font-mono-tabular font-semibold hover:text-[#F87171]"
              >
                {COMPANY_INFO.phone}
              </a>
            </p>
            <p className="text-[#B3A4A8]">
              Email:{' '}
              <a
                href={COMPANY_INFO.emailHref}
                className="text-white font-semibold hover:text-[#F87171]"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 text-xs font-medium text-[#B3A4A8]">
            <p className="font-display text-sm font-bold text-white mb-0.5">
              Storefront
            </p>
            <button
              type="button"
              onClick={() => navigateTo('products', undefined, 'all')}
              className="text-left hover:text-[#F87171] transition-colors cursor-pointer"
            >
              All Products
            </button>
            <button
              type="button"
              onClick={() => navigateTo('macro-lab')}
              className="text-left hover:text-[#F87171] transition-colors cursor-pointer"
            >
              Macro Lab
            </button>
            <button
              type="button"
              onClick={() => navigateTo('orders')}
              className="text-left hover:text-[#F87171] transition-colors cursor-pointer"
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => navigateTo('craft')}
              className="text-left hover:text-[#F87171] transition-colors cursor-pointer"
            >
              Company & Founders
            </button>
            <button
              type="button"
              onClick={() => navigateTo('account')}
              className="text-left hover:text-[#F87171] transition-colors cursor-pointer"
            >
              {user ? 'Google Account' : 'Sign In / Sign Up'}
            </button>
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 text-center text-xs sm:text-sm text-[#B3A4A8]">
          <a
            href={COMPANY_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-bold hover:text-[#F87171] hover:underline"
          >
            {COMPANY_INFO.brandLinkLabel}
          </a>{' '}
          <span>© 2026 All Right Reserved</span>
        </div>
      </footer>

      {/* Slide-over Bag & Express Checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        user={user}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={(id, qty) => void handleUpdateQuantity(id, qty)}
        onRemoveItem={(id) => void handleRemoveItem(id)}
        onRequireAuth={() => {
          setIsCartOpen(false);
          navigateTo('account');
        }}
        onPlaceOrder={handlePlaceOrder}
        onOpenOrders={() => navigateTo('orders')}
      />
    </div>
  );
}
