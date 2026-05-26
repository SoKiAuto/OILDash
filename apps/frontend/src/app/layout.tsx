import "./globals.css";

import {

  Providers

} from "@/components/providers/providers";


import { Toaster }
from "sonner";


export default function RootLayout({

  children

}: Readonly<{

  children:
    React.ReactNode;

}>) {

  return (

    <html
      lang="en"
      suppressHydrationWarning
    >

      <body>

 <Providers>

  {children}

  <Toaster

    position="top-right"

    richColors

    theme="dark"

    toastOptions={{

      classNames: {

        toast: `

          !bg-card
          !border
          !border-border

          !text-foreground

          !shadow-lg

        `,

        title: `

          !text-foreground

        `,

        description: `

          !text-muted

        `,

        success: `

          !border-success-border

        `,

        error: `

          !border-danger-border

        `

      }

    }}

  />

</Providers>

      </body>

    </html>

  );

}