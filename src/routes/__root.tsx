/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'AI Cost Calculator',
      },
      {
        name: 'description',
        content: 'Calculate API costs for AI and LLM models',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg,rgb(242, 92, 59) 0%,rgb(248, 158, 47)100%);
            min-height: 100vh;
            padding: 20px;
          }
        `}</style>
      </head>
      <body>
        <a 
          href="https://github.com/HarjjotSinghh/ai-cost-calculator" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            zIndex: 999,
            display: 'inline-flex',
            alignItems: 'center',
            color: '#24292f',
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.85)',
            borderRadius: '50%',
            width: 40,
            height: 40,
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
            transition: 'background 0.18s'
          }}
          aria-label="View source on GitHub"
          onMouseOver={e => e.currentTarget.style.background = 'rgba(230,230,230,1)'}
          onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.85)'}
        >
          <svg height="24" viewBox="0 0 16 16" width="24" aria-hidden="true" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
            0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01
            1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
            0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27
            2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.11.16 1.92.08
            2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54
            1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0
            16 8c0-4.42-3.58-8-8-8z"/>
          </svg>
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
