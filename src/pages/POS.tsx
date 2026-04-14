import React, { useState, useRef } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote, 
  QrCode,
  CheckCircle2,
  Printer,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { MOCK_PRODUCTS } from '@/mockData';
import { formatCurrency } from '@/lib/utils';
import { Product, CartItem } from '@/types';
import { NumericInput } from '@/components/ui/numeric-input';

export default function POS() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [amountPaid, setAmountPaid] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'QRIS' | 'Card'>('Cash');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<{
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    paid: number;
    change: number;
    method: string;
  } | null>(null);

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const change = Math.max(0, amountPaid - total);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (paymentMethod === 'Cash' && amountPaid < total) {
      alert('Nominal bayar kurang!');
      return;
    }

    const transaction = {
      id: `TRX-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
      date: new Date().toISOString(),
      items: [...cart],
      total: total,
      paid: paymentMethod === 'Cash' ? amountPaid : total,
      change: paymentMethod === 'Cash' ? change : 0,
      method: paymentMethod
    };

    setLastTransaction(transaction);
    setIsSuccess(true);
    setShowReceipt(true);
  };

  const resetPOS = () => {
    setIsSuccess(false);
    setShowReceipt(false);
    setCart([]);
    setAmountPaid(0);
    setPaymentMethod('Cash');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-120px)]">
      {/* Product Selection */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Cari produk..." 
            className="pl-10 h-12 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <ScrollArea className="flex-1 pr-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all group border-none shadow-sm"
                onClick={() => addToCart(product)}
              >
                <div className="aspect-square bg-accent/50 flex items-center justify-center relative overflow-hidden">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-4xl opacity-40">☕</span>
                  )}
                  <Badge className="absolute top-2 right-2 bg-background/80 text-foreground backdrop-blur-sm border-none">
                    Stok: {product.stock}
                  </Badge>
                </div>
                <CardContent className="p-3">
                  <p className="font-semibold truncate">{product.name}</p>
                  <p className="text-sm text-primary font-bold mt-1">
                    {formatCurrency(product.price)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Cart / Checkout */}
      <Card className="w-full lg:w-96 flex flex-col border-none shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart size={20} />
              Pesanan
            </CardTitle>
            <Badge variant="secondary">{cart.length} Item</Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full px-6">
            {cart.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-muted-foreground text-center">
                <ShoppingCart size={40} className="mb-2 opacity-20" />
                <p className="text-sm">Keranjang masih kosong</p>
              </div>
            ) : (
              <div className="space-y-4 py-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-sm font-medium leading-tight">{item.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-md">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-none border-r"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={12} />
                        </Button>
                        <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-none border-l"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={12} />
                        </Button>
                      </div>
                      <p className="text-sm font-bold">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                    <Separator className="mt-2" />
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 p-6 bg-accent/10 border-t">
          <div className="w-full space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Pajak (0%)</span>
              <span>Rp 0</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 w-full">
            <Button 
              variant={paymentMethod === 'Cash' ? 'default' : 'outline'} 
              className="flex flex-col h-14 gap-1 p-0"
              onClick={() => setPaymentMethod('Cash')}
            >
              <Banknote size={16} />
              <span className="text-[10px]">Tunai</span>
            </Button>
            <Button 
              variant={paymentMethod === 'QRIS' ? 'default' : 'outline'} 
              className="flex flex-col h-14 gap-1 p-0"
              onClick={() => setPaymentMethod('QRIS')}
            >
              <QrCode size={16} />
              <span className="text-[10px]">QRIS</span>
            </Button>
            <Button 
              variant={paymentMethod === 'Card' ? 'default' : 'outline'} 
              className="flex flex-col h-14 gap-1 p-0"
              onClick={() => setPaymentMethod('Card')}
            >
              <CreditCard size={16} />
              <span className="text-[10px]">Kartu</span>
            </Button>
          </div>

          {paymentMethod === 'Cash' && (
            <div className="w-full space-y-3 animate-in fade-in slide-in-from-bottom-2">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">Nominal Bayar</p>
                <NumericInput 
                  prefix="Rp"
                  value={amountPaid}
                  onChange={setAmountPaid}
                  className="h-10 text-lg font-bold"
                />
              </div>
              <div className="flex justify-between items-center bg-primary/5 p-3 rounded-lg border border-primary/10">
                <span className="text-xs font-medium">Kembalian</span>
                <span className="text-lg font-bold text-primary">{formatCurrency(change)}</span>
              </div>
            </div>
          )}

          <Button 
            className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20"
            disabled={cart.length === 0 || (paymentMethod === 'Cash' && amountPaid < total)}
            onClick={handleCheckout}
          >
            Bayar Pesanan
          </Button>
        </CardFooter>
      </Card>

      {/* Thermal Receipt Dialog */}
      <Dialog open={showReceipt} onOpenChange={(open) => !open && resetPOS()}>
        <DialogContent className="sm:max-w-[400px] p-0 bg-zinc-100 border-none overflow-hidden">
          <div className="p-8 flex flex-col items-center">
            {/* Thermal Paper Look */}
            <div className="w-full bg-white shadow-xl p-6 font-mono text-[12px] text-zinc-800 relative">
              {/* Zig-zag top edge simulation */}
              <div className="absolute top-0 left-0 w-full h-2 bg-zinc-100 flex overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-white rotate-45 -translate-y-2 flex-shrink-0" />
                ))}
              </div>

              <div className="text-center space-y-1 mt-4">
                <h3 className="text-lg font-bold uppercase tracking-widest">UMKM MAJU</h3>
                <p>Jl. Raya Bisnis No. 123</p>
                <p>Telp: 0812-3456-7890</p>
              </div>

              <div className="my-4 border-t border-dashed border-zinc-300" />

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>ID: {lastTransaction?.id}</span>
                  <span>{lastTransaction && new Date(lastTransaction.date).toLocaleDateString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Kasir: Ikhtiyar A.</span>
                  <span>{lastTransaction && new Date(lastTransaction.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              <div className="my-4 border-t border-dashed border-zinc-300" />

              <div className="space-y-2">
                {lastTransaction?.items.map((item) => (
                  <div key={item.id}>
                    <div className="flex justify-between">
                      <span className="max-w-[180px]">{item.name}</span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {item.quantity} x {formatCurrency(item.price)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-dashed border-zinc-300" />

              <div className="space-y-1 font-bold">
                <div className="flex justify-between text-sm">
                  <span>TOTAL</span>
                  <span>{lastTransaction && formatCurrency(lastTransaction.total)}</span>
                </div>
                <div className="flex justify-between font-normal">
                  <span>BAYAR ({lastTransaction?.method})</span>
                  <span>{lastTransaction && formatCurrency(lastTransaction.paid)}</span>
                </div>
                <div className="flex justify-between">
                  <span>KEMBALI</span>
                  <span>{lastTransaction && formatCurrency(lastTransaction.change)}</span>
                </div>
              </div>

              <div className="my-6 text-center space-y-2">
                <p className="text-[10px]">TERIMA KASIH ATAS KUNJUNGAN ANDA</p>
                <div className="flex justify-center opacity-50">
                  {/* Fake barcode */}
                  <div className="h-8 w-48 bg-zinc-800 flex gap-[1px]">
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div key={i} className="h-full bg-white" style={{ width: `${Math.random() * 3 + 1}px` }} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Zig-zag bottom edge simulation */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-zinc-100 flex overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-white rotate-45 translate-y-2 flex-shrink-0" />
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3 w-full">
              <Button variant="outline" className="flex-1 gap-2" onClick={() => window.print()}>
                <Printer size={18} />
                Cetak
              </Button>
              <Button className="flex-1" onClick={resetPOS}>
                Selesai
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

