import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stats = [
  { 
    title: 'Total Penjualan', 
    value: 'Rp 12.450.000', 
    icon: DollarSign, 
    trend: '+12.5%', 
    trendUp: true,
    color: 'text-blue-600',
    bg: 'bg-blue-100'
  },
  { 
    title: 'Total Transaksi', 
    value: '142', 
    icon: TrendingUp, 
    trend: '+8.2%', 
    trendUp: true,
    color: 'text-green-600',
    bg: 'bg-green-100'
  },
  { 
    title: 'Produk Terjual', 
    value: '856', 
    icon: Package, 
    trend: '-2.4%', 
    trendUp: false,
    color: 'text-orange-600',
    bg: 'bg-orange-100'
  },
  { 
    title: 'Pelanggan Baru', 
    value: '24', 
    icon: Users, 
    trend: '+15.3%', 
    trendUp: true,
    color: 'text-purple-600',
    bg: 'bg-purple-100'
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Ringkasan performa bisnis UMKM Anda hari ini.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                <stat.icon size={18} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center mt-1">
                {stat.trendUp ? (
                  <ArrowUpRight className="text-green-500 mr-1" size={14} />
                ) : (
                  <ArrowDownRight className="text-red-500 mr-1" size={14} />
                )}
                <span className={`text-xs font-medium ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.trend}
                </span>
                <span className="text-xs text-muted-foreground ml-1">vs bulan lalu</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Grafik Penjualan</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center bg-accent/20 rounded-lg m-6 mt-0">
            <p className="text-muted-foreground italic">Visualisasi grafik akan muncul di sini (D3/Recharts)</p>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Produk Terlaris</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center font-bold text-muted-foreground">
                      P{i}
                    </div>
                    <div>
                      <p className="text-sm font-medium">Nama Produk {i}</p>
                      <p className="text-xs text-muted-foreground">Kategori Makanan</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">120 pcs</p>
                    <Badge variant="secondary" className="text-[10px]">Terlaris</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
