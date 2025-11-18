import { useState } from 'react';

export const Articles = () => {
  const [articleName, setArticleName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h3 className="text-2xl font-bold leading-tight tracking-[-0.015em] text-white">Inventaire Actuel</h3>
        <div className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-[#000000]/30">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-white/10">
                <tr>
                  <th className="p-4 text-sm font-semibold text-gray-400">Article</th>
                  <th className="p-4 text-sm font-semibold text-gray-400">Prix</th>
                  <th className="p-4 text-sm font-semibold text-gray-400">Stock</th>
                  <th className="p-4 text-sm font-semibold text-gray-400">Statut</th>
                  <th className="p-4 text-sm font-semibold text-gray-400"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/10 transition-colors hover:bg-white/5">
                  <td className="p-4 font-medium text-white">Eau</td>
                  <td className="p-4 text-gray-300">1.50€</td>
                  <td className="p-4 text-gray-300">150</td>
                  <td className="p-4"><span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">En stock</span></td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="text-gray-400 hover:text-white"><span className="material-symbols-outlined text-xl">edit</span></button>
                      <button className="text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-xl">delete</span></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1">
        <div className="rounded-lg border border-white/10 bg-[#000000]/30 p-6">
          <h3 className="text-xl font-bold text-white">Ajouter un Nouvel Article</h3>
          <form className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-400" htmlFor="article-name">Nom de l'article</label>
              <input className="w-full rounded-md border-white/20 bg-white/5 p-3 text-white placeholder-gray-500 focus:border-primary focus:ring-primary" id="article-name" type="text" value={articleName} onChange={(e) => setArticleName(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-400" htmlFor="price">Prix (€)</label>
                <input className="w-full rounded-md border-white/20 bg-white/5 p-3 text-white placeholder-gray-500 focus:border-primary focus:ring-primary" id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-400" htmlFor="quantity">Quantité</label>
                <input className="w-full rounded-md border-white/20 bg-white/5 p-3 text-white placeholder-gray-500 focus:border-primary focus:ring-primary" id="quantity" type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-400" htmlFor="category">Catégorie</label>
              <select className="w-full rounded-md border-white/20 bg-white/5 p-3 text-white focus:border-primary focus:ring-primary" id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Boissons</option>
                <option>Équipement</option>
                <option>Accessoires</option>
                <option>Vêtements</option>
              </select>
            </div>
            <div className="pt-4">
              <button className="w-full rounded-lg bg-primary py-3 text-base font-bold text-white transition-transform hover:scale-105" type="submit">Ajouter l'article</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
