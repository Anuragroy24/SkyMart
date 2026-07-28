# SkyMart

A React + Tailwind CSS e-commerce demo built with Context API, React Router, and the
[Fake Store API](https://fakestoreapi.com/products).

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## How it's organized

```
skymart/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # app entry, wraps providers + router
    ├── App.jsx                # routes + shared layout (navbar/footer/cart drawer)
    ├── index.css              # tailwind directives
    ├── api/
    │   └── products.js        # axios call to fakestoreapi + extra local categories
    ├── context/
    │   ├── AuthContext.jsx    # signup/signin/logout, localStorage-backed
    │   ├── CartContext.jsx    # cart items, qty, totals, drawer open state
    │   └── ToastContext.jsx   # global toast notifications
    ├── components/
    │   ├── Navbar.jsx         # fixed top navbar
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx    # used in Shop grid + related products
    │   ├── CartDrawer.jsx     # slide-in cart panel
    │   └── ProtectedRoute.jsx # redirects to /signin if logged out
    └── pages/
        ├── Home.jsx
        ├── Shop.jsx
        ├── ProductDetail.jsx
        ├── About.jsx
        ├── SignIn.jsx
        └── CreateAccount.jsx
```

## Notes on decisions

- **Data source**: `fakestoreapi.com/products` only ships electronics, jewelery, and
  men's/women's clothing. Since the design calls for Furniture, Home and Sports
  categories too, `src/api/products.js` fetches the live API via axios and merges in a
  small local array for those categories — everything still goes through one
  `fetchAllProducts()` call and one product shape.
- **Auth**: accounts are stored in `localStorage` under `skymart_users`. Signing in
  checks email/password against that list and, on success, stores the session under
  `skymart_current_user` — so a returning user who already created an account can sign
  back in any time, and stays signed in across refreshes until they log out.
- **Cart**: persisted to `localStorage` under `skymart_cart`, so it survives refreshes
  and logins.
- **Routing**: all pages except `/signin` and `/create-account` are wrapped in
  `ProtectedRoute`, so an unauthenticated visit redirects to sign in.
