import React, { useState, useEffect, createContext, useContext } from 'react';
import { Search, ChevronDown, ShoppingCart, User, LogOut, LayoutGrid, Users, Plus, Edit, Trash2, X, Globe } from 'lucide-react';

// =========================================================================
// Configuration
// =========================================================================
const BACKEND_BASE_URL = 'http://127.0.0.1:8000'; 
const INITIAL_ROLE = 'guest'; // Peut être 'user', 'admin' ou 'guest'
const DUMMY_PRODUCTS = [
  { id: 1, name: 'Pack Premium E-commerce', description: 'Solution complète pour boutique en ligne.', price: 199.99, stock: 15, category: 'Services' },
  { id: 2, name: 'Audit SEO Complet', description: 'Analyse détaillée des performances.', price: 99.50, stock: 50, category: 'Consulting' },
  { id: 3, name: 'Maintenance Basique', description: 'Mises à jour mensuelles de sécurité.', price: 29.75, stock: 100, category: 'Services' },
  { id: 4, name: 'Design de Logo Pro', description: 'Création d\'identité visuelle unique.', price: 49.99, stock: 30, category: 'Branding' },
  { id: 5, name: 'Formation Laravel Avancée', description: 'Maîtriser le framework pour des APIs robustes.', price: 149.00, stock: 20, category: 'Éducation' },
];

// Création du Contexte (pour simuler AuthContext.jsx)
const AuthContext = createContext(null);

// =========================================================================
// Hooks/Utilitaires
// =========================================================================

/**
 * Hook d'Authentification Simulé pour simplifier la structure d'un fichier unique.
 */
const useAuth = () => {
  const [currentUser, setCurrentUser] = useState({ role: INITIAL_ROLE, token: null, email: null });

  // Simule l'appel API de connexion
  const login = async (email, password) => {
    // Dans une vraie application, on ferait un fetch(`${BACKEND_BASE_URL}/api/login`, POST...)
    console.log(`Tentative de connexion pour: ${email}`);
    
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
  
  // Simulation de la vérification initiale (au chargement)
  useEffect(() => {
    // Ici, on pourrait vérifier le token dans localStorage et le valider via /api/user
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
        // Pour la démo, on simule que le token est valide et donne un rôle 'user'
        const email = storedToken.includes('admin') ? 'admin@admin.com' : 'user@user.com';
        const role = storedToken.includes('admin') ? 'admin' : 'user';
        setCurrentUser({ role, token: storedToken, email });
    }
  }, []);

  return { ...currentUser, login, logout, isAuthenticated: currentUser.role !== 'guest' };
};

// =========================================================================
// Composants de Page
// =========================================================================

/**
 * Composant de la page de connexion (Style amélioré)
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const result = await login(email, password);
    if (!result.success) {
      setMessage(result.message);
    }
  };

  const FormInput = ({ id, type, value, onChange, label, placeholder }) => (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        placeholder={placeholder}
        className="w-full p-3 border border-gray-300 rounded-xl shadow-inner focus:ring-red-500 focus:border-red-500 transition duration-150 text-gray-800"
      />
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-7rem)] p-4 bg-gray-100">
      <div className="w-full max-w-lg p-10 bg-white rounded-3xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-extrabold text-red-600 mb-2 text-center">Bienvenue</h2>
        <p className="text-lg text-gray-500 mb-8 text-center">Accédez à votre compte Waxeho</p>
        
        <form onSubmit={handleSubmit}>
          {message && (
            <div className="bg-red-100 text-red-700 p-3 rounded-xl text-sm mb-5 text-center font-medium border border-red-200">{message}</div>
          )}
          
          <FormInput 
            id="email" 
            type="email" 
            label="E-mail" 
            placeholder="admin@admin.com ou user@user.com" 
            value={email} 
            onChange={setEmail} 
          />
          <FormInput 
            id="password" 
            type="password" 
            label="Mot de Passe" 
            placeholder="admin ou user" 
            value={password} 
            onChange={setPassword} 
          />

          <button 
            type="submit" 
            className="w-full bg-red-600 text-white p-3.5 rounded-xl font-bold text-xl hover:bg-red-700 transition duration-300 shadow-lg shadow-red-500/50 mt-6 transform hover:scale-[1.01]"
          >
            Se Connecter
          </button>
        </form>

        {/* Option d'Inscription Simulé */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Pas de compte ? 
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault(); 
              // Remplacer alert par un modal dans une vraie app
              console.log("Fonctionnalité d'inscription à implémenter sur l'API Laravel : /api/register");
            }} 
            className="font-bold text-indigo-600 hover:text-indigo-500 ml-1 transition-colors"
          >
            S'inscrire Maintenant
          </a>
        </p>
      </div>
    </div>
  );
};

/**
 * Composant pour l'affichage de la liste des produits pour les utilisateurs/visiteurs (Style Alibaba)
 */
const ProductListPage = () => {
    const [products, setProducts] = useState(DUMMY_PRODUCTS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { isAuthenticated } = useContext(AuthContext);

    // Simplification du panier car les événements `alert` sont interdits.
    const handleAddToCart = (productName) => {
        console.log(`${productName} ajouté au panier (simulé)`);
    };

    // Simulation de la récupération des produits
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                // Simulation d'un délai réseau pour l'UX
                await new Promise(resolve => setTimeout(resolve, 500)); 
                
                // Ici, on ferait un fetch(`${BACKEND_BASE_URL}/api/products`);
                // Pour la démo, on simule l'erreur si le backend est inaccessible
                if (BACKEND_BASE_URL.includes('127.0.0.1')) {
                    throw new Error("Backend non connecté");
                }

                // Si succès:
                // const data = await response.json();
                // setProducts(Array.isArray(data.data) ? data.data : DUMMY_PRODUCTS);

            } catch (err) {
                console.error("Erreur lors de la récupération des produits:", err.message);
                setError(`[API non connectée] Affichage des ${DUMMY_PRODUCTS.length} produits de simulation.`);
                setProducts(DUMMY_PRODUCTS); 
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const renderProductCard = (product) => (
        <div 
            key={product.id} 
            className="bg-white shadow-xl rounded-2xl flex flex-col transition duration-300 hover:shadow-2xl hover:border-2 border-indigo-500/50 overflow-hidden group"
        >
            {/* Espace pour l'image (simulée) */}
            <div className="h-40 bg-gray-200 flex items-center justify-center text-gray-500 text-sm font-semibold relative overflow-hidden">
                <span className="absolute inset-0 bg-indigo-50/50 backdrop-blur-sm group-hover:bg-indigo-100/70 transition-all duration-300"></span>
                <Globe size={40} className="text-indigo-600 z-10" />
                <span className="z-10 ml-2">Image Produit</span>
                <span className={`absolute top-0 right-0 m-2 text-xs font-bold px-2 py-1 rounded-full ${product.stock > 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                    {product.stock > 0 ? `${product.stock} en stock` : 'Rupture'}
                </span>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full inline-block self-start mb-2">
                    {product.category || 'Général'}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2 truncate group-hover:text-red-600 transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4 flex-grow line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-3xl font-extrabold text-indigo-700">{product.price?.toFixed(2) || '0.00'} €</span>
                    <button 
                        onClick={() => handleAddToCart(product.name)}
                        disabled={product.stock === 0}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-base font-bold transition-all duration-300 transform hover:scale-[1.05] 
                            ${product.stock > 0 
                                ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-500/50' 
                                : 'bg-gray-400 text-gray-700 cursor-not-allowed'
                            }`}
                    >
                        <ShoppingCart size={20} />
                        <span>Acheter</span>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="py-12 bg-gray-50">
            <div className="mb-10 text-center">
                <h2 className="text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">Le Marché Numérique Waxeho</h2>
                <p className="text-xl text-gray-500">Découvrez des services de qualité, garantis par nos fournisseurs certifiés.</p>
            </div>

            {error && (
                <div className="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-xl mb-10 shadow-md max-w-4xl mx-auto">
                    <p className="font-bold">Avertissement de Connexion</p>
                    <p className="mt-1 text-sm">{error}</p>
                </div>
            )}
            
            {loading ? (
                <div className="flex justify-center items-center h-64 flex-col bg-white rounded-2xl shadow-lg">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-3"></div>
                    <p className="text-gray-600 text-lg font-medium">Chargement des produits...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map(renderProductCard)}
                </div>
            )}
        </div>
    );
};


/**
 * Composant de l'interface CRUD pour l'Admin (Design plus propre et professionnel)
 */
const AdminProductCRUD = () => {
    const [products, setProducts] = useState(DUMMY_PRODUCTS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null); // Pour Edit/Create

    // Modal personnalisé pour remplacer window.confirm (interdit par les règles)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);

    const handleCreate = () => {
        setCurrentProduct({ name: '', description: '', price: 0, stock: 0, category: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setIsModalOpen(true);
    };

    const confirmDelete = (product) => {
        setProductToDelete(product);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = () => {
        if (productToDelete) {
            // Ici, vous feriez un fetch(`${BACKEND_BASE_URL}/api/products/${id}`, DELETE)
            setProducts(products.filter(p => p.id !== productToDelete.id));
            console.log(`Produit ID ${productToDelete.id} supprimé (simulé)`);
            setIsDeleteModalOpen(false);
            setProductToDelete(null);
        }
    };

    const handleSave = (productData) => {
        // Logique de création ou de mise à jour (POST ou PUT)
        if (productData.id) {
            // Mise à jour (PUT)
            setProducts(products.map(p => p.id === productData.id ? productData : p));
            console.log('Produit mis à jour (simulé)');
        } else {
            // Création (POST)
            const newProduct = { ...productData, id: products.length + 1 };
            setProducts([...products, newProduct]);
            console.log('Produit créé (simulé)');
        }
        setIsModalOpen(false);
        setCurrentProduct(null);
    };
    
    // Composant de Confirmation de Suppression
    const DeleteConfirmationModal = ({ product, onClose, onConfirm }) => (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
                <div className="flex justify-center mb-4">
                    <Trash2 size={40} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Confirmer la Suppression</h3>
                <p className="text-gray-600 text-center mb-6">Êtes-vous sûr de vouloir supprimer définitivement le produit: <span className="font-semibold text-red-600">{product.name}</span> (ID: {product.id}) ?</p>
                <div className="flex justify-center space-x-4">
                    <button type="button" onClick={onClose} className="px-5 py-2 bg-gray-200 text-gray-800 font-medium rounded-xl hover:bg-gray-300">Annuler</button>
                    <button onClick={onConfirm} className="px-5 py-2 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 shadow-md shadow-red-500/50">Supprimer</button>
                </div>
            </div>
        </div>
    );


    // Formulaire Modal pour Création/Édition
    const ProductModal = ({ product, onClose, onSave }) => {
        const [formData, setFormData] = useState(product);

        const handleChange = (e) => {
            const { name, value, type } = e.target;
            setFormData(prev => ({
                ...prev,
                [name]: type === 'number' ? parseFloat(value) : value
            }));
        };

        const handleSubmit = (e) => {
            e.preventDefault();
            onSave(formData);
        };

        return (
            <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl transform transition-all scale-100">
                    <div className="flex justify-between items-center border-b pb-3 mb-6">
                        <h3 className="text-2xl font-bold text-gray-900">{product.id ? 'Éditer le Produit' : 'Créer un Produit'}</h3>
                        <button onClick={onClose} className="text-gray-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50 transition-colors"><X size={24} /></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            {['name', 'description', 'price', 'stock', 'category'].map(field => (
                                <div key={field}>
                                    <label className="block text-sm font-semibold text-gray-700 capitalize mb-1">{field === 'price' ? 'Prix (€)' : field === 'stock' ? 'Stock (unités)' : field}</label>
                                    <input
                                        type={field === 'price' || field === 'stock' ? 'number' : 'text'}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-xl shadow-inner p-2.5 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800"
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 flex justify-end space-x-3">
                            <button type="button" onClick={onClose} className="px-5 py-2 bg-gray-200 text-gray-800 font-medium rounded-xl hover:bg-gray-300">Annuler</button>
                            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-500/50 transition-colors">
                                {product.id ? 'Sauvegarder' : 'Créer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
        <div className="py-12 bg-white rounded-xl shadow-2xl border border-gray-200 mt-10">
            <div className="px-6 flex justify-between items-center mb-8 border-b pb-4">
                <h2 className="text-3xl font-extrabold text-gray-900">Catalogue Admin</h2>
                <button
                    onClick={handleCreate}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-500/50 transition-all transform hover:scale-[1.02]"
                >
                    <Plus size={20} />
                    <span>Ajouter Produit</span>
                </button>
            </div>

            {/* Tableau des Produits */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 border-b-2 border-indigo-200">
                        <tr>
                            {['ID', 'Nom', 'Prix', 'Stock', 'Catégorie', 'Actions'].map(header => (
                                <th key={header} className="px-6 py-3 text-left text-xs font-extrabold text-gray-700 uppercase tracking-wider">{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-indigo-50 transition duration-150">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-extrabold text-indigo-700">{product.id}</td>
                                <td className="px-6 py-4 max-w-xs truncate text-sm text-gray-900 font-medium">{product.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-bold">{product.price?.toFixed(2) || '0.00'} €</td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${product.stock > 10 ? 'text-gray-700' : 'text-orange-500'}`}>{product.stock}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-500 font-medium">{product.category}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-white p-2 rounded-full hover:bg-indigo-600 transition-colors bg-indigo-100"><Edit size={16} /></button>
                                        <button onClick={() => confirmDelete(product)} className="text-red-600 hover:text-white p-2 rounded-full hover:bg-red-600 transition-colors bg-red-100"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && <ProductModal product={currentProduct} onClose={() => setIsModalOpen(false)} onSave={handleSave} />}
            {isDeleteModalOpen && productToDelete && (
                <DeleteConfirmationModal 
                    product={productToDelete} 
                    onClose={() => setIsDeleteModalOpen(false)} 
                    onConfirm={handleDelete} 
                />
            )}
        </div>
    );
};

// =========================================================================
// Composant Principal de l'Application (Gestion de la Navigation)
// =========================================================================

const App = () => {
    // États pour la navigation (simule un routeur)
    const [currentPage, setCurrentPage] = useState('products');
    const auth = useAuth();
    
    // Si l'utilisateur n'est pas authentifié, la page par défaut est 'login'
    useEffect(() => {
        if (!auth.isAuthenticated && currentPage !== 'login') {
            setCurrentPage('login');
        } else if (auth.isAuthenticated && currentPage === 'login') {
            // Redirige après la connexion
            setCurrentPage(auth.role === 'admin' ? 'admin-crud' : 'products');
        }
    }, [auth.isAuthenticated, auth.role, currentPage]);

    // Navigation Bar Component (Style Alibaba/Marketplace)
    const Navigation = () => (
        <header className="bg-white shadow-xl sticky top-0 z-20 border-b-4 border-red-600/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Ligne Supérieure (Marque & Connexion) */}
                <div className="py-3 flex justify-between items-center">
                    <h1 
                        className="text-4xl font-extrabold text-red-600 tracking-wider cursor-pointer font-serif" 
                        onClick={() => setCurrentPage('products')}
                    >
                        Waxeho
                    </h1>
                    
                    {/* Liens de Navigation rapides */}
                    <nav className="hidden sm:flex items-center space-x-6">
                        <button 
                            onClick={() => setCurrentPage('products')} 
                            className={`flex items-center space-x-1 font-semibold p-2 rounded-lg transition-colors text-base hover:text-red-600 ${currentPage === 'products' ? 'text-red-600 bg-red-50' : 'text-gray-700'}`}
                        >
                            <LayoutGrid size={20} />
                            <span>Catalogue</span>
                        </button>
                        
                        {/* Lien Admin (Visible uniquement pour Admin) */}
                        {auth.role === 'admin' && (
                            <button 
                                onClick={() => setCurrentPage('admin-crud')} 
                                className={`flex items-center space-x-1 font-semibold p-2 rounded-lg transition-colors text-base hover:text-indigo-600 ${currentPage === 'admin-crud' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-700'}`}
                            >
                                <Users size={20} />
                                <span>Espace Admin</span>
                            </button>
                        )}
                    </nav>

                    {/* Zone Utilisateur & Panier */}
                    <div className="flex items-center space-x-4">
                        {/* Panier (toujours visible) */}
                        <div className="relative">
                            <button className="p-2 rounded-full bg-red-50 hover:bg-red-100 transition-colors border border-red-200">
                                <ShoppingCart size={24} className="text-red-600" />
                            </button>
                            <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">0</span>
                        </div>
                        
                        {auth.isAuthenticated ? (
                            <div className="flex items-center space-x-2 bg-indigo-50 p-2 rounded-full border border-indigo-200">
                                <User size={20} className="text-indigo-600" />
                                <span className="text-sm font-medium text-gray-700 hidden sm:inline">{auth.email} ({auth.role})</span>
                                <button onClick={auth.logout} className="p-1 text-red-600 hover:text-red-800 rounded-full hover:bg-red-100 transition-colors" title="Déconnexion">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => setCurrentPage('login')} className="flex items-center space-x-1 text-white bg-indigo-600 px-3 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-md shadow-indigo-50/50">
                                <User size={18} />
                                <span>Connexion</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Ligne Inférieure (Barre de Recherche Simulé) */}
                <div className="hidden lg:flex items-center py-3 border-t border-gray-100">
                    <div className="flex-1 max-w-3xl mx-auto flex">
                        <input
                            type="text"
                            placeholder="Rechercher des services ou produits..."
                            className="w-full p-3 border-2 border-indigo-600 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-800"
                        />
                        <button className="bg-indigo-600 text-white px-5 rounded-r-xl hover:bg-red-700 transition-colors flex items-center space-x-2">
                            <Search size={24} />
                            <span className="font-bold">Rechercher</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );

    // Fonction de rendu du corps de la page
    const renderPage = () => {
        if (!auth.isAuthenticated) {
            return <LoginPage />;
        }

        switch (currentPage) {
            case 'products':
                return <ProductListPage />;
            case 'admin-crud':
                // Redirige l'utilisateur standard vers la page produit même s'il essaie d'accéder à l'admin-crud
                return auth.role === 'admin' ? <AdminProductCRUD /> : <ProductListPage />; 
            case 'login':
                // Si connecté et sur login, rediriger vers la page par défaut
                return auth.role === 'admin' ? <AdminProductCRUD /> : <ProductListPage />;
            default:
                return <ProductListPage />;
        }
    };


    return (
        <AuthContext.Provider value={auth}>
            <div className="min-h-screen bg-gray-50 font-sans">
                <Navigation />
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {renderPage()}
                </main>
                
                <footer className="mt-16 bg-gray-900 text-white p-8 shadow-inner">
                    <div className="max-w-7xl mx-auto text-center text-sm border-t border-gray-700 pt-6">
                        <p>&copy; {new Date().getFullYear()} Waxeho Market. Plateforme propulsée par React. Base API: {BACKEND_BASE_URL}</p>
                    </div>
                </footer>
            </div>
        </AuthContext.Provider>
    );
};

export default App;
