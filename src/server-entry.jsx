import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { PortfolioRoutes } from "./App";
import { PortfolioDataProvider } from "./Context/PortfolioDataContext";
import { DarkModeProvider } from "./Context/DarkModeContext";
export function renderPage(path) {
  return renderToString(
      <PortfolioDataProvider>
        <DarkModeProvider>
          <StaticRouter location={path}>
            <PortfolioRoutes />
          </StaticRouter>
        </DarkModeProvider>
      </PortfolioDataProvider>
  );
}
