import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  Package,
  Image as ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { MOCK_PRODUCTS } from '@/mockData';
import { NumericInput } from '@/components/ui/numeric-input';
import { ImageUpload } from '@/components/ui/image-upload';
import { formatCurrency } from '@/lib/utils';
import { Product } from '@/types';

export default function Products() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Makanan',
    price: 0,
    stock: 0,
    image: ''
  });

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    
    const product: Product = {
      id: (products.length + 1).toString(),
      name: newProduct.name || '',
      category: newProduct.category || 'Makanan',
      price: newProduct.price || 0,
      stock: newProduct.stock || 0,
      image: newProduct.image
    };

    setProducts([product, ...products]);
    setIsDialogOpen(false);
    setNewProduct({ name: '', category: 'Makanan', price: 0, stock: 0, image: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Kelola Produk</h2>
          <p className="text-muted-foreground">Tambah, edit, atau hapus produk dari inventaris Anda.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger
            render={
              <Button className="gap-2 shadow-lg shadow-primary/20">
                <Plus size={18} />
                Tambah Produk
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Tambah Produk Baru</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label>Foto Produk</Label>
                <ImageUpload 
                  value={newProduct.image} 
                  onChange={(val) => setNewProduct({ ...newProduct, image: val })}
                  className="h-40"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">Nama Produk</Label>
                <Input 
                  id="name" 
                  placeholder="Contoh: Kopi Susu" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Kategori</Label>
                  <Select 
                    value={newProduct.category} 
                    onValueChange={(val) => setNewProduct({ ...newProduct, category: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Makanan">Makanan</SelectItem>
                      <SelectItem value="Minuman">Minuman</SelectItem>
                      <SelectItem value="Snack">Snack</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stok Awal</Label>
                  <NumericInput 
                    id="stock"
                    value={newProduct.stock || 0}
                    onChange={(val) => setNewProduct({ ...newProduct, stock: val })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Harga Jual</Label>
                <NumericInput 
                  id="price"
                  prefix="Rp"
                  value={newProduct.price || 0}
                  onChange={(val) => setNewProduct({ ...newProduct, price: val })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAddProduct}>Simpan Produk</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Cari nama produk atau SKU..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter size={18} />
          Filter
        </Button>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-accent/50">
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Nama Produk</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Harga</TableHead>
              <TableHead className="text-center">Stok</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="hover:bg-accent/30 transition-colors">
                <TableCell className="font-mono text-xs text-muted-foreground">#{product.id.padStart(3, '0')}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <Package size={18} className="text-muted-foreground" />
                      )}
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-normal">{product.category}</Badge>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(product.price)}
                </TableCell>
                <TableCell className="text-center">
                  <span className={product.stock < 20 ? 'text-destructive font-bold' : ''}>
                    {product.stock}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <Badge className={product.stock > 0 ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-red-100 text-red-700 hover:bg-red-100'}>
                    {product.stock > 0 ? 'Tersedia' : 'Habis'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                      <Edit size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

