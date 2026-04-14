import React from 'react';
import { 
  Search, 
  Calendar, 
  Download, 
  Eye,
  FileText,
  CreditCard,
  Banknote,
  QrCode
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
import { formatCurrency } from '@/lib/utils';
import { MOCK_TRANSACTIONS } from '@/mockData';

export default function Transactions() {
  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'Cash': return <Banknote size={14} />;
      case 'QRIS': return <QrCode size={14} />;
      case 'Transfer': return <CreditCard size={14} />;
      default: return <FileText size={14} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Riwayat Transaksi</h2>
          <p className="text-muted-foreground">Pantau semua transaksi penjualan yang telah dilakukan.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download size={18} />
          Ekspor Laporan
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Cari ID transaksi..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Calendar size={18} />
          Pilih Tanggal
        </Button>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-accent/50">
              <TableHead>ID Transaksi</TableHead>
              <TableHead>Tanggal & Waktu</TableHead>
              <TableHead>Metode</TableHead>
              <TableHead>Item</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_TRANSACTIONS.map((trx) => (
              <TableRow key={trx.id} className="hover:bg-accent/30 transition-colors">
                <TableCell className="font-bold">{trx.id}</TableCell>
                <TableCell>
                  <div className="text-sm">
                    <p>
                      {new Date(trx.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(trx.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm">
                    {getPaymentIcon(trx.paymentMethod)}
                    {trx.paymentMethod}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {trx.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}
                  </div>
                </TableCell>
                <TableCell className="text-right font-bold text-primary">
                  {formatCurrency(trx.total)}
                </TableCell>
                <TableCell className="text-center">
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Selesai</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Eye size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

