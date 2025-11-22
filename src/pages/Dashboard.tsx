import { useEffect, useState } from 'react';
import { Package, ShoppingCart, MessageSquare, TrendingUp } from 'lucide-react';

interface Stats {
  products: number;
  orders: number;
  questions: number;
  visits: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    products: 0,
    orders: 0,
    questions: 0,
    visits: 0,
  });

  const cards = [
    { title: 'Produtos Ativos', value: stats.products, icon: Package, color: 'bg-blue-500' },
    { title: 'Pedidos Hoje', value: stats.orders, icon: ShoppingCart, color: 'bg-green-500' },
    { title: 'Perguntas Pendentes', value: stats.questions, icon: MessageSquare, color: 'bg-yellow-500' },
    { title: 'Visitas Hoje', value: stats.visits, icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <div key={card.title} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h2>
          <div className="space-y-4">
            <p className="text-gray-500 text-center py-8">Nenhuma atividade recente</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Produtos Mais Visitados</h2>
          <div className="space-y-4">
            <p className="text-gray-500 text-center py-8">Sem dados disponíveis</p>
          </div>
        </div>
      </div>
    </div>
  );
}
