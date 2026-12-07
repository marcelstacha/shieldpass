import { NavLink, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
   const PASSWORD_PATH = "/";
   const PASSPHRASE_PATH = "/passphrase";

   const { pathname } = useLocation();
   const year = new Date().getFullYear();

   return (
      <>
         <nav className="navbar">
            <ul>
               <li className={pathname === PASSWORD_PATH ? "active" : ""}>
                  <NavLink to={PASSWORD_PATH}>Passwort-Generator</NavLink>
               </li>
               <li className={pathname === PASSPHRASE_PATH ? "active" : ""}>
                  <NavLink to={PASSPHRASE_PATH}>Passphrasen-Generator</NavLink>
               </li>
            </ul>
         </nav>

         <header className="heading">
            <img className="shield" src="/shield.svg"></img>
            <h1>ShieldPass</h1>
            <img className="shield" src="/shield.svg"></img>
         </header>

         <main>
            <div className="wrapper">
               <Outlet />
            </div>
         </main>

         <footer>
            <span className="right copyright footer-half">Marcel Stacha &copy; {year}</span>
            <span className="left footer-half">
               <a target="_blank" rel="noopener" href="https://www.eff.org/dice">
                  Wortliste (eff.org)
               </a>
            </span>
         </footer>
      </>
   );
}
