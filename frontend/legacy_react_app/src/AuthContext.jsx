import React, { createContext, useState, useEffect, useContext } from 'react';

// =========================================================================
// Configuration
// =========================================================================
const BACKEND_BASE_URL = 'http://127.0.0.1:8000'; 
const INITIAL_ROLE = 'guest'; 

// 1. Création du Contexte
export const AuthContext = createContext(null);

// =========================================================================
// Hook d'Authentification (Logique principale)
// =========================================================================
const useAuthLogic = () => {
  const [currentUser, setCurrentUser] = useState({ role: INITIAL_ROLE, token: null, email: null });
  const [isAuthReady, setIsAuthReady] = useState(false); // Pour indiquer que la vérification initiale est terminée

  // Simule l'appel API de connexion
  const login = async (email, password) => {
    // Dans une vraie application, on utiliserait Axios ici:
    // try {
    //   const response = await axios.post(`${BACKEND_BASE_URL}/api/login`, { email, password });
    //   const { token, role, user } = response.data;
    //   // ... gérer la réponse réelle
    // } catch (error) {
    //   // ... gérer l'erreur
    // }

    console.log(`Tentative de connexion vers ${BACKEND_BASE_URL}/api/login pour: ${email}`);
    
    // Logique de simulation de rôle
    if (email.endsWith('@admin.com') && password === 'admin') {
      const token = 'fake-admin-jwt';
      setCurrentUser({ role: 'admin', token, email });
      localStorage.setItem('auth_token', token);
      return { success: true, role: 'admin' };
    } else if (email.endsWith('@user.com') && password === 'user') {
      const token = 'fake-user-jwt';
      setCurrentUser({ role: 'user', token, email });
      localStorage.setItem('auth_token', token);
      return { success: true, role: 'user' };
    } else {
      return { success: false, message: 'Identifiants invalides.' };
    }
  };

  const logout = () => {
    setCurrentUser({ role: 'guest', token: null, email: null });
    localStorage.removeItem('auth_token');
  };
  
  // Vérification initiale du statut d'authentification (au chargement)
  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
        // En production, on enverrait ce token au backend pour vérifier sa validité.
        // Pour la démo, on simule que le token est valide et donne un rôle.
        const email = storedToken.includes('admin') ? 'admin@admin.com' : 'user@user.com';
        const role = storedToken.includes('admin') ? 'admin' : 'user';
        setCurrentUser({ role, token: storedToken, email });
    }
    setIsAuthReady(true);
  }, []);

  return { 
    ...currentUser, 
    login, 
    logout, 
    isAuthenticated: currentUser.role !== 'guest',
    isAdmin: currentUser.role === 'admin',
    isAuthReady // Utile pour afficher un écran de chargement si nécessaire
  };
};

// 2. Création du Fournisseur de Contexte
export const AuthProvider = ({ children }) => {
  const auth = useAuthLogic();
  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Hook personnalisé pour consommer le Contexte (facultatif mais pratique)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};
