// client/src/hooks/useMenuData.js
import { useState, useEffect, useCallback, useContext } from 'react';
import { getCategorias, getPlatos, getMenuDelDia } from '../services/apiService';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

export const useMenuData = () => {
  const { isLoading: isAuthLoading } = useContext(AuthContext);
  const [categories, setCategories] = useState([]);
  const [platos, setPlatos] = useState([]);
  const [menuDelDia, setMenuDelDia] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (isAuthLoading) return;
    try {
      setLoading(true);
      const [categoriasRes, platosRes, menuDelDiaRes] = await Promise.all([
        getCategorias(),
        getPlatos(),
        getMenuDelDia(),
      ]);
      setCategories(categoriasRes.data);
      setPlatos(platosRes.data);
      setMenuDelDia(menuDelDiaRes.data);
    } catch (err) {
      toast.error('Error al cargar los datos del menú.');
    } finally {
      setLoading(false);
    }
  }, [isAuthLoading]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { categories, platos, menuDelDia, loading, refreshData: fetchData };
};